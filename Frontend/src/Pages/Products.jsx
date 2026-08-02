import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../config";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import "./Products.css";

const Products = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    axios.get(`${API_URL}/api/products`)
      .then((response) => {
        if (!ignore) {
          setProducts(response.data);
          setLoading(false);
        }
      })
      .catch((error) => {
        console.error("Error loading products:", error);
        setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  // Compute filtered products directly during rendering
  const filteredProducts = products.filter((p) => {
    const categoryMatch =
      selectedCategory === "All" ||
      p.category.toLowerCase() === selectedCategory.toLowerCase();
    const searchMatch =
      search.trim() === "" ||
      p.title.toLowerCase().includes(search.toLowerCase());
    return categoryMatch && searchMatch;
  });

  // Extract unique categories for filter tabs
  const categoriesList = ["All", ...new Set(products.map((p) => p.category))];

  return (
    <div className="products-page">
      <Navbar />

      <section className="shop-hero">
        <div className="shop-hero-content">
          <span className="section-subtitle">ನಮ್ಮ ಮಳಿಗೆ • Store</span>
          <h1>Premium Customized Merchandise</h1>
          <p>
            Explore our collections of customized gifts, DTF printed apparel, and photography prints.
            Tailored to fit your specifications and memories.
          </p>
        </div>
      </section>

      <section className="shop-catalog-section">
        <div className="shop-controls">
          {/* Search bar */}
          <div className="search-box">
            <input
              type="text"
              placeholder="Search products by title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Category Filter Tabs */}
          <div className="category-tabs">
            {categoriesList.map((cat, idx) => (
              <button
                key={idx}
                className={`tab-btn ${selectedCategory === cat ? "active" : ""}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading items from our workshop...</p>
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <div
                  className="product-card"
                  key={product._id}
                  onClick={() => navigate(`/product/${product._id}`)}
                >
                  <div className="product-image-wrapper">
                    <img
                      src={`${API_URL}/uploads/${product.image}`}
                      alt={product.title}
                      className="product-image"
                      onError={(e) => {
                        e.target.src =
                          "https://via.placeholder.com/300x250?text=No+Image";
                      }}
                    />
                    <span className="product-cat-tag">{product.category}</span>
                  </div>

                  <div className="product-content">
                    <h3>{product.title}</h3>
                    <h2>₹{product.price}</h2>
                    <button className="view-product-btn">
                      Configure & Buy
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-products-state">
                <h2>No Products Found</h2>
                <p>Try searching for a different item or check another category.</p>
              </div>
            )}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
};

export default Products;
