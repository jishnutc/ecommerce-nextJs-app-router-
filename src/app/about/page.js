export default function AboutPage() {
  return (
    <div style={{ padding: "40px 80px", backgroundColor: "#f1f3f6" }}>
      
      {/* Header Section */}
      <div
        style={{
          backgroundColor: "white",
          padding: "40px",
          borderRadius: "8px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          marginBottom: "30px",
        }}
      >
        <h1 style={{ marginBottom: "20px", color: "#2874f0" }}>
          About My E-Commerce Store
        </h1>
        <p style={{ fontSize: "16px", lineHeight: "1.8", color: "#333" }}>
          Welcome to My E-Commerce Store — your one-stop destination for the
          best products at unbeatable prices. Inspired by modern marketplaces,
          we provide a smooth and secure shopping experience.
        </p>
      </div>

      {/* Mission Section */}
      <div
        style={{
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "8px",
          marginBottom: "30px",
        }}
      >
        <h2 style={{ marginBottom: "15px" }}>Our Mission</h2>
        <p style={{ color: "#555", lineHeight: "1.7" }}>
          Our mission is to make online shopping simple, affordable, and
          accessible for everyone. We focus on quality products, fast delivery,
          and customer satisfaction.
        </p>
      </div>

      {/* Why Choose Us */}
      <div
        style={{
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "8px",
          marginBottom: "30px",
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>Why Choose Us?</h2>

        <ul style={{ lineHeight: "2", color: "#444" }}>
          <li>✔ Wide range of products</li>
          <li>✔ Secure payment options</li>
          <li>✔ Fast delivery</li>
          <li>✔ Easy returns</li>
          <li>✔ 24/7 Customer Support</li>
        </ul>
      </div>

      {/* Contact Info */}
      <div
        style={{
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "8px",
        }}
      >
        <h2 style={{ marginBottom: "15px" }}>Contact Information</h2>
        <p>Email: support@mystore.com</p>
        <p>Phone: +91 9876543210</p>
        <p>Location: India</p>
      </div>
    </div>
  );
}