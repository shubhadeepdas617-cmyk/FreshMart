
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";
import Footer from "../components/Footer";

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/products");
      setProducts(response.data.products || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load products."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/products/${id}`);
      alert("Product deleted successfully!");
      fetchProducts();
    } catch (err) {
      alert(
        err.response?.data?.message || "Unable to delete product."
      );
    }
  };

  const inStock = products.filter(
    (product) => product.quantity > 0
  ).length;

  const outOfStock = products.filter(
    (product) => product.quantity === 0
  ).length;

  const lowStock = products.filter(
    (product) => product.quantity > 0 && product.quantity <= 10
  ).length;

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Navbar />

      <main className="admin-container">

        {/* Dashboard Heading */}
        <div className="admin-header">
          <div>
            <span className="admin-tag">STORE MANAGEMENT</span>
            <h1>Admin Dashboard</h1>
            <p>Monitor your grocery inventory and manage products.</p>
          </div>

          <Link to="/admin/add-product" className="add-product-btn">
            <span>＋</span> Add Product
          </Link>
        </div>

        {/* Statistics */}
        <div className="admin-stats">

          <div className="stat-card total-stat">
            <div className="stat-icon">📦</div>
            <h3>Total Products</h3>
            <p>{products.length}</p>
            <span>Products in your inventory</span>
          </div>

          <div className="stat-card stock-stat">
            <div className="stat-icon">✓</div>
            <h3>In Stock</h3>
            <p>{inStock}</p>
            <span>Products currently available</span>
          </div>

          <div className="stat-card out-stat">
            <div className="stat-icon">!</div>
            <h3>Out of Stock</h3>
            <p>{outOfStock}</p>
            <span>Products unavailable</span>
          </div>

          <div className="stat-card low-stat">
            <div className="stat-icon">⚠</div>
            <h3>Low Stock</h3>
            <p>{lowStock}</p>
            <span>Products with 10 or fewer units</span>
          </div>

        </div>

        {/* Inventory */}
        <section className="inventory-section">

          <div className="inventory-heading">
            <div>
              <h2>Product Inventory</h2>
              <p>View, search and manage your grocery products.</p>
            </div>

            <span className="inventory-count">
              {filteredProducts.length} Products
            </span>
          </div>

          {/* Search and Filter */}
          <div className="inventory-filters">

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              <option value="Fruits">Fruits</option>
              <option value="Vegetables">Vegetables</option>
              <option value="Dairy">Dairy</option>
              <option value="Bakery">Bakery</option>
              <option value="Beverages">Beverages</option>
              <option value="Snacks">Snacks</option>
            </select>

          </div>

          {loading && (
            <p className="admin-message">Loading inventory...</p>
          )}

          {error && (
            <p className="error-message">{error}</p>
          )}

          {!loading && !error && (
            <div className="table-wrapper">

              <table className="inventory-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredProducts.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="empty-inventory">
                        No products found.
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map((product) => (
                      <tr key={product._id}>

                        <td className="inventory-product-name">
                          {product.name}
                        </td>

                        <td>
                          <span className="category-label">
                            {product.category}
                          </span>
                        </td>

                        <td className="inventory-price">
                          ₹{product.price}
                        </td>

                        <td>{product.quantity}</td>

                        <td>
                          {product.quantity === 0 ? (
                            <span className="stock-badge out">
                              Out of Stock
                            </span>
                          ) : product.quantity <= 10 ? (
                            <span className="stock-badge low">
                              Low Stock
                            </span>
                          ) : (
                            <span className="stock-badge available">
                              Available
                            </span>
                          )}
                        </td>

                        <td className="inventory-actions">
                          <Link
                            to={`/admin/edit-product/${product._id}`}
                            className="edit-btn"
                          >
                            Edit
                          </Link>

                          <button
                            onClick={() => handleDelete(product._id)}
                            className="delete-btn"
                          >
                            Delete
                          </button>
                        </td>

                      </tr>
                    ))
                  )}
                </tbody>
              </table>

            </div>
          )}

        </section>
      </main>

      <Footer />
    </>
  );
}

export default AdminDashboard;
