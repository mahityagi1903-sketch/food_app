import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getMenuItems,
  getRestaurantById,
  getCart,
  saveCart,
} from "../services/storage";

export default function MenuItems() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [restaurant, setRestaurant] = useState(null);
  const [items, setItems] = useState([]);
  const [addedIds, setAddedIds] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        setError("");
        const [restaurantData, menuItems] = await Promise.all([
          getRestaurantById(id),
          getMenuItems(id),
        ]);
        setRestaurant(restaurantData || null);
        setItems(Array.isArray(menuItems) ? menuItems : []);
      } catch (loadError) {
        setError(loadError.response?.data?.message || "Failed to load menu.");
        setRestaurant(null);
        setItems([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [id]);

  const addToCart = (item) => {
    console.log("Menu page restaurant id:", id);
    if (!id) {
      alert("Restaurant ID missing! Cannot add to cart.");
      return;
    }
    const cart = getCart();
    const normalized = {
      id: item.id,
      name: item.itemName ?? item.name ?? "",
      price: Number(item.itemPrice ?? item.price ?? 0),
      description: item.itemDescription ?? item.description ?? "",
      isSpecial: item.isSpecial ?? false,
      restaurantId: id,
    };
    console.log("Adding to cart with restaurantId:", id);
    const existing = cart.find((c) => c.id === normalized.id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...normalized, qty: 1 });
    }
    saveCart(cart);
    setAddedIds((prev) => [...prev, normalized.id]);
    setTimeout(() => setAddedIds((prev) => prev.filter((x) => x !== normalized.id)), 1500);
  };

  return (
    <div className="container mt-4">
      <div className="d-flex align-items-center mb-3 gap-2">
        <button
          className="btn btn-outline-secondary btn-sm"
          onClick={() => navigate("/customer")}
        >
          ← Back
        </button>
        <h3 className="mb-0">
          {restaurant?.name || ""}
        </h3>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {isLoading ? (
        <div className="alert alert-secondary">Loading menu...</div>
      ) : items.length === 0 ? (
        <div className="alert alert-info">No menu items available for this restaurant yet.</div>
      ) : (
        <div className="row">
          {items.map((item) => (
            <div className="col-md-4 mb-3" key={item.id}>
              <div className="card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{item.itemName ?? item.name ?? "Unnamed item"}</h5>
                  <p className="text-muted small flex-grow-1">{item.itemDescription ?? item.description ?? "—"}</p>
                  <div className="d-flex justify-content-between align-items-center mt-2">
                    <span className="fw-bold text-success">₹{item.itemPrice ?? item.price ?? 0}</span>
                    <button
                      className={`btn btn-sm ${
                        addedIds.includes(item.id) ? "btn-success" : "btn-primary"
                      }`}
                      onClick={() => addToCart(item)}
                    >
                      {addedIds.includes(item.id) ? "✅ Added!" : "+ Add to Cart"}
                    </button>
                  </div>
                  {(item.isSpecial ?? false) && (
                    <div className="mt-2">
                      <span className="badge bg-warning text-dark">Special</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        className="btn btn-warning mt-3"
        onClick={() => navigate("/cart")}
      >
        🛒 View Cart
      </button>
    </div>
  );
}