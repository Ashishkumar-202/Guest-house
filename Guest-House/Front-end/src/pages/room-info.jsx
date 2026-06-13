// src/pages/Info.js
import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Info() {
  const navigate = useNavigate();

  // Inline styles as JS objects
  const styles = {
    page: {
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      color: "var(--text)",
      padding: "24px",
      maxWidth: "1100px",
      margin: "24px auto",
      lineHeight: 1.5,
    },
    hero: {
      display: "flex",
      gap: "20px",
      alignItems: "flex-start",
      marginBottom: "20px",
    },
    heroImage: {
      width: "58%",
      borderRadius: "12px",
      objectFit: "cover",
      boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
      maxHeight: "420px",
    },
    summaryCard: {
      width: "42%",
      background: "var(--surface)",
      borderRadius: "12px",
      padding: "18px",
      boxShadow: "0 6px 18px var(--shadow-soft)",
      display: "flex",
      flexDirection: "column",
      gap: "12px",
      justifyContent: "space-between",
    },
    titleRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      gap: "12px",
    },
    title: { margin: 0, fontSize: "22px", fontWeight: 700 },
    price: { fontSize: "20px", color: "var(--accent-orange)", fontWeight: 700 },
    oldPrice: {
      textDecoration: "line-through",
      color: "var(--text-soft)",
      marginRight: "8px",
      fontSize: "14px",
      fontWeight: 600,
    },
    badges: { display: "flex", gap: "8px", flexWrap: "wrap" },
    badge: {
      background: "var(--badge-bg)",
      color: "var(--badge-text)",
      padding: "6px 10px",
      borderRadius: "999px",
      fontSize: "13px",
      fontWeight: 600,
    },
    buttonPrimary: {
      background: "var(--accent-blue)",
      color: "#fff",
      border: "none",
      padding: "10px 16px",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: 700,
    },
    buttonGhost: {
      background: "transparent",
      color: "var(--accent-blue)",
      border: "1px solid var(--accent-blue)",
      padding: "8px 12px",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: 700,
    },
    section: { marginTop: "18px", background: "var(--surface)", padding: "16px", borderRadius: "10px" },
    grid: { display: "grid", gridTemplateColumns: "1fr 320px", gap: "18px", alignItems: "start" },
    amenitiesList: { display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "8px" },
    amenity: {
      background: "var(--surface-soft)",
      padding: "8px 10px",
      borderRadius: "8px",
      fontSize: "14px",
    },
    gallery: { display: "flex", gap: "8px", marginTop: "12px", flexWrap: "wrap" },
    galleryImg: { width: "calc(33% - 8px)", borderRadius: "8px", height: "110px", objectFit: "cover" },
    featuresList: { marginTop: "8px" },
    featureItem: { marginBottom: "8px" },
    policy: { fontSize: "14px", color: "var(--text-muted)", marginTop: "8px" },
    reviews: { marginTop: "12px" },
    reviewCard: {
      background: "var(--surface-soft)",
      padding: "12px",
      borderRadius: "8px",
      marginBottom: "8px",
    },
    backRow: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" },
    link: { color: "var(--accent-blue)", textDecoration: "none", fontWeight: 700 },
  };

  return (
    <div style={styles.page}>
      <div style={styles.backRow}>
        <button style={styles.buttonGhost} onClick={() => navigate(-1)}>
          ← Back
        </button>
        <Link to="/" style={styles.link}>
          View all rooms
        </Link>
      </div>

      <div style={styles.hero}>
        <img
          style={styles.heroImage}
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-vgGrms-mLPjevI6_gkw6X4CXbs4IUcYHhw&s"
          alt="Deluxe Room"
        />

        <div style={styles.summaryCard}>
          <div>
            <div style={styles.titleRow}>
              <h1 style={styles.title}>Deluxe Room</h1>
              <div>
                <span style={styles.oldPrice}>₹7,500</span>
                <span style={styles.price}>₹5,999 / night</span>
              </div>
            </div>

            <div style={styles.badges}>
              <span style={styles.badge}>Free Wi-Fi</span>
              <span style={styles.badge}>Breakfast included</span>
              <span style={styles.badge}>2 Guests</span>
            </div>

            <p style={{ marginTop: "12px", color: "var(--text)" }}>
              A cozy, spacious room with modern decor, king-sized bed, and a large window that gives a lovely city view. Perfect for couples or solo travelers looking for comfort and convenience.
            </p>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <Link to="/booking" style={{ textDecoration: "none" }}>
              <button style={styles.buttonPrimary}>Book Now</button>
            </Link>
            <button
              style={styles.buttonGhost}
              onClick={() => {
                // Example action: open contact or scroll to contact section
                window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
              }}
            >
              Contact
            </button>
          </div>
        </div>
      </div>

      <div style={styles.grid}>
        <div>
          <section style={styles.section}>
            <h2 style={{ marginTop: 0 }}>Room Highlights</h2>
            <ul style={styles.featuresList}>
              <li style={styles.featureItem}>King-size bed with premium linens</li>
              <li style={styles.featureItem}>Ensuite bathroom with shower and bathtub</li>
              <li style={styles.featureItem}>Air conditioning & temperature control</li>
              <li style={styles.featureItem}>Work desk with power outlets</li>
              <li style={styles.featureItem}>Flat-screen TV with streaming apps</li>
              <li style={styles.featureItem}>Complimentary bottled water</li>
            </ul>

            <h3 style={{ marginTop: "12px" }}>Amenities</h3>
            <div style={styles.amenitiesList}>
              <span style={styles.amenity}>Free Wi-Fi</span>
              <span style={styles.amenity}>Breakfast</span>
              <span style={styles.amenity}>Room service</span>
              <span style={styles.amenity}>Daily housekeeping</span>
              <span style={styles.amenity}>24/7 front desk</span>
              <span style={styles.amenity}>Laundry service</span>
              <span style={styles.amenity}>Parking</span>
            </div>

            <h3 style={{ marginTop: "12px" }}>Image Gallery</h3>
            <div style={styles.gallery}>
              <img
                style={styles.galleryImg}
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgtlAIpCQmrlJbu4j9EVdEImjib0nlEhaLVQ&s"
                alt="gallery-1"
              />
              <img
                style={styles.galleryImg}
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXbmDz5bWJEWneTTAcFSEDnrPcgfX861vsUQ&s"
                alt="gallery-2"
              />
              <img
                style={styles.galleryImg}
                src="https://cf.bstatic.com/xdata/images/hotel/max1024x768/676472704.jpg?k=ad02d6b7cbd3e1215eebb33249fb1da71fbb4b99e2ab10432d97018337be509c&o=&hp=1"
                alt="gallery-3"
              />
            </div>
          </section>

          <section style={{ ...styles.section, marginTop: "16px" }}>
            <h2 style={{ marginTop: 0 }}>Policies</h2>
            <p style={styles.policy}>
              <strong>Check-in:</strong> 2:00 PM • <strong>Check-out:</strong> 11:00 AM
            </p>
            <p style={styles.policy}>
              <strong>Cancellation:</strong> Free cancellation up to 24 hours before check-in. Within 24 hours, 50% charge applies.
            </p>
            <p style={styles.policy}>
              <strong>Children & extra beds:</strong> Children under 6 stay free. Extra bed available on request (charges apply).
            </p>
          </section>

          <section style={{ ...styles.section, marginTop: "16px" }}>
            <h2 style={{ marginTop: 0 }}>Guest Reviews</h2>
            <div style={styles.reviews}>
              <div style={styles.reviewCard}>
                <strong>Rahul</strong> <span style={{ color: "var(--text-soft)", marginLeft: "8px" }}>— 4.8/5</span>
                <p style={{ margin: "6px 0 0" }}>Excellent stay, friendly staff and very clean rooms. Breakfast was delicious.</p>
              </div>

              <div style={styles.reviewCard}>
                <strong>Ina</strong> <span style={{ color: "var(--text-soft)", marginLeft: "8px" }}>— 4.6/5</span>
                <p style={{ margin: "6px 0 0" }}>Great location and comfy bed. Would visit again.</p>
              </div>
            </div>
          </section>
        </div>

        <aside style={styles.section}>
          <h3 style={{ marginTop: 0 }}>Quick Info</h3>
          <p style={{ margin: "6px 0" }}>
            <strong>Size:</strong> 28 m²
          </p>
          <p style={{ margin: "6px 0" }}>
            <strong>Bed:</strong> King
          </p>
          <p style={{ margin: "6px 0" }}>
            <strong>Max Guests:</strong> 2 adults
          </p>

          <hr style={{ margin: "12px 0", border: "none", borderTop: "1px solid var(--border)" }} />

          <h4>Contact & Location</h4>
          <p style={{ margin: "6px 0" }}>Phone: +91 98765 43210</p>
          <p style={{ margin: "6px 0" }}>Email: info@guesthouse.com</p>

          <div style={{ marginTop: "14px", display: "flex", gap: "8px" }}>
            <Link to="/booking" style={{ textDecoration: "none", width: "100%" }}>
              <button style={{ ...styles.buttonPrimary, width: "100%" }}>Reserve This Room</button>
            </Link>
            <button
              style={{ ...styles.buttonGhost, width: "100%" }}
              onClick={() => {
                // Example: open map in new tab (replace href with real coordinates)
                window.open("https://www.google.com/maps", "_blank");
              }}
            >
              View Map
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Info;
