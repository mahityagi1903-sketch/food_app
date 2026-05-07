import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getRestaurants } from "../services/storage";

export default function CustomerHome() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [restaurants, setRestaurants] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const userName = localStorage.getItem("userName") || "there";

  useEffect(() => {
    const loadRestaurants = async () => {
      try {
        setIsLoading(true);
        setError("");
        const data = await getRestaurants();
        setRestaurants(Array.isArray(data) ? data : []);
      } catch (loadError) {
        setError(loadError.response?.data?.message || "Failed to load restaurants.");
        setRestaurants([]);
      } finally {
        setIsLoading(false);
      }
    };
    loadRestaurants();
  }, []);

  const filtered = useMemo(
    () =>
      restaurants.filter(
        (r) =>
          r.name?.toLowerCase().includes(search.toLowerCase()) ||
          r.cuisine?.toLowerCase().includes(search.toLowerCase())
      ),
    [restaurants, search]
  );

  return (
    <div className="container mt-4">
      {/* Welcome Banner */}
      <div className="p-4 mb-4 rounded-3" style={{ background: "linear-gradient(135deg, #ff6b35, #f7931e)", color: "white" }}>
        <h3 className="mb-1">👋 Hello, {userName}!</h3>
        <p className="mb-0">What would you like to eat today?</p>
      </div>

      {/* Quick Links */}
      <div className="d-flex gap-2 mb-4">
        <button className="btn btn-outline-primary btn-sm" onClick={() => navigate("/order")}>📦 My Orders</button>
        <button className="btn btn-outline-secondary btn-sm" onClick={() => navigate("/history")}>📋 Order History</button>
        <button className="btn btn-outline-warning btn-sm" onClick={() => navigate("/cart")}>🛒 Cart</button>
      </div>

      <h5 className="mb-3">🍽️ Available Restaurants</h5>

      <input
        className="form-control mb-4"
        placeholder="🔍 Search by name or cuisine..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {error && <div className="alert alert-danger">{error}</div>}

      {isLoading ? (
        <div className="text-center py-5"><div className="spinner-border text-primary" /></div>
      ) : filtered.length === 0 ? (
        <div className="alert alert-info">No restaurants found.</div>
      ) : (
        <div className="row">
          {filtered.map((r) => (
            <div className="col-md-4 mb-3" key={r.id}>
              <div
                className="card h-100 shadow-sm border-0"
                onClick={() => navigate(`/menu/${r.id}`)}
                style={{ cursor: "pointer", transition: "transform 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
              >
                <div className="card-body">
                  <h5 className="card-title fw-bold">{r.emoji || "🍴"} {r.name}</h5>
                  {r.cuisine && <p className="text-muted mb-1 small">🍴 {r.cuisine}</p>}
                  {r.location && <p className="text-muted small mb-1">📍 {r.location}</p>}
                  <div className="d-flex justify-content-between align-items-center mt-2">
                    {r.rating ? <span className="badge bg-success">⭐ {r.rating}</span> : <span />}
                    <span className="btn btn-sm btn-primary">View Menu →</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}