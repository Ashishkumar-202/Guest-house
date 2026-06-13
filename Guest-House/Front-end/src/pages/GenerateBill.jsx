import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Footer from "../Footer";

function GenerateBill() {
  const { search } = useLocation();
  const query = new URLSearchParams(search);
  const data = query.get("data");
  const navigate = useNavigate();
  const theme = document.documentElement.getAttribute("data-theme") || "light";
  const isDark = theme === "dark";

  const orders = data ? JSON.parse(decodeURIComponent(data)) : {};

  const getTotal = () =>
    Object.values(orders).reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <>
      <section
        style={{
          maxWidth: "750px",
          margin: "40px auto",
          backgroundColor: "var(--surface)",
          color: "var(--text)",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 0 10px var(--shadow-soft)",
        }}
      >
        <h1 style={{ textAlign: "center", color: "var(--heading)" }}>🍽️ Guest House Bill</h1>
        <hr style={{ margin: "20px 0", borderColor: "var(--border)" }} />

        {Object.keys(orders).length > 0 ? (
          <>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "var(--table-head)" }}>
                  <th style={{ padding: "10px" }}>Item</th>
                  <th style={{ padding: "10px" }}>Qty</th>
                  <th style={{ padding: "10px" }}>Price</th>
                  <th style={{ padding: "10px" }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(orders).map(([name, item], index) => (
                  <tr key={index} style={{ textAlign: "center" }}>
                    <td style={{ padding: "10px" }}>{name}</td>
                    <td style={{ padding: "10px" }}>{item.quantity}</td>
                    <td style={{ padding: "10px" }}>₹{item.price}</td>
                    <td style={{ padding: "10px" }}>₹{item.price * item.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h2 style={{ textAlign: "right", marginTop: "20px", color: "var(--heading)" }}>
              Grand Total: ₹{getTotal()}
            </h2>

            {/* ✅ Payment Section */}
            <div
              style={{
                marginTop: "40px",
                padding: "20px",
                backgroundColor: "var(--surface-soft)",
                borderRadius: "8px",
                textAlign: "center",
              }}
            >
              <h2>💳 Payment Method</h2>
              <p style={{ fontSize: "16px", color: "var(--text-muted)" }}>
                You can pay securely using any UPI app:
              </p>

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "20px",
                  margin: "15px 0",
                  flexWrap: "wrap",
                }}
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Google_Pay_Logo.svg/2560px-Google_Pay_Logo.svg.png"
                  alt="Google Pay"
                  style={{ width: "70px", height: "auto" }}
                />
                <img
                  src="https://i.pinimg.com/736x/88/ff/f3/88fff330d69dcd30c90efbfa6410376d.jpg"
                  alt="PhonePe"
                  style={{ width: "70px", height: "auto" }}
                />
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPC3UNIfxgrAHMh6VLpvokIYGUjmHIVBSTjA&s"
                  alt="Paytm"
                  style={{ width: "70px", height: "auto" }}
                />
              </div>

              <p style={{ fontWeight: "bold", marginTop: "10px", color: "var(--text)" }}>
                UPI ID: <span style={{ color: "var(--accent-blue)" }}>9996918732@ptyes</span>
              </p>

             
              <div style={{ textAlign: "center", marginTop: "20px" }}>
                <h3>Scan to Pay (Paytm / Any UPI App)</h3>
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=9996918732@ptyes&pn=Ashish%20Kumar&am=${getTotal()}&cu=INR`}
                  alt="UPI QR Code"
                  style={{
                    marginTop: "10px",
                    borderRadius: "10px",
                    height: "200px",
                    width: "200px",
                    backgroundColor: isDark ? "#ffffff" : "transparent",
                  }}
                />
                <p style={{ fontSize: "14px", color: "var(--text-soft)", marginTop: "10px" }}>
                  Amount ₹{getTotal()} will be automatically filled when scanned.
                </p>
              </div>
            </div>

            {/* ✅ Buttons */}
            <div style={{ textAlign: "center", marginTop: "30px" }}>
              <button
                onClick={() => window.print()}
                style={{
                  backgroundColor: "var(--accent-blue)",
                  color: "white",
                  padding: "10px 20px",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  marginRight: "15px",
                }}
              >
                Print Bill
              </button>

              <button
                onClick={() => navigate("/food")}
                style={{
                  backgroundColor: "var(--accent-green)",
                  color: "white",
                  padding: "10px 20px",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Back to Menu
              </button>
            </div>
          </>
        ) : (
          <p style={{ textAlign: "center" }}>No items found in your bill.</p>
        )}
      </section>

      <Footer />
    </>
  );
}

export default GenerateBill;
