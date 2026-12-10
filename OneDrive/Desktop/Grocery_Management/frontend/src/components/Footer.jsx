
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-about">
          <h2>FreshMart<span>.</span></h2>
          <p>
            Your trusted grocery destination for fresh fruits,
            vegetables, dairy products and everyday essentials.
            Quality products at affordable prices.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>

        <div className="footer-links">
          <h3>Categories</h3>
          <Link to="/">Fruits</Link>
          <Link to="/">Vegetables</Link>
          <Link to="/">Dairy Products</Link>
          <Link to="/">Snacks</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: support@freshmart.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: Bengaluru, India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} FreshMart.
          All Rights Reserved.
        </p>
        <p>Freshness Delivered With Care.</p>
      </div>
    </footer>
  );
}

export default Footer;
