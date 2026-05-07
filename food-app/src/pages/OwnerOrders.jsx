// foodapp-frontend/src/pages/OwnerOrders.jsx
import { useEffect, useMemo, useState } from "react";
import { getRestaurants, getOrders, updateOrderStatus } from "../services/storage";


const STATUS_COLOR = {
  PENDING: "warning",
  PREPARING: "info",
  READY: "info",
  DELIVERED: "success"
};

const STATUS_LABEL = {
  PENDING: "⏳ Pending",
  PREPARING: "👨‍🍳 Preparing",
  READY: "🍽️ Ready",
  DELIVERED: "✅ Delivered"
};

function mapOrders(data) {
  if (!Array.isArray(data)) return [];
  return data.map((o) => ({
    ...o,
    // normalize status and fields coming from backend
    status: o.orderStatus ?? o.status ?? "Placed",
    customerName: o.customer?.name || o.customerName || "N/A",
    items: o.items || o.orderItems || [],
  }));
}

export default function OwnerOrders() {
  console.log("OwnerOrders mounted");
  const [restaurants, setRestaurants] = useState([]);
  const [selectedRestaurantId, setSelectedRestaurantId] = useState(null);

  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // load owner restaurants first
  useEffect(() => {
    async function init() {
      setIsLoading(true);
      setError("");
      try {
        // Get ownerId from localStorage (or your auth context)
        const ownerId = localStorage.getItem("ownerId");
        console.log("ownerId being sent to backend:", ownerId);
        const allRestaurants = await getRestaurants(ownerId ? { ownerId } : {});
        const safeRestaurants = Array.isArray(allRestaurants) ? allRestaurants : [];
        setRestaurants(safeRestaurants);

        const firstId = safeRestaurants.length > 0 ? safeRestaurants[0].id : null;
        setSelectedRestaurantId(firstId);

        if (firstId) {
          const data = await getOrders({ restaurantId: firstId });
          setOrders(mapOrders(data));
        } else {
          setOrders([]);
        }
      } catch (e) {
        setError("Failed to load owner restaurants/orders.");
        setRestaurants([]);
        setSelectedRestaurantId(null);
        setOrders([]);
      } finally {
        setIsLoading(false);
      }
    }
    init();
  }, []);

  // reload orders whenever restaurant changes
  useEffect(() => {
    async function loadOrdersForRestaurant() {
      if (!selectedRestaurantId) return;
      setIsLoading(true);
      setError("");
      try {
        const data = await getOrders({ restaurantId: selectedRestaurantId });
        setOrders(mapOrders(data));
      } catch (e) {
        setError("Failed to load orders.");
        setOrders([]);
      } finally {
        setIsLoading(false);
      }
    }
    loadOrdersForRestaurant();
  }, [selectedRestaurantId]);

  const restaurantOptions = useMemo(() => {
    return restaurants.map((r) => ({
      id: r.id,
      label: `${r.name ?? "Restaurant"} (ID: ${r.id})`,
    }));
  }, [restaurants]);

  const handleStatusChange = async (orderId, newStatus) => {
    if (!selectedRestaurantId) return;
    setError("");
    try {
      await updateOrderStatus(orderId, newStatus);
      const data = await getOrders({ restaurantId: selectedRestaurantId });
      setOrders(mapOrders(data));
    } catch (e) {
      setError("Failed to update order status.");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Orders for Your Restaurant</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      {isLoading ? (
        <div className="alert alert-secondary">Loading...</div>
      ) : restaurants.length === 0 ? (
        <div className="alert alert-info">No restaurant assigned to this owner.</div>
      ) : (
        <div className="mb-3">
          <label className="form-label">Select Restaurant</label>
          <select
            className="form-select"
            value={selectedRestaurantId ?? ""}
            onChange={(e) => setSelectedRestaurantId(Number(e.target.value))}
          >
            {restaurantOptions.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      )}

      {!isLoading && selectedRestaurantId && orders.length === 0 ? (
        <div className="alert alert-info">No orders found.</div>
      ) : null}

      {!isLoading && selectedRestaurantId && orders.length > 0 ? (
        <table className="table table-bordered mt-3">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Current Status</th>
              <th>Change Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.customerName}</td>
                {/* Items column removed */}
                <td>
                  <span className={`badge bg-${STATUS_COLOR[o.status] || "secondary"}`}>
                    {STATUS_LABEL[o.status] || o.status}
                  </span>
                </td>
                <td>
                  <select
                    value={o.status}
                    onChange={(e) => handleStatusChange(o.id, e.target.value)}
                    className="form-select form-select-sm"
                  >
                    <option value="PENDING">Pending</option>
                    <option value="PREPARING">Preparing</option>
                    <option value="READY">Ready</option>
                    <option value="DELIVERED">Delivered</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
    </div>
  );
}
