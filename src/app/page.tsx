"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
};

export default function Home() {
  const [featured, setFeatured] = useState<Product[]>([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=4")
      .then((res) => res.json())
      .then((data: Product[]) => setFeatured(data));
  }, []);

  return (
    <div style={{ backgroundColor: "#f1f3f6" }}>
      {/* Banner Section */}
      <section
        style={{
          backgroundColor: "#2874f0",
          color: "white",
          padding: "80px 20px",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "40px", marginBottom: "20px" }}>
          Welcome to My E-Commerce Store
        </h1>
        <p style={{ fontSize: "18px", marginBottom: "30px" }}>
          Best Deals | Best Prices | Fast Delivery
        </p>

        <Link
          href="/products"
          style={{
            backgroundColor: "white",
            color: "#2874f0",
            padding: "12px 30px",
            borderRadius: "4px",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          Shop Now
        </Link>
      </section>

      {/* Featured Products */}
      <section
        style={{
          backgroundColor: "white",
          padding: "40px",
        }}
      >
        <h2 style={{ marginBottom: "30px" }}>Featured Products</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
          }}
        >
          {featured.map((product) => (
            <div
              key={product.id}
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                borderRadius: "6px",
                textAlign: "center",
                backgroundColor: "#fff",
              }}
            >
              <div style={{ height: "150px", marginBottom: "10px" }}>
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
                  height: "40px",
                  overflow: "hidden",
                }}
              >
                {product.title}
              </h4>

              <p style={{ color: "#388e3c", fontWeight: "bold" }}>
                ₹{Math.floor(product.price * 80)}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}