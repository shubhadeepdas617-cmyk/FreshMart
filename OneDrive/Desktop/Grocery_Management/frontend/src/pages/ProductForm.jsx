
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";

function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEditing = Boolean(id);

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
    description: "",
    image: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isEditing) {
      fetchProduct();
    }
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);

      const response = await API.get(`/products/${id}`);
      const product = response.data.product;

      setForm({
        name: product.name || "",
        category: product.category || "",
        price: product.price ?? "",
        quantity: product.quantity ?? "",
        description: product.description || "",
        image: product.image || "",
      });
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load product."
      );
    } finally {
      setLoading(false);
    }
  };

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

      const productData = {
        name: form.name.trim(),
        category: form.category,
        price: Number(form.price),
        description: form.description,
        image: form.image,
      };

      if (isEditing) {
        // Update product details
        await API.put(`/products/${id}`, productData);

        // Update stock quantity separately
        await API.patch(`/products/${id}/stock`, {
          quantity: Number(form.quantity),
        });

        alert("Product updated successfully!");
      } else {
        // Add a new product
        await API.post("/products", {
          ...productData,
          quantity: Number(form.quantity),
        });

        alert("Product added successfully!");
      }

      navigate("/admin");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save product."
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEditing) {
    return (
      <>
        <Navbar />
        <p className="status-message">Loading product...</p>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="form-container">
        <form className="product-form" onSubmit={handleSubmit}>
          <h2>{isEditing ? "Edit Product" : "Add New Product"}</h2>

          <p>
            {isEditing
              ? "Update grocery product details."
              : "Enter the details of your new grocery product."}
          </p>

          {error && <p className="error-message">{error}</p>}

          <label>Product Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter product name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label>Category</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="Fruits">Fruits</option>
            <option value="Vegetables">Vegetables</option>
            <option value="Dairy">Dairy</option>
            <option value="Bakery">Bakery</option>
            <option value="Beverages">Beverages</option>
            <option value="Snacks">Snacks</option>
          </select>

          <label>Price (₹)</label>
          <input
            type="number"
            name="price"
            placeholder="Enter price"
            value={form.price}
            onChange={handleChange}
            min="0"
            step="0.01"
            required
          />

          <label>Stock Quantity</label>
          <input
            type="number"
            name="quantity"
            placeholder="Enter quantity"
            value={form.quantity}
            onChange={handleChange}
            min="0"
            step="1"
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            placeholder="Enter product description"
            value={form.description}
            onChange={handleChange}
            rows="4"
          />

          <label>Product Image URL (Optional)</label>
          <input
            type="url"
            name="image"
            placeholder="https://example.com/image.jpg"
            value={form.image}
            onChange={handleChange}
          />

          <button type="submit" disabled={loading}>
            {loading
              ? "Saving..."
              : isEditing
              ? "Update Product"
              : "Add Product"}
          </button>

          <Link to="/admin" className="cancel-link">
            Cancel
          </Link>
        </form>
      </div>
    </>
  );
}

export default ProductForm;
