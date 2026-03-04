"use client";

import { useEffect, useState } from "react";

export default function CartPage() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");

    // Ensure quantity exists
    const updatedCart = storedCart.map((item) => ({
      ...item,
      quantity: item.quantity || 1,
    }));

    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    // 🔔 Notify navbar
    window.dispatchEvent(new Event("cartUpdated"));
  }, []);

  const updateQuantity = (id, amount) => {
    const updatedCart = cartItems.map((item) => {
      if (item.id === id) {
        const newQty = item.quantity + amount;

        return {
          ...item,
          quantity: newQty > 1 ? newQty : 1,
        };
      }
      return item;
    });

    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    // 🔔 Notify navbar
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const removeItem = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);

    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    // 🔔 Notify navbar
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const totalPrice = cartItems.reduce((total, item) => {
    return total + Math.floor(item.price * 80) * item.quantity;
  }, 0);

  return (
    <div
      style={{
        padding: "40px",
        backgroundColor: "#f1f3f6",
        minHeight: "80vh",
      }}
    >
      <h1>My Cart</h1>

      {cartItems.length === 0 ? (
        <h3>Your cart is empty</h3>
      ) : (
        <>
          {cartItems.map((item) => (
            <div
              key={item.id}
              style={{
                backgroundColor: "white",
                padding: "20px",
                marginBottom: "20px",
                borderRadius: "8px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <h4>{item.title}</h4>
                <p>₹{Math.floor(item.price * 80)}</p>

                {/* Quantity Controls */}
                <div style={{ marginTop: "10px" }}>
                  <button onClick={() => updateQuantity(item.id, -1)}>
                    -
                  </button>

                  <span style={{ margin: "0 10px" }}>
                    {item.quantity}
                  </span>

                  <button onClick={() => updateQuantity(item.id, 1)}>
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={() => removeItem(item.id)}
                style={{
                  backgroundColor: "red",
                  color: "white",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Remove
              </button>
            </div>
          ))}

          <h3>Total Price: ₹{totalPrice}</h3>
        </>
      )}
    </div>
  );
}