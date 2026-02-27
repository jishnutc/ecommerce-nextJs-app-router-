"use client";

import { useEffect, useState } from "react";

export default function CartPage() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(storedCart);
  }, []);

  const removeItem = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + Math.floor(item.price * 80),
    0
  );

  return (
    <div style={{ padding: "40px", backgroundColor: "#f1f3f6", minHeight: "80vh" }}>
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
              }}
            >
              <div>
                <h4>{item.title}</h4>
                <p>₹{Math.floor(item.price * 80)}</p>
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