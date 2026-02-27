"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
};

export default function ProductDetail() {
  const params = useParams();
  const id = params.id as string;

  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (!id) return;

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data: Product) => setProduct(data));
  }, [id]);

  if (!product) return <p style={{ padding: "20px" }}>Loading...</p>;

  return (
    <div
      style={{
        padding: "40px",
        backgroundColor: "#f1f3f6",
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: "40px",
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "6px",
        }}
      >
        {/* Image */}
        <div style={{ width: "400px", textAlign: "center" }}>
          <img
            src={product.image}
            alt={product.title}
            style={{
              maxWidth: "100%",
              maxHeight: "400px",
              objectFit: "contain",
            }}
          />
        </div>

        {/* Details */}
        <div style={{ flex: 1 }}>
          <h2>{product.title}</h2>

          <p
            style={{
              fontSize: "22px",
              fontWeight: "bold",
              color: "green",
              marginTop: "10px",
            }}
          >
            ₹{Math.floor(product.price * 80)}
          </p>

          <p style={{ marginTop: "20px" }}>{product.description}</p>

          <p style={{ marginTop: "20px", color: "gray" }}>
            Category: {product.category}
          </p>
        </div>
      </div>
    </div>
  );
}