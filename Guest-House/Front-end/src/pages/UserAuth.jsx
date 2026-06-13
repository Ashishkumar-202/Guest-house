import React, { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { apiUrl } from "../config/api";

function UserAuth({ isAuthenticated, onLogin }) {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleChange = (event) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const endpoint = mode === "signup" ? "/api/auth/signup" : "/api/auth/login";
      const payload =
        mode === "signup"
          ? formData
          : { email: formData.email, password: formData.password };

      const response = await fetch(apiUrl(endpoint), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(result.message || "Authentication failed.");
        return;
      }

      onLogin(result.token, result.user);
      navigate("/", { replace: true });
    } catch {
      setError("Unable to connect to auth server.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <p className="auth-badge">Guest Access</p>
        <h1>{mode === "signup" ? "Create Your Account" : "Login to Website"}</h1>
        <p className="auth-subtitle">
          {mode === "signup"
            ? "Create your password and save your guest account."
            : "Login to your guest account to continue using the website."}
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === "signup" ? (
            <label>
              Full Name
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </label>
          ) : null}

          <label>
            Email
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </label>

          {error ? <p className="auth-error">{error}</p> : null}

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting
              ? mode === "signup"
                ? "Creating Account..."
                : "Logging In..."
              : mode === "signup"
                ? "Create Account"
                : "Login"}
          </button>
        </form>

        <div className="auth-switch">
          <p>
            {mode === "signup" ? "Already have an account?" : "New here?"}
          </p>
          <button type="button" className="auth-link-btn" onClick={() => setMode(mode === "signup" ? "login" : "signup")}>
            {mode === "signup" ? "Login instead" : "Create account"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default UserAuth;
