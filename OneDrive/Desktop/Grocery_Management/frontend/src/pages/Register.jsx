
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import API from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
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

      await API.post("/auth/register", form);

      alert("Registration successful! Please login.");
      navigate("/login");
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed."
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

          {/* Left Welcome Panel */}
          <div className="login-banner">
            <div className="banner-content">

              <div className="login-brand">
                <span className="brand-icon">🥬</span>
                <span>FreshMart</span>
              </div>

              <div>
                <p className="banner-tag">JOIN THE FRESHMART FAMILY</p>

                <h1>
                  Fresh starts.
                  <br />
                  Fresh choices.
                </h1>

                <p className="banner-description">
                  Create your account and explore fresh groceries,
                  quality products and everyday essentials.
                </p>
              </div>

              <div className="banner-bottom">
                <span>🌱</span>
                A fresher way to shop.
              </div>

            </div>
          </div>

          {/* Right Registration Form */}
          <div className="login-form-section">
            <div className="login-form-content">

              <div className="login-heading">
                <span className="login-small-tag">
                  GET STARTED
                </span>

                <h2>Create your account</h2>

                <p>
                  Join FreshMart and make grocery shopping easier.
                </p>
              </div>

              {error && (
                <div className="login-error">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>

                <div className="login-input-group">
                  <label htmlFor="register-name">Full Name</label>

                  <input
                    id="register-name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="login-input-group">
                  <label htmlFor="register-email">Email Address</label>

                  <input
                    id="register-email"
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
                  <label htmlFor="register-password">Password</label>

                  <input
                    id="register-password"
                    type="password"
                    name="password"
                    placeholder="Create a password"
                    value={form.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    minLength="6"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="login-submit-btn"
                  disabled={loading}
                >
                  {loading ? "Creating Account..." : "Create Account"}
                  <span>→</span>
                </button>

              </form>

              <div className="login-register">
                Already have an account?
                <Link to="/login"> Sign In</Link>
              </div>

              <div className="login-security">
                🔒 Your information is securely protected.
              </div>

            </div>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default Register;
