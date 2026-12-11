
import { useState } from "react";
import API from "../services/api";

function ProductCard({ product }) {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const addToCart = async () => {
    try {
      setLoading(true);
      setMessage("");

      await API.post("/cart/add", {
        productId: product._id,
        quantity: 1
      });

      setMessage("Added to cart successfully!");

      // Notify Navbar to refresh cart count
      window.dispatchEvent(new Event("cartUpdated"));

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to add product to cart"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="product-card">
      <div className="product-image">
        {product.image ? (
          <img src={product.image} alt={product.name} />
        ) : (
          <span>🛒</span>
        )}
      </div>

      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3>{product.name}</h3>
        <p>{product.description}</p>

        <h3>₹{product.price}</h3>

        <p className={product.quantity > 0 ? "in-stock" : "out-stock"}>
          {product.quantity > 0
            ? `${product.quantity} available`
            : "Out of stock"}
        </p>

        {user?.role === "customer" && (
          <div className="cart-action">
            <button
              className="add-cart-btn"
              onClick={addToCart}
              disabled={loading || product.quantity <= 0}
            >
              {loading
                ? "Adding..."
                : product.quantity <= 0
                ? "Out of Stock"
                : "Add to Cart"}
            </button>

            {message && <p className="cart-message">{message}</p>}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductCard;
