import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getRestaurants } from "../services/storage";

export default function CustomerHome() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [restaurants, setRestaurants] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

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
        (restaurant) =>
          restaurant.name?.toLowerCase().includes(search.toLowerCase()) ||
          restaurant.cuisine?.toLowerCase().includes(search.toLowerCase())
      ),
    [restaurants, search]
  );

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">🍽️ Restaurants</h2>
        <button
          className="btn btn-outline-warning btn-sm"
          onClick={() => navigate("/history")}
        >
          📋 Order History
        </button>
      </div>

      <input
        className="form-control mb-4"
        placeholder="🔍 Search by name or cuisine..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {error && <div className="alert alert-danger">{error}</div>}

      {isLoading ? (
        <div className="alert alert-secondary">Loading restaurants...</div>
      ) : filtered.length === 0 ? (
        <div className="alert alert-info">No restaurants found.</div>
      ) : (
        <div className="row">
          {filtered.map((r) => (
            <div className="col-md-4 mb-3" key={r.id}>
              <div
                className="card h-100 shadow-sm"
                onClick={() => navigate(`/menu/${r.id}`)}
                style={{ cursor: "pointer" }}
              >
                <div className="card-body">
                  <h4>{r.emoji} {r.name}</h4>
                  <p className="text-muted mb-1">🍴 {r.cuisine}</p>
                  {r.location && <p className="text-muted small mb-1">📍 {r.location}</p>}
                  {r.rating && <span className="badge bg-success">⭐ {r.rating}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}