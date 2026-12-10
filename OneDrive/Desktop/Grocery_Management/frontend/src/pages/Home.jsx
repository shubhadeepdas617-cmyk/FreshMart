
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import API from "../services/api";
import Footer from "../components/Footer";
function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/products", {
        params: {
          search: search || undefined,
          category: category || undefined,
        },
      });

      setProducts(response.data.products || []);
    } catch (err) {
      console.error("Product fetch error:", err);
      setError(
        err.response?.data?.message || "Unable to load products."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [search, category]);

  return (
    <>
      <Navbar />

      
        <section className="hero">
        <div className="hero-content">
            <div className="hero-text">
            <p className="hero-tag">FRESHNESS YOU CAN TRUST</p>

            <h1>
                Freshness at
                <br />
                your doorstep
            </h1>

            <p className="hero-description">
                From farm to your kitchen, discover the freshest
                fruits and vegetables delivered quickly and conveniently.
            </p>

            <a href="#products" className="shop-now-btn">
                Shop Now <span>→</span>
            </a>
            </div>

            <div className="hero-image">
            <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=85"
                alt="Fresh fruits and vegetables"
            />
            </div>
        </div>
        </section>


      <main className="container" id="products">
        <div className="section-heading">
          <h2>Our Products</h2>
          <p>Explore our grocery collection</p>
        </div>

        <div className="filters">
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

        {loading && <p className="status-message">Loading products...</p>}

        {error && <p className="error-message">{error}</p>}

        {!loading && !error && products.length === 0 && (
          <p className="status-message">No products found.</p>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
              />
            ))}
          </div>
        )}
      </main>
       <Footer />
    </>
  );
}

export default Home;
