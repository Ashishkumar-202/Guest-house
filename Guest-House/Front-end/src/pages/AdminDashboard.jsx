import React, { useEffect, useMemo, useState } from "react";
import { Navigate } from "react-router-dom";
import { apiUrl } from "../config/api";

const statusOptions = ["approved", "pending", "rejected"];

function AdminDashboard({ authToken, admin, onLogout }) {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionMessage, setActionMessage] = useState("");

  const totals = useMemo(() => {
    return bookings.reduce(
      (summary, booking) => {
        summary.total += 1;
        summary[booking.status] = (summary[booking.status] || 0) + 1;
        return summary;
      },
      { total: 0, approved: 0, pending: 0, rejected: 0 }
    );
  }, [bookings]);

  useEffect(() => {
    if (!authToken) {
      return;
    }

    const loadBookings = async () => {
      setIsLoading(true);
      setError("");

      try {
        const response = await fetch(apiUrl("/api/admin/bookings"), {
          headers: {
            Authorization: `Bearer ${authToken}`,
          },
        });

        const result = await response.json().catch(() => ({}));

        if (!response.ok) {
          if (response.status === 401) {
            onLogout();
          }
          setError(result.message || "Unable to load bookings.");
          return;
        }

        setBookings(result.bookings || []);
      } catch {
        setError("Unable to reach admin dashboard server.");
      } finally {
        setIsLoading(false);
      }
    };

    loadBookings();
  }, [authToken, onLogout]);

  if (!authToken) {
    return <Navigate to="/admin/login" replace />;
  }

  const updateStatus = async (bookingId, status) => {
    setActionMessage("");

    try {
      const response = await fetch(apiUrl(`/api/admin/bookings/${bookingId}`), {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ status }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (response.status === 401) {
          onLogout();
        }
        setActionMessage(result.message || "Unable to update booking.");
        return;
      }

      setBookings((current) =>
        current.map((booking) => (booking._id === bookingId ? result.booking : booking))
      );
      setActionMessage("Booking updated successfully.");
    } catch {
      setActionMessage("Unable to update booking right now.");
    }
  };

  const deleteBooking = async (bookingId) => {
    setActionMessage("");

    try {
      const response = await fetch(apiUrl(`/api/admin/bookings/${bookingId}`), {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (response.status === 401) {
          onLogout();
        }
        setActionMessage(result.message || "Unable to delete booking.");
        return;
      }

      setBookings((current) => current.filter((booking) => booking._id !== bookingId));
      setActionMessage("Booking removed.");
    } catch {
      setActionMessage("Unable to delete booking right now.");
    }
  };

  return (
    <section className="admin-page">
      <div className="admin-shell">
        <div className="admin-header">
          <div>
            <p className="auth-badge">Dashboard</p>
            <h1>Welcome, {admin?.name || "Admin"}</h1>
            <p className="admin-subtitle">Review all room bookings and manage approval status.</p>
          </div>

          <button className="admin-logout" type="button" onClick={onLogout}>
            Logout
          </button>
        </div>

        <div className="admin-stats">
          <div className="stat-card">
            <span>Total</span>
            <strong>{totals.total}</strong>
          </div>
          <div className="stat-card">
            <span>Approved</span>
            <strong>{totals.approved}</strong>
          </div>
          <div className="stat-card">
            <span>Pending</span>
            <strong>{totals.pending}</strong>
          </div>
          <div className="stat-card">
            <span>Rejected</span>
            <strong>{totals.rejected}</strong>
          </div>
        </div>

        {error ? <p className="auth-error">{error}</p> : null}
        {actionMessage ? <p className="admin-message">{actionMessage}</p> : null}

        {isLoading ? (
          <div className="admin-empty">Loading bookings...</div>
        ) : bookings.length === 0 ? (
          <div className="admin-empty">No bookings yet.</div>
        ) : (
          <div className="admin-bookings">
            {bookings.map((booking) => (
              <article className="admin-booking-card" key={booking._id}>
                <div className="admin-booking-top">
                  <div>
                    <h3>{booking.name}</h3>
                    <p>{booking.room}</p>
                  </div>
                  <span className={`booking-status booking-status-${booking.status}`}>
                    {booking.status}
                  </span>
                </div>

                <div className="admin-booking-grid">
                  <p><strong>Email:</strong> {booking.email}</p>
                  <p><strong>Phone:</strong> {booking.phone}</p>
                  <p><strong>Stay:</strong> {booking.checkin} to {booking.checkout}</p>
                  <p><strong>Guests:</strong> {booking.guests}</p>
                </div>

                <p className="admin-booking-message">
                  <strong>Guest note:</strong> {booking.message || "No message"}
                </p>
                <p className="admin-booking-message">
                  <strong>Approval message:</strong> {booking.approvalMessage || "Not generated"}
                </p>

                <div className="admin-actions">
                  {statusOptions.map((status) => (
                    <button
                      key={status}
                      type="button"
                      className={`admin-action-btn ${booking.status === status ? "active" : ""}`}
                      onClick={() => updateStatus(booking._id, status)}
                    >
                      {status}
                    </button>
                  ))}

                  <button
                    type="button"
                    className="admin-delete-btn"
                    onClick={() => deleteBooking(booking._id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default AdminDashboard;
