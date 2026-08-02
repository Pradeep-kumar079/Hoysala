import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../config";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { useCart } from "../context/CartContext";
import "./ProductDetail.css";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, user, loginWithGoogle } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [customization, setCustomization] = useState({});
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    let ignore = false;
    axios.get(`${API_URL}/api/products`)
      .then((response) => {
        if (!ignore) {
          const foundProduct = response.data.find((p) => p._id === id);
          setProduct(foundProduct || null);
          setLoading(false);

          // Set default customizations based on product category
          if (foundProduct) {
            const cat = foundProduct.category.toLowerCase();
            if (cat.includes("t-shirt") || cat.includes("apparel") || cat.includes("shirt") || cat.includes("dtf")) {
              setCustomization({ size: "M", printText: "", material: "100% Cotton" });
            } else if (cat.includes("gift") || cat.includes("art") || cat.includes("wood")) {
              setCustomization({ finish: "Standard Print", message: "" });
            } else {
              setCustomization({ size: "A4 Print", option: "Glossy Finish" });
            }
          }
        }
      })
      .catch((error) => {
        console.error("Error loading product details:", error);
        setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="product-detail-page">
        <Navbar />
        <div className="detail-loading-state">
          <div className="spinner"></div>
          <p>Assembling details from the archives...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-detail-page">
        <Navbar />
        <div className="detail-error-state">
          <h2>Product Not Found</h2>
          <p>The product you are looking for does not exist or has been archived.</p>
          <button className="back-btn" onClick={() => navigate("/products")}>
            Return to Shop Catalog
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  // Calculate pricing adjustments dynamically based on selected customizations
  let priceAdjustment = 0;
  if (customization.finish === "Classic Solid Wood (+₹199)") priceAdjustment = 199;
  if (customization.finish === "Royal Antique Gold (+₹399)") priceAdjustment = 399;
  if (customization.finish === "Earthy Carved Stone (+₹499)") priceAdjustment = 499;
  if (customization.size === "A3 Framed Canvas (+₹350)") priceAdjustment = 350;

  const basePrice = product.price;
  const itemPrice = basePrice + priceAdjustment;
  const totalPrice = itemPrice * quantity;

  const handleCustomizationChange = (e) => {
    const { name, value } = e.target;
    setCustomization((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleQuantityChange = (val) => {
    if (quantity + val < 1) return;
    setQuantity(quantity + val);
  };

  const handleAddToCart = () => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }
    addToCart(
      { ...product, price: itemPrice },
      quantity,
      customization
    );
  };

  const handleBuyNow = () => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }
    addToCart(
      { ...product, price: itemPrice },
      quantity,
      customization
    );
  };

  const handleModalLogin = async () => {
    try {
      await loginWithGoogle();
      setShowLoginModal(false);
    } catch (err) {
      console.error("Authentication popup error:", err);
    }
  };

  const catLower = product.category.toLowerCase();
  const isApparel = catLower.includes("t-shirt") || catLower.includes("apparel") || catLower.includes("shirt") || catLower.includes("dtf");
  const isGift = catLower.includes("gift") || catLower.includes("art") || catLower.includes("wood");

  return (
    <div className="product-detail-page">
      <Navbar />

      <section className="detail-container-section">
        <button className="back-to-shop-link" onClick={() => navigate("/products")}>
          ← Back to Shop Catalog
        </button>

        <div className="detail-grid">
          {/* Left: Product Image */}
          <div className="detail-image-box">
            <img
              src={`${API_URL}/uploads/${product.image}`}
              alt={product.title}
              onError={(e) => {
                e.target.src = "https://via.placeholder.com/500x500?text=No+Image";
              }}
            />
            <span className="detail-cat-badge">{product.category}</span>
          </div>

          {/* Right: Product Customization & Checkout */}
          <div className="detail-content-box">
            <span className="kn-heritage-mark">ಹೊಯ್ಸಳ ಮಳಿಗೆ • Crafts</span>
            <h1>{product.title}</h1>
            
            <div className="price-display">
              <span className="dynamic-price">₹{totalPrice}</span>
              {priceAdjustment > 0 && <span className="price-breakdown">(₹{itemPrice} per item)</span>}
            </div>

            <div className="product-description-text">
              <p>
                Every order is custom-made. Our {product.category.toLowerCase()} is hand-crafted with focus 
                on visual clarity, durability, and premium design, honoring the historic artistry of Karnataka.
              </p>
            </div>

            <div className="divider-line"></div>

            {/* Customization Forms based on Category */}
            <div className="customizations-form">
              <h3>Configure Your Piece</h3>

              {isApparel && (
                <>
                  <div className="detail-form-group">
                    <label htmlFor="size">Select Size</label>
                    <select
                      id="size"
                      name="size"
                      value={customization.size || "M"}
                      onChange={handleCustomizationChange}
                    >
                      <option value="S">S (Small)</option>
                      <option value="M">M (Medium)</option>
                      <option value="L">L (Large)</option>
                      <option value="XL">XL (Extra Large)</option>
                      <option value="XXL">XXL (Double Extra Large)</option>
                    </select>
                  </div>

                  <div className="detail-form-group">
                    <label htmlFor="material">Select Material</label>
                    <select
                      id="material"
                      name="material"
                      value={customization.material || "100% Cotton"}
                      onChange={handleCustomizationChange}
                    >
                      <option value="100% Cotton">100% Premium Cotton</option>
                      <option value="Sports Polyester">Sports Polyester Blend</option>
                    </select>
                  </div>

                  <div className="detail-form-group">
                    <label htmlFor="printText">Custom Slogan or Name to Print</label>
                    <input
                      type="text"
                      id="printText"
                      name="printText"
                      value={customization.printText || ""}
                      onChange={handleCustomizationChange}
                      placeholder="e.g. ಕನ್ನಡ ಗೆಳೆಯ / Name or Slogan"
                    />
                  </div>
                </>
              )}

              {isGift && (
                <>
                  <div className="detail-form-group">
                    <label htmlFor="finish">Select Finish Style</label>
                    <select
                      id="finish"
                      name="finish"
                      value={customization.finish || "Standard Print"}
                      onChange={handleCustomizationChange}
                    >
                      <option value="Standard Print">Standard High-HQ Print</option>
                      <option value="Classic Solid Wood (+₹199)">Classic Solid Wood Engraving (+₹199)</option>
                      <option value="Royal Antique Gold (+₹399)">Royal Antique Gold Finish (+₹399)</option>
                      <option value="Earthy Carved Stone (+₹499)">Earthy Carved Stone Plaque (+₹499)</option>
                    </select>
                  </div>

                  <div className="detail-form-group">
                    <label htmlFor="message">Custom Message to Engrave</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="3"
                      value={customization.message || ""}
                      onChange={handleCustomizationChange}
                      placeholder="Enter names, special dates, quotes, or wishes to engrave on the gift..."
                    ></textarea>
                  </div>
                </>
              )}

              {!isApparel && !isGift && (
                <>
                  <div className="detail-form-group">
                    <label htmlFor="size">Select Dimensions</label>
                    <select
                      id="size"
                      name="size"
                      value={customization.size || "A4 Print"}
                      onChange={handleCustomizationChange}
                    >
                      <option value="A4 Print">A4 High-HQ Print Only</option>
                      <option value="A3 Framed Canvas (+₹350)">A3 Framed Canvas Print (+₹350)</option>
                    </select>
                  </div>
                </>
              )}
            </div>

            <div className="divider-line"></div>

            {/* Quantity Selector & Action CTAs */}
            <div className="detail-actions-box">
              <div className="qty-picker">
                <button onClick={() => handleQuantityChange(-1)}>-</button>
                <span>{quantity}</span>
                <button onClick={() => handleQuantityChange(1)}>+</button>
              </div>

              <div className="cta-buttons-row">
                <button className="add-to-cart-cta" onClick={handleAddToCart}>
                  Add to Cart
                </button>
                <button className="buy-now-cta" onClick={handleBuyNow}>
                  Buy Now
                </button>
              </div>
            </div>

            <div className="trust-badges-row">
              <div className="badge-item">🛡️ 100% Secure Checkout</div>
              <div className="badge-item">🚚 Safe Delivery Across India</div>
              <div className="badge-item">🎨 Hand-Finished Quality Check</div>
            </div>

          </div>
        </div>
      </section>

      {/* LOGIN REQUIRED OVERLAY MODAL */}
      {showLoginModal && (
        <div className="login-modal-overlay">
          <div className="login-modal-card">
            <div className="modal-lock-icon">🔒</div>
            <h2>ಲಾಗಿನ್ ಅಗತ್ಯವಿದೆ</h2>
            <h3>Authentication Required</h3>
            <p>
              To customize items, add products to your cart, or check out, 
              please sign in with your Google account first.
            </p>
            <div className="login-modal-buttons">
              <button className="modal-login-btn" onClick={handleModalLogin}>
                Continue with Google
              </button>
              <button className="modal-cancel-btn" onClick={() => setShowLoginModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default ProductDetail;
