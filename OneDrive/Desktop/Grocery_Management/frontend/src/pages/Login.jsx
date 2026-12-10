
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import API from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await API.post("/auth/login", form);

      const { token, user } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }

      window.location.reload();
    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid email or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <section className="login-page">
        <div className="login-wrapper">

          <div className="login-banner">
            <div className="banner-content">
              <div className="login-brand">
                <span className="brand-icon">🥬</span>
                <span>FreshMart</span>
              </div>

              <div>
                <p className="banner-tag">FRESHNESS EVERY DAY</p>
                <h1>
                  Fresh food.
                  <br />
                  Fresh life.
                </h1>
                <p className="banner-description">
                  Your everyday grocery essentials, fresh from
                  the market to your doorstep.
                </p>
              </div>

              <div className="banner-bottom">
                <span>🌱</span>
                Fresh choices. Better living.
              </div>
            </div>
          </div>

          <div className="login-form-section">
            <div className="login-form-content">

              <div className="login-heading">
                <span className="login-small-tag">
                  WELCOME BACK
                </span>

                <h2>Sign in to FreshMart</h2>

                <p>
                  Enter your details to access your account.
                </p>
              </div>

              {error && (
                <div className="login-error">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>

                <div className="login-input-group">
                  <label htmlFor="login-email">Email Address</label>
                  <input
                    id="login-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="login-input-group">
                  <label htmlFor="login-password">Password</label>
                  <input
                    id="login-password"
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="login-submit-btn"
                  disabled={loading}
                >
                  {loading ? "Signing in..." : "Sign In"}
                  <span>→</span>
                </button>

              </form>

              <div className="login-register">
                Don't have an account?
                <Link to="/register"> Create Account</Link>
              </div>

              <div className="login-security">
                🔒 Your account information is securely protected.
              </div>

            </div>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default Login;
