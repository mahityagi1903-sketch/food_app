import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCart, saveCart, saveOrder } from "../services/storage";

export default function Cart() {
  const navigate = useNavigate();
  const [cart, setCart] = useState(getCart);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const update = (id, delta) => {
    const updated = cart
      .map((item) => item.id === id ? { ...item, qty: item.qty + delta } : item)
      .filter((item) => item.qty > 0);
    saveCart(updated);
    setCart(updated);
  };

  const remove = (id) => {
    const updated = cart.filter((item) => item.id !== id);
    saveCart(updated);
    setCart(updated);
  };

  const total = cart.reduce((sum, item) => {
    const price = Number(item.price ?? item.itemPrice ?? 0);
    return sum + price * (item.qty ?? 0);
  }, 0);

  const placeOrder = async () => {
    if (cart.length === 0) return alert("Your cart is empty!");
    
    
    const restaurantId = cart[0]?.restaurantId;
    if (!restaurantId) {
      alert("Restaurant ID missing! Please clear cart and add items again.");
      return;
    }
    
    try {
      setIsSubmitting(true);
      const now = new Date();
      const customerId = Number(localStorage.getItem("customerId"));
      console.log("Placing order with restaurantId:", restaurantId);
      await saveOrder({
        customer: { id: customerId },
        restaurant: { id: Number(restaurantId) },
        items: cart.map((item) => ({
          id: item.id,
          menuItemId: item.id,
          name: item.name ?? item.itemName ?? "",
          price: Number(item.price ?? item.itemPrice ?? 0),
          qty: item.qty,
          quantity: item.qty,
        })),
        orderAmount: total, // Backend field name
        status: "Placed",
        date: now.toLocaleString(),
        createdAt: now.toISOString(),
      });
      saveCart([]);
      setCart([]);
      alert("🎉 Order placed successfully!");
      navigate("/Order");
    } catch (orderError) {
      alert(orderError.response?.data?.message || "Failed to place order.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mt-4">
      <h2>🛒 My Cart</h2>
      {cart.length === 0 ? (
        <div className="text-center mt-5">
          <p className="text-muted fs-5">Your cart is empty.</p>
          <button className="btn btn-primary" onClick={() => navigate("/customer")}>Browse Restaurants</button>
        </div>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="card p-3 mb-2 d-flex flex-row align-items-center justify-content-between">
              <div>
                <strong>{item.name ?? item.itemName ?? "Unnamed item"}</strong>
                <div className="text-muted small">₹{item.price ?? item.itemPrice ?? 0} each</div>
              </div>
              <div className="d-flex align-items-center gap-2">
                <button className="btn btn-outline-secondary btn-sm" onClick={() => update(item.id, -1)}>−</button>
                <span className="fw-bold">{item.qty}</span>
                <button className="btn btn-outline-secondary btn-sm" onClick={() => update(item.id, 1)}>+</button>
                <span className="ms-2 fw-bold text-success">₹{(Number(item.price ?? item.itemPrice ?? 0)) * item.qty}</span>
                <button className="btn btn-outline-danger btn-sm ms-2" onClick={() => remove(item.id)}>🗑️</button>
              </div>
            </div>
          ))}
          <div className="card p-3 mt-3 bg-light">
            <h5 className="mb-0">Total: <span className="text-success">₹{total}</span></h5>
          </div>
          <button className="btn btn-success mt-3 w-100" onClick={placeOrder} disabled={isSubmitting}>
            {isSubmitting ? "Placing Order..." : "✅ Place Order"}
          </button>
        </>
      )}
    </div>
  );
}