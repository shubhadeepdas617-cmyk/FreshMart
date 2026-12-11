
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    if (user?.role !== "customer") {
      setCartCount(0);
      return;
    }

    const fetchCartCount = async () => {
      try {
        const response = await API.get("/cart");
        setCartCount(response.data.totalItems || 0);
      } catch (error) {
        console.error("Failed to fetch cart count:", error);
      }
    };

    fetchCartCount();

    const handleCartUpdate = () => {
      fetchCartCount();
    };

    window.addEventListener("cartUpdated", handleCartUpdate);

    return () => {
      window.removeEventListener("cartUpdated", handleCartUpdate);
    };
  }, [user?.role]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
    window.location.reload();
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        FreshMart
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>

        {user?.role === "admin" && (
          <Link to="/admin">Admin Dashboard</Link>
        )}

        {user?.role === "customer" && (
          <Link to="/cart" className="cart-link">
            🛒 Cart ({cartCount})
          </Link>
        )}

        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="nav-register">
              Register
            </Link>
          </>
        ) : (
          <button onClick={logout} className="logout-btn">
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
