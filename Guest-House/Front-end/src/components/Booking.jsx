 
import React, { useState } from "react";
import Footer from "../Footer";
import { apiUrl } from "../config/api";

export default function Booking() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [approvalMessage, setApprovalMessage] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    const formData = new FormData(e.target);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(apiUrl("/api/bookings"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok) {
        setApprovalMessage(result.approvalMessage || "Your room booking has been approved.");
        setIsSubmitted(true);
        e.target.reset();
      } else {
        alert(`❌ ${result.message || "Something went wrong! Please try again later."}`);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("❌ Unable to save booking right now!");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div>
      <div className="booking-page">
        <div className="booking-container">
          <h1>Book Your Stay at Saini Guest House</h1>
          <p>Plan your perfect getaway with comfort and elegance.</p>

          {!isSubmitted ? (
            <form className="booking-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" name="name" placeholder="Enter your name" required />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input type="email" name="email" placeholder="Enter your email" required />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Check-In</label>
                  <input type="date" name="checkin" required />
                </div>
                <div className="form-group">
                  <label>Check-Out</label>
                  <input type="date" name="checkout" required />
                </div>
              </div>

              <div className="form-group">
                <label>Room Type</label>
                <select name="room" required>
                  <option value="">Select Room</option>
                  <option value="Deluxe Room">Deluxe Room</option>
                  <option value="Luxury Suite">Luxury Suite</option>
                  <option value="Standard Room">Standard Room</option>
                </select>
              </div>

              <div className="form-group">
                <label>Guests</label>
                <input type="number" name="guests" min="1" max="10" placeholder="Number of guests" required />
              </div>

              <div className="form-group">
                <label>Phone</label>
                <input type="text" name="phone" placeholder="Enter your phone number" required />
              </div>

              <textarea
                name="message"
                cols="30"
                rows="4"
                placeholder="Additional requests or details"
              ></textarea>

              <button type="submit" className="submit-btn" disabled={isSaving}>
                {isSaving ? "Saving..." : "Confirm Booking"}
              </button>
            </form>
          ) : (
            <div className="success-message">
              <h2>✅ Booking Confirmed!</h2>
              <p>{approvalMessage}</p>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
