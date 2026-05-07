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

export default function OrderHistory() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("ALL");

  useEffect(() => {
    const loadOrders = async () => {
      try {
        setIsLoading(true);
        setError("");
        const customerIdStr = localStorage.getItem("customerId");
        if (!customerIdStr) {
          setError("Please log in to view your order history.");
          setIsLoading(false);
          return;
        }
        const data = await getOrders({ customerId: Number(customerIdStr) });
        setOrders(Array.isArray(data) ? [...data].reverse() : []);
      } catch (e) {
        setError(e.response?.data?.message || "Failed to load order history.");
        setOrders([]);
      } finally {
        setIsLoading(false);
      }
    };
    loadOrders();
  }, []);

  const filtered = orders.filter((o) => {
    let status = (o.orderStatus ?? o.status ?? "CREATED").toUpperCase();
    // Treat COMPLETED as DELIVERED for filtering
    if (status === "COMPLETED") status = "DELIVERED";
    if (filter === "ALL") return true;
    if (filter === "ACTIVE") return status !== "DELIVERED";
    if (filter === "DELIVERED") return status === "DELIVERED";
    return true;
  });

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">📋 Order History</h2>
        <button className="btn btn-outline-secondary btn-sm" onClick={() => navigate("/customer")}>← Home</button>
      </div>

      {/* Filter tabs */}
      <div className="btn-group mb-4" role="group">
        {["ALL", "ACTIVE", "DELIVERED"].map((f) => (
          <button
            key={f}
            className={`btn btn-sm ${filter === f ? "btn-dark" : "btn-outline-dark"}`}
            onClick={() => setFilter(f)}
          >
            {f === "ALL" ? "All Orders" : f === "ACTIVE" ? "🔄 Active" : "✅ Delivered"}
          </button>
        ))}
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {isLoading ? (
        <div className="text-center py-5"><div className="spinner-border text-primary" /></div>
      ) : filtered.length === 0 ? (
        <div className="text-center mt-5">
          <p className="display-6">📭</p>
          <p className="text-muted fs-5">No orders found.</p>
          <button className="btn btn-primary" onClick={() => navigate("/customer")}>Order Now</button>
        </div>
      ) : (
        filtered.map((order) => {
          let status = (order.orderStatus ?? order.status ?? "CREATED").toUpperCase();
          if (status === "COMPLETED") status = "DELIVERED";
          const items = Array.isArray(order.items) ? order.items : [];
          return (
            <div key={order.id} className={`card mb-3 shadow rounded-4 border-0`}>
              <div className={`card-header d-flex justify-content-between align-items-center bg-${STATUS_COLOR[status] || "secondary"} bg-opacity-25`}>
                <span className="fw-bold">🧾 Order #{order.orderNumber || order.id}</span>
                <div className="d-flex align-items-center gap-2">
                  <span className={`badge bg-${STATUS_COLOR[status] || "secondary"}`}>
                    {STATUS_LABEL[status] || status}
                  </span>
                  <small className="text-muted">
                    {order.orderDate ? new Date(order.orderDate).toLocaleString() : ""}
                  </small>
                </div>
              </div>
              <div className="card-body">
                {order.restaurant?.name && (
                  <div className="mb-2 text-primary fw-semibold">
                    🍽️ {order.restaurant.name}
                  </div>
                )}
                {items.length > 0 ? (
                  <ul className="list-unstyled mb-2">
                    {items.map((item, idx) => (
                      <li key={item.id ?? idx} className="d-flex justify-content-between text-muted small border-bottom py-1">
                        <span>
                          {item.name ?? item.itemName}
                          {(item.qty ?? item.quantity ?? 1) > 1 && (
                            <span className="badge bg-secondary ms-2">
                              ×{item.qty ?? item.quantity ?? 1}
                            </span>
                          )}
                        </span>
                        <span>₹{(item.price ?? 0) * (item.qty ?? item.quantity ?? 1)}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                <div className="d-flex justify-content-between align-items-center mt-2">
                  <strong className="text-success">Total: ₹{order.orderAmount ?? 0}</strong>
                  <button
                    className="btn btn-outline-primary btn-sm"
                    onClick={() => alert("Reorder feature coming soon!")}
                  >
                    Reorder
                  </button>
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}