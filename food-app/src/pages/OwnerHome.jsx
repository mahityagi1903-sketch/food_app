import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getRestaurants } from "../services/storage";

export default function OwnerHome() {
  const navigate = useNavigate();
  const [restaurants, setRestaurants] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadRestaurants = async () => {
    try {
      setIsLoading(true);
      setError("");
      // Get ownerId from localStorage to fetch only this owner's restaurants
      const ownerId = localStorage.getItem("ownerId");
      const data = await getRestaurants(ownerId ? { ownerId } : {});
      setRestaurants(Array.isArray(data) ? data : []);
    } catch (loadError) {
      setError(loadError.response?.data?.message || "Failed to load restaurants.");
      setRestaurants([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadRestaurants();
  }, []);



  return (
    <div className="container mt-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">🏠 Owner Dashboard</h2>
        <div className="d-flex gap-2">
          <button className="btn btn-success" onClick={() => navigate("/add-restaurant")}>
            ➕ Add Restaurant
          </button>
          <button className="btn btn-warning" onClick={() => navigate("/owner-orders")}>
            📦 View Orders
          </button>
        </div>
      </div>

      {/* Restaurant List */}
      <h5 className="mb-3">Your Restaurants ({restaurants.length})</h5>

      {error && <div className="alert alert-danger">{error}</div>}

      {isLoading ? (
        <div className="alert alert-secondary">Loading restaurants...</div>
      ) : restaurants.length === 0 ? (
        <div className="alert alert-info">
          You haven't added any restaurants yet.{" "}
          <span
            className="text-primary fw-bold"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/add-restaurant")}
          >
            Add your first restaurant →
          </span>
        </div>
      ) : (
        <div className="row">
          {restaurants.map((r) => (
            <div className="col-md-4 mb-3" key={r.id}>
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h5 className="card-title">{r.emoji} {r.name}</h5>
                  <p className="text-muted small mb-1">📍 {r.location}</p>
                  <p className="text-muted small mb-1">🍴 {r.cuisine}</p>
                  <span className="badge bg-success mb-3">⭐ {r.rating}</span>

                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-primary btn-sm flex-grow-1"
                      onClick={() => navigate(`/add-menu/${r.id}`)}
                    >
                      🍽️ Manage Menu
                    </button>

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