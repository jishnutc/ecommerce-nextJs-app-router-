"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [search, setSearch] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/products?search=${search}`);
      setSearch("");
    }
  };

  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif" }}>
        
        {/* ================= HEADER ================= */}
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
            {/* Logo (Left) */}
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

            {/* Search Bar (Center) */}
            <form
              onSubmit={handleSearch}
              style={{
                display: "flex",
                width: "40%",
              }}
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

            {/* Navigation (Right) */}
            <nav style={{ display: "flex", gap: "20px" }}>
              <Link href="/" style={{ color: "white", textDecoration: "none" }}>
                Home
              </Link>
              <Link href="/products" style={{ color: "white", textDecoration: "none" }}>
                 Products
              </Link>
              <Link href="/about" style={{ color: "white", textDecoration: "none" }}>
                About us
              </Link>
                <Link href="/contact" style={{ color: "white", textDecoration: "none" }}>
                Contact us
              </Link>
              <Link href="/cart" style={{ color: "white", textDecoration: "none" }}>
                Cart
              </Link>
            
            </nav>
          </div>
        </header>

        {/* ================= MAIN ================= */}
        <main style={{ minHeight: "80vh", padding: "20px" }}>
          {children}
        </main>

        {/* ================= FOOTER ================= */}
        <footer
          style={{
            backgroundColor: "#172337",
            color: "white",
            padding: "40px 30px",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "30px",
            }}
          >
            {/* Column 1 */}
            <div>
              <h4>About Us</h4>
              <p style={{ fontSize: "14px", color: "#ccc" }}>
                MyStore is your trusted online shopping destination.
                We provide quality products at the best prices.
              </p>
            </div>

            {/* Column 2 */}
            <div>
              <h4>Quick Links</h4>
              <p><Link href="/" style={{ color: "#ccc", textDecoration: "none" }}>Home</Link></p>
              <p><Link href="/products" style={{ color: "#ccc", textDecoration: "none" }}>Products</Link></p>
              <p><Link href="/about" style={{ color: "#ccc", textDecoration: "none" }}>About</Link></p>
              <p><Link href="/contact" style={{ color: "#ccc", textDecoration: "none" }}>Contact</Link></p>
            </div>

            {/* Column 3 */}
            <div>
              <h4>Customer Service</h4>
              <p style={{ color: "#ccc", fontSize: "14px" }}>Help Center</p>
              <p style={{ color: "#ccc", fontSize: "14px" }}>Returns</p>
              <p style={{ color: "#ccc", fontSize: "14px" }}>Shipping Info</p>
              <p style={{ color: "#ccc", fontSize: "14px" }}>FAQs</p>
            </div>

            {/* Column 4 */}
            <div>
              <h4>Contact Info</h4>
              <p style={{ color: "#ccc", fontSize: "14px" }}>
                📍 Calicut, Kerala, India
              </p>
              <p style={{ color: "#ccc", fontSize: "14px" }}>
                📧 support@mystore.com
              </p>
              <p style={{ color: "#ccc", fontSize: "14px" }}>
                📞 +91 98765 43210
              </p>
            </div>
          </div>

          <hr style={{ margin: "30px 0", borderColor: "#333" }} />

          <p style={{ textAlign: "center", color: "#aaa", fontSize: "14px" }}>
            © {new Date().getFullYear()} MyStore. All Rights Reserved.
          </p>
        </footer>

      </body>
    </html>
  );
}