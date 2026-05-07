import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getOrders } from "../services/storage";

const STATUS_COLOR = {
  CREATED: "secondary",
  PENDING: "warning",
  READY: "info",
  DELIVERED: "success"
};

const STATUS_LABEL = {
  CREATED: "🆕 Pending",
  PENDING: "⏳ Pending",
  READY: "🍽️ Ready",
  DELIVERED: "✅ Delivered"
};

export default function Order() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadOrders = async () => {
    try {
      setIsLoading(true);
      setError("");
      const customerIdStr = localStorage.getItem("customerId");
      const token = localStorage.getItem("token");
      console.log("[Order.jsx] customerId:", customerIdStr);
      console.log("[Order.jsx] token:", token);
      if (!customerIdStr) {
        setError("Please log in to view your orders.");
        setIsLoading(false);
        return;
      }
      const data = await getOrders({ customerId: Number(customerIdStr) });
      const allOrders = Array.isArray(data) ? [...data].reverse() : [];
      // Show only active (non-delivered) orders
      const active = allOrders.filter(
        (o) => {
          const status = (o.orderStatus ?? o.status ?? "").toUpperCase();
          return status !== "DELIVERED";
        }
      );
      setOrders(active);
    } catch (e) {
      setError(e.response?.data?.message || "Failed to load orders.");
      setOrders([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
    // Auto-refresh every 30 seconds to show status updates
    const interval = setInterval(loadOrders, 30000);
    return () => clearInterval(interval);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">📦 My Current Orders</h2>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-secondary btn-sm" onClick={loadOrders}>🔄 Refresh</button>
          <button className="btn btn-outline-secondary btn-sm" onClick={() => navigate("/customer")}>← Home</button>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {isLoading ? (
        <div className="text-center py-5"><div className="spinner-border text-primary" /></div>
      ) : orders.length === 0 ? (
        <div className="text-center mt-5">
          <p className="display-6">📭</p>
          <p className="text-muted fs-5">No active orders right now.</p>
          <div className="d-flex gap-2 justify-content-center">
            <button className="btn btn-primary" onClick={() => navigate("/customer")}>Order Now</button>
            <button className="btn btn-outline-secondary" onClick={() => navigate("/history")}>View History</button>
          </div>
        </div>
      ) : (
        orders.map((order) => {
          const status = (order.orderStatus ?? order.status ?? "CREATED").toUpperCase();
          const items = Array.isArray(order.items) ? order.items : [];
          return (
            <div key={order.id} className="card mb-3 shadow-sm border-0">
              <div className={`card-header d-flex justify-content-between align-items-center bg-${STATUS_COLOR[status] || "secondary"} bg-opacity-25`}>
                <span className="fw-bold">🧾 Order #{String(order.id).slice(-5)}</span>
                <span className={`badge bg-${STATUS_COLOR[status] || "secondary"}`}>
                  {STATUS_LABEL[status] || status}
                </span>
              </div>
              <div className="card-body">
                {items.length > 0 ? (
                  <ul className="list-unstyled mb-2">
                    {items.map((item, idx) => (
                      <li key={item.id ?? idx} className="d-flex justify-content-between text-muted small border-bottom py-1">
                        <span>{item.name ?? item.itemName} × {item.qty ?? item.quantity ?? 1}</span>
                        <span>₹{(item.price ?? 0) * (item.qty ?? item.quantity ?? 1)}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  order.restaurant?.name && (
                    <div className="text-primary fw-semibold mb-2">
                      🍽️ {order.restaurant.name }
                    </div>
                  )
                )}
                <div className="d-flex justify-content-between align-items-center mt-2">
                  <strong className="text-success">Total: ₹{order.orderAmount ?? 0}</strong>
                  <small className="text-muted">{order.orderDate ?? ""}</small>
                </div>
              </div>
            </div>
          );
        })
      )}

      {orders.length > 0 && (
        <div className="text-center mt-3">
          <button className="btn btn-outline-primary" onClick={() => navigate("/history")}>📋 View Full Order History</button>
        </div>
      )}
    </div>
  );
}