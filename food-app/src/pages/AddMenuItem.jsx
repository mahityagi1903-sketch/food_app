import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";
import {
  addMenuItem,
  getMenuItems,
  getRestaurantById,
} from "../services/storage";

export default function AddMenuItem() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    isSpecial: false,
  });

  const [restaurant, setRestaurant] = useState(null);
  const [items, setItems] = useState([]);

  const [pageError, setPageError] = useState("");
  const [formError, setFormError] = useState("");

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadData = useCallback(async () => {
    try {
      setIsLoading(true);
      setPageError("");

      const [restaurantData, menuItems] = await Promise.all([
        getRestaurantById(id),
        getMenuItems(id),
      ]);

      setRestaurant(restaurantData || null);
      setItems(Array.isArray(menuItems) ? menuItems : []);
    } catch (err) {
      setPageError(err.response?.data?.message || "Failed to load menu items.");
      setRestaurant(null);
      setItems([]);
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.price) {
      setFormError("Name and Price are required.");
      return;
    }

    try {
      setIsSubmitting(true);
      setFormError("");

      await addMenuItem(id, {
        itemName: form.name,
        itemPrice: Number(form.price),
        itemDescription: form.description,
        isSpecial: form.isSpecial,
      });

      const refreshedItems = await getMenuItems(id);
      setItems(Array.isArray(refreshedItems) ? refreshedItems : []);

      setForm({
        name: "",
        price: "",
        description: "",
        isSpecial: false,
      });

      toast.success("Menu item added successfully!");
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to add menu item.";
      setFormError(msg);
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };



  return (
    <div className="container mt-4">
      <div className="d-flex align-items-center gap-2 mb-4">
        <button
          className="btn btn-outline-secondary btn-sm"
          onClick={() => navigate("/owner")}
        >
          ← Back
        </button>

        {restaurant && (
          <h3 className="mb-0">
            {restaurant.emoji ?? ""} {restaurant.name} — Menu Items
          </h3>
        )}
      </div>

      {pageError && <div className="alert alert-danger">{pageError}</div>}

      {isLoading ? (
        <div className="alert alert-secondary">Loading menu items...</div>
      ) : (
        <div className="row g-4">
          {/* Form */}
          <div className="col-md-4">
            <div className="card shadow-sm">
              <div className="card-header bg-primary text-white fw-bold">
                ➕ Add Menu Item
              </div>

              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  {formError && (
                    <div className="alert alert-danger py-2">
                      {formError}
                    </div>
                  )}

                  <div className="mb-3">
                    <label className="form-label">Item Name *</label>
                    <input
                      className="form-control"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Price (₹) *</label>
                    <input
                      className="form-control"
                      name="price"
                      type="number"
                      min="1"
                      value={form.price}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-control"
                      name="description"
                      rows={2}
                      value={form.description}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3 form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      name="isSpecial"
                      checked={form.isSpecial}
                      onChange={handleChange}
                    />
                    <label className="form-check-label">
                      Mark as Special
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-100"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Saving..." : "Add Item"}
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* List */}
          <div className="col-md-8">
            <h5 className="mb-3">
              Current Menu ({items.length} items)
            </h5>

            {items.length === 0 ? (
              <div className="alert alert-info">
                No menu items yet. Add your first item!
              </div>
            ) : (
              <div className="row">
                {items.map((item) => (
                  <div className="col-md-6 mb-3" key={item.id}>
                    <div className="card h-100 shadow-sm border-0">
                      <div className="card-body d-flex flex-column">
                        <div className="d-flex justify-content-between">
                          <h6>{item.itemName}</h6>


                        </div>

                        <p className="text-muted small flex-grow-1">
                          {item.itemDescription || "—"}
                        </p>

                        <div>
                          <span className="fw-bold text-success">
                            ₹{item.itemPrice}
                          </span>

                          {item.isSpecial && (
                            <span className="badge bg-warning text-dark ms-2">
                              Special
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}