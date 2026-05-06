import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getOrders } from "../services/storage";

export default function OrderHistory() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadOrders = async () => {
      try {
        setIsLoading(true);
        setError("");
        const customerIdStr = localStorage.getItem("customerId");
        if (!customerIdStr) {
          setError("Please log in to view your order history.");
          setOrders([]);
          setIsLoading(false);
          return;
        }
        const customerId = Number(customerIdStr);
        const data = await getOrders({ customerId });
        setOrders(Array.isArray(data) ? [...data].reverse() : []);
      } catch (loadError) {
        setError(loadError.response?.data?.message || "Failed to load order history.");
        setOrders([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadOrders();
  }, []);

  const normalizedOrders = useMemo(
    () =>
      orders.map((order) => ({
        ...order,
        items: Array.isArray(order.items) ? order.items : [],
        totalDisplay: order.orderAmount ?? 0,
        dateDisplay: order.orderDate ?? "",
        statusDisplay: order.orderStatus ?? "",
        orderNumberDisplay: order.orderNumber ?? order.id ?? "",
      })),
    [orders]
  );

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">📋 Order History</h2>
        <button className="btn btn-outline-secondary btn-sm" onClick={() => navigate("/customer")}>← Home</button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {isLoading ? (
        <div className="alert alert-secondary">Loading order history...</div>
      ) : normalizedOrders.length === 0 ? (
        <div className="text-center mt-5">
          <p className="text-muted fs-5">No past orders.</p>
          <button className="btn btn-primary" onClick={() => navigate("/customer")}>Order Now</button>
        </div>
      ) : (
        normalizedOrders.map((order) => (
          <div key={order.id} className="card mb-3 shadow-sm">
            <div className="card-header d-flex justify-content-between">
              <span>🧾 Order #{order.id.toString().slice(-5)}</span>
              <span className={`badge bg-${order.status === "Delivered" ? "success" : "warning"}`}>{order.status}</span>
            </div>
            <div className="card-body">
              <ul className="list-unstyled mb-2">
                {order.items.map((item) => (
                  <li key={item.id ?? item.menuItemId} className="text-muted small">
                    {item.name} × {item.qty ?? item.quantity ?? 0} = ₹{item.price * (item.qty ?? item.quantity ?? 0)}
                  </li>
                ))}
              </ul>
              <div className="d-flex justify-content-between align-items-center">
                <strong>Total: ₹{order.totalDisplay}</strong>
                <span className="badge bg-info text-dark">Status: {order.statusDisplay || "Placed"}</span>
                <small className="text-muted">{order.dateDisplay}</small>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}