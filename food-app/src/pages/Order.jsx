import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getOrders } from "../services/storage";

const STATUS_COLOR = {
  Placed: "warning",
  Preparing: "info",
  Delivered: "success",
};

export default function Order() {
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
          setError("Please log in to view your orders.");
          setOrders([]);
          setIsLoading(false);
          return;
        }
        const customerId = Number(customerIdStr);
        const data = await getOrders({ customerId });
        setOrders(Array.isArray(data) ? [...data].reverse() : []);
      } catch (loadError) {
        setError(loadError.response?.data?.message || "Failed to load orders.");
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
        <h2 className="mb-0">📦 My Orders</h2>
        <button className="btn btn-outline-secondary btn-sm" onClick={() => navigate("/customer")}>
          ← Home
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {isLoading ? (
        <div className="alert alert-secondary">Loading orders...</div>
      ) : normalizedOrders.length === 0 ? (
        <div className="text-center mt-5">
          <p className="text-muted fs-5">No orders yet.</p>
          <button className="btn btn-primary" onClick={() => navigate("/customer")}>
            Order Now
          </button>
        </div>
      ) : (
        normalizedOrders.map((order) => (
          <div key={order.orderNumberDisplay} className="card mb-3 shadow-sm">
            <div className="card-header d-flex justify-content-between">
              <span>🧾 Order #{order.orderNumberDisplay.toString().slice(-5)}</span>
              <span className={`badge bg-${STATUS_COLOR[order.statusDisplay] || "secondary"}`}>
                {order.statusDisplay}
              </span>
            </div>
            <div className="card-body">
              <ul className="list-unstyled mb-2">
                {order.items.map((item) => (
                  <li key={item.id ?? item.menuItemId} className="d-flex justify-content-between text-muted small border-bottom py-1">
                    <span>{item.name} × {item.qty ?? item.quantity ?? 0}</span>
                    <span>₹{item.price * (item.qty ?? item.quantity ?? 0)}</span>
                  </li>
                ))}
              </ul>
              <div className="d-flex justify-content-between mt-2">
                <strong className="text-success">Total: ₹{order.totalDisplay}</strong>
                <small className="text-muted">{order.dateDisplay}</small>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}