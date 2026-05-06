import { useState } from "react";
import { toast } from 'react-toastify';
import { useNavigate } from "react-router-dom";
import { addRestaurant } from "../services/storage";

export default function AddRestaurant() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    cuisine: "",
    rating: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((curr) => ({ ...curr, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!formData.name.trim() || !formData.cuisine.trim()) {
      setError("Name and Cuisine are required.");
      return;
    }
    try {
      setIsSubmitting(true);
      setError("");
      setSuccess("");
      // Get ownerId from localStorage to associate restaurant with owner
      const ownerId = localStorage.getItem("ownerId");
      await addRestaurant(
        {
          ...formData,
          rating: formData.rating ? Number(formData.rating) : null,
        },
        ownerId
      );
      setSuccess(`"${formData.name}" added successfully!`);
      toast.success(`Restaurant "${formData.name}" added successfully!`);
      setFormData({ name: "", location: "", cuisine: "", rating: "" });
      setTimeout(() => navigate("/owner"), 1200);
    } catch (submitError) {
      const errMsg = submitError.response?.data?.message || "Failed to add restaurant.";
      setError(errMsg);
      toast.error(errMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-start mt-5"
      style={{ minHeight: "80vh", background: "#f8f9fa" }}
    >
      <div className="card shadow-sm p-4" style={{ width: "100%", maxWidth: "520px" }}>
        <div className="d-flex align-items-center gap-2 mb-4">
          <button className="btn btn-outline-secondary btn-sm" onClick={() => navigate("/owner")}>
            ← Back
          </button>
          <h4 className="mb-0">➕ Add New Restaurant</h4>
        </div>

        {error && <div className="alert alert-danger py-2">{error}</div>}
        {success && <div className="alert alert-success py-2">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Restaurant Name *</label>
            <input
              className="form-control"
              placeholder="e.g. Pizza Place"
              type="text"
              value={formData.name}
              onChange={handleInputChange}
              name="name"
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">Location</label>
            <input
              className="form-control"
              placeholder="e.g. Downtown, Mumbai"
              type="text"
              value={formData.location}
              onChange={handleInputChange}
              name="location"
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">Cuisine *</label>
            <input
              className="form-control"
              placeholder="e.g. Italian, Indian, Chinese"
              type="text"
              value={formData.cuisine}
              onChange={handleInputChange}
              name="cuisine"
            />
          </div>
          <div className="mb-4">
            <label className="form-label fw-semibold">Rating (1-5)</label>
            <input
              className="form-control"
              placeholder="e.g. 4.5"
              type="number"
              min="1"
              max="5"
              step="0.1"
              value={formData.rating}
              onChange={handleInputChange}
              name="rating"
            />
          </div>
          <button type="submit" className="btn btn-success w-100 fw-bold" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : "➕ Add Restaurant"}
          </button>
        </form>
      </div>
    </div>
  );
}