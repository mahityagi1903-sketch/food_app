import { useNavigate, useLocation } from "react-router-dom";

export default function OwnerNavbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path ? "nav-link active fw-bold text-warning" : "nav-link text-white";

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      {/* Logo */}
      <span
        className="navbar-brand fw-bold"
        style={{ cursor: "pointer" }}
        onClick={() => navigate("/owner")}
      >
        🍽️ FoodApp <span className="badge bg-warning text-dark ms-1" style={{ fontSize: "11px" }}>OWNER</span>
      </span>

      <div className="ms-auto d-flex align-items-center gap-3">
        <span className={isActive("/owner")} style={{ cursor: "pointer" }} onClick={() => navigate("/owner")}>
          🏠 Dashboard
        </span>
        <span className={isActive("/owner-orders")} style={{ cursor: "pointer" }} onClick={() => navigate("/owner-orders")}>
          📦 Orders
        </span>
        <span
          className="nav-link text-danger"
          style={{ cursor: "pointer" }}
          onClick={() => {
            // Clear all JWT and user data on logout
            localStorage.removeItem("token");
            localStorage.removeItem("userId");
            localStorage.removeItem("ownerId");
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
