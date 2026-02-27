"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const addToCart = (product) => {
    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingItem = existingCart.find(
      (item) => item.id === product.id
    );

    if (existingItem) {
      const updatedCart = existingCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      localStorage.setItem("cart", JSON.stringify(updatedCart));
    } else {
      localStorage.setItem(
        "cart",
        JSON.stringify([...existingCart, { ...product, quantity: 1 }])
      );
    }

    alert("Added to Cart!");
  };

  return (
    <div
      style={{
        padding: "20px 40px",
        backgroundColor: "#f1f3f6",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ marginBottom: "25px" }}>All Products</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "20px",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              backgroundColor: "white",
              padding: "15px",
              borderRadius: "6px",
              boxShadow: "0 1px 5px rgba(0,0,0,0.1)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            {/* Clickable Area */}
            <Link
              href={`/products/${product.id}`}
              style={{
                textDecoration: "none",
                color: "inherit",
                cursor: "pointer",
              }}
            >
              <div>
                <div style={{ height: "160px", textAlign: "center" }}>
                  <img
                    src={product.image}
                    alt={product.title}
                    style={{
                      maxHeight: "100%",
                      maxWidth: "100%",
                      objectFit: "contain",
                    }}
                  />
                </div>

                <h4
                  style={{
                    fontSize: "14px",
                    margin: "10px 0",
                    height: "40px",
                    overflow: "hidden",
                  }}
                >
                  {product.title}
                </h4>

                <p style={{ fontWeight: "bold" }}>
                  ₹{Math.floor(product.price * 80)}
                </p>
              </div>
            </Link>

            {/* Add to Cart Button */}
            <button
              onClick={() => addToCart(product)}
              style={{
                marginTop: "10px",
                backgroundColor: "#fb641b",
                color: "white",
                padding: "8px",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}