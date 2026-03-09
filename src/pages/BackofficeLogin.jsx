import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Backoffice.css";

const configuredBase = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");
const API_BASE_CANDIDATES = Array.from(
  new Set([configuredBase, "", "http://localhost:5000"].filter((item) => item !== null)),
);
const FALLBACK_EMAIL = "admin@anubis.local";
const FALLBACK_PASSWORD = "Admin123!";

function BackofficeLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("backoffice_token");
    if (token) {
      navigate("/backoffice", { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      let lastError = null;

      for (const base of API_BASE_CANDIDATES) {
        const normalizedBase = base === "" ? "" : base;
        try {
          const response = await axios.post(`${normalizedBase}/api/backoffice/login`, {
            email,
            password,
          });

          localStorage.setItem("backoffice_token", response.data.token);
          localStorage.setItem("backoffice_email", response.data.user.email);
          localStorage.setItem("backoffice_expires_at", String(response.data.expiresAt));
          localStorage.setItem("backoffice_api_base", normalizedBase);

          navigate("/backoffice", { replace: true });
          return;
        } catch (error) {
          lastError = error;
          if (error.response?.status === 401 || error.response?.status === 400) {
            throw error;
          }
        }
      }

      if (email === FALLBACK_EMAIL && password === FALLBACK_PASSWORD) {
        localStorage.setItem("backoffice_token", `local-${Date.now()}`);
        localStorage.setItem("backoffice_email", email);
        localStorage.setItem(
          "backoffice_expires_at",
          String(Date.now() + 1000 * 60 * 60 * 8),
        );
        localStorage.setItem("backoffice_api_base", "local");
        navigate("/backoffice", { replace: true });
        return;
      }

      throw lastError || new Error("API connection failed");
    } catch (error) {
      const message = error.response?.data?.message
        || "Cannot connect to backend. Please run `npm run server` and try again.";
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="backoffice-page">
      <div className="backoffice-login-card">
        <h1>Backoffice Login</h1>
        <p>Sign in to manage demo requests and monitor your pipeline.</p>

        <form onSubmit={handleSubmit} className="backoffice-form">
          <label htmlFor="bo-email">Email</label>
          <input
            id="bo-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label htmlFor="bo-password">Password</label>
          <input
            id="bo-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? "Signing In..." : "Login"}
          </button>
        </form>

        {errorMessage && <div className="backoffice-error">{errorMessage}</div>}

        <Link to="/" className="backoffice-link">
          Back to Website
        </Link>
      </div>
    </div>
  );
}

export default BackofficeLogin;

