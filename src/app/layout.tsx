"use client";

import Link from "next/link";
import { useState, useEffect, ReactNode, FormEvent } from "react";
import { useRouter } from "next/navigation";

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  const [search, setSearch] = useState<string>("");
  const [cartCount, setCartCount] = useState<number>(0);
  const router = useRouter();

  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(
        localStorage.getItem("cart") || "[]"
      );

      // ✅ Count number of products in cart
      setCartCount(cart.length);
    };

    updateCartCount();

    // Listen when cart updates
    window.addEventListener("cartUpdated", updateCartCount);
    window.addEventListener("storage", updateCartCount);

    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
      window.removeEventListener("storage", updateCartCount);
    };
  }, []);

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/products?search=${search}`);
      setSearch("");
    }
  };

  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif" }}>
        {/* HEADER */}
        <header
          style={{
            backgroundColor: "#2874f0",
            padding: "15px 30px",
            color: "white",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {/* Logo */}
            <Link
              href="/"
              style={{
                color: "white",
                textDecoration: "none",
                fontSize: "22px",
                fontWeight: "bold",
              }}
            >
              MyStore
            </Link>

            {/* Search */}
            <form
              onSubmit={handleSearch}
              style={{ display: "flex", width: "40%" }}
            >
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  flex: 1,
                  padding: "8px",
                  border: "none",
                  outline: "none",
                  borderRadius: "4px 0 0 4px",
                }}
              />
              <button
                type="submit"
                style={{
                  padding: "8px 15px",
                  border: "none",
                  backgroundColor: "#ff9f00",
                  color: "white",
                  borderRadius: "0 4px 4px 0",
                  cursor: "pointer",
                }}
              >
                Search
              </button>
            </form>

            {/* Navigation */}
            <nav style={{ display: "flex", gap: "20px", alignItems: "center" }}>
              <Link href="/" style={{ color: "white" }}>
                Home
              </Link>

              <Link href="/products" style={{ color: "white" }}>
                Products
              </Link>

              <Link href="/about" style={{ color: "white" }}>
                About
              </Link>

              <Link href="/contact" style={{ color: "white" }}>
                Contact
              </Link>

              {/* 🛒 Cart with Badge */}
              <Link
                href="/cart"
                style={{
                  color: "white",
                  position: "relative",
                  textDecoration: "none",
                }}
              >
                🛒 Cart

                {cartCount > 0 && (
                  <span
                    style={{
                      position: "absolute",
                      top: "-8px",
                      right: "-15px",
                      backgroundColor: "red",
                      color: "white",
                      borderRadius: "50%",
                      padding: "3px 7px",
                      fontSize: "12px",
                      fontWeight: "bold",
                    }}
                  >
                    {cartCount}
                  </span>
                )}
              </Link>
            </nav>
          </div>
        </header>

        <main style={{ minHeight: "80vh", padding: "20px" }}>
          {children}
        </main>

        <footer
          style={{
            backgroundColor: "#172337",
            color: "white",
            padding: "30px",
            textAlign: "center",
          }}
        >
          © {new Date().getFullYear()} MyStore
        </footer>
      </body>
    </html>
  );
}