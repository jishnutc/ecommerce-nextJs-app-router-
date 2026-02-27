export default function ContactPage() {
  return (
    <div style={{ padding: "50px", backgroundColor: "#f1f3f6", minHeight: "80vh" }}>
      
      <div
        style={{
          backgroundColor: "white",
          padding: "40px",
          borderRadius: "8px",
          maxWidth: "600px",
          margin: "auto",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <h1 style={{ color: "#2874f0", marginBottom: "20px" }}>
          Contact Us
        </h1>

        <p style={{ marginBottom: "15px" }}>
          📧 Email: support@mystore.com
        </p>

        <p style={{ marginBottom: "15px" }}>
          📞 Phone: +91 9876543210
        </p>

        <p style={{ marginBottom: "15px" }}>
          📍 Address: India
        </p>

        <p style={{ marginTop: "20px", color: "#555" }}>
          We are available Monday to Saturday, 9 AM – 6 PM.
        </p>
      </div>

    </div>
  );
}