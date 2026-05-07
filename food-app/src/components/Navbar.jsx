import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [cartCount, setCartCount] = useState(0);

  // Recalculate cart count on every route change
  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const total = cart.reduce((sum, item) => sum + item.qty, 0);
    setCartCount(total);
  }, [location]);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">

      {/* Logo */}
      <span
        className="navbar-brand fw-bold"
        style={{ cursor: "pointer" }}
        onClick={() => navigate("/customer")}
      >
        FoodApp 🍔
      </span>

      {/* Right Side */}
      <div className="ms-auto d-flex align-items-center gap-3">

        <span style={{ cursor: "pointer", color: "white", fontSize: "14px" }} onClick={() => navigate("/order")}>
          📦 My Orders
        </span>

        <span style={{ cursor: "pointer", color: "white", fontSize: "14px" }} onClick={() => navigate("/history")}>
          📋 History
        </span>

        {/* Cart Icon with badge */}
        <div
          style={{ cursor: "pointer", fontSize: "22px", position: "relative" }}
          onClick={() => navigate("/cart")}
          title="Cart"
        >
          🛒
          {cartCount > 0 && (
            <span
              className="badge bg-danger"
              style={{
                position: "absolute", top: "-8px", right: "-10px",
                fontSize: "11px", borderRadius: "50%",
              }}
            >
              {cartCount}
            </span>
          )}
        </div>

        {/* Logout Button */}
        <span
          className="nav-link text-danger"
          style={{ cursor: "pointer" }}
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("userId");
            localStorage.removeItem("customerId");
            localStorage.removeItem("userName");
            navigate("/");
          }}
        >
          🚪 Logout
        </span>

      </div>
    </nav>
  );
}