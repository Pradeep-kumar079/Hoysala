import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Navbar.css";
import { useCart } from "../context/CartContext";
import { API_URL } from "../config";

const Navbar = () => {
  const navigate = useNavigate();
  const [menuActive, setMenuActive] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  // Shipping Form States
  const [phone, setPhone] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const {
    cart,
    isCartOpen,
    user,
    loginWithGoogle,
    logout,
    removeFromCart,
    updateQuantity,
    toggleCart,
    closeCart,
    cartItemCount,
    cartSubtotal,
    clearCart
  } = useCart();

  const toggleMenu = () => {
    setMenuActive(!menuActive);
  };

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
    } catch (error) {
      console.error("Authentication popup failed:", error);
    }
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!phone || !street || !city || !pincode) {
      setErrorMsg("Please fill out all address details.");
      return;
    }
    setErrorMsg("");

    try {
      const orderPayload = {
        user: {
          name: user.name,
          email: user.email,
          googleId: user.googleId
        },
        items: cart.map(item => ({
          _id: item._id,
          title: item.title,
          price: item.price,
          image: item.image,
          category: item.category,
          quantity: item.quantity,
          customization: item.customization
        })),
        totalAmount: cartSubtotal,
        shippingAddress: {
          phone,
          street,
          city,
          pincode
        },
        paymentMethod: "Cash on Delivery (COD)"
      };

      const response = await axios.post(`${API_URL}/api/orders`, orderPayload);
      const savedOrder = response.data;

      // Create WhatsApp message template
      let itemsFormatted = "";
      cart.forEach((item, index) => {
        const customDetails = Object.entries(item.customization)
          .map(([k, v]) => `${k}: ${v}`)
          .join(", ");
        itemsFormatted += `${index + 1}. ${item.title} x ${item.quantity} (₹${item.price}) [${customDetails}]\n`;
      });

      const whatsappText = `ನಮ್ಮ ಹೊಯ್ಸಳ (Namma Hoysala) - ORDER PLACED!
----------------------------------------
Order ID: #${savedOrder._id}
Customer: ${user.name}
Phone: ${phone}
Address: ${street}, ${city} - ${pincode}

Items Ordered:
${itemsFormatted}
Total Amount: ₹${cartSubtotal}
Payment Method: Cash on Delivery (COD)
----------------------------------------
Please confirm and process my order. Thank you!`;

      // Trigger WhatsApp API click-to-chat redirect in a new tab
      // Replace with your business or admin whatsapp phone number
      const adminWhatsApp = "919353198519"; 
      window.open(`https://wa.me/${adminWhatsApp}?text=${encodeURIComponent(whatsappText)}`, "_blank");

      // Reset states
      clearCart();
      closeCart();
      setIsCheckingOut(false);
      setPhone("");
      setStreet("");
      setCity("");
      setPincode("");
      setCheckoutSuccess(true);
    } catch (err) {
      console.error("Error creating order:", err);
      setErrorMsg("Failed to place order. Please try again.");
    }
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          {/* LOGO */}
          <div className="logo" onClick={() => navigate("/")}>
            ನಮ್ಮ ಹೊಯ್ಸಳ
          </div>

          {/* Hamburger Menu Icon for Mobile */}
          <div className="nav-hamburger-btn" onClick={toggleMenu}>
            {menuActive ? "✕" : "☰"}
          </div>

          {/* NAVIGATION */}
          <ul className={`nav-links ${menuActive ? "active" : ""}`}>
            <li onClick={() => { navigate("/"); setMenuActive(false); }}>Home</li>
            <li onClick={() => { navigate("/products"); setMenuActive(false); }}>Shop</li>
            <li onClick={() => { navigate("/services"); setMenuActive(false); }}>Services</li>
            <li onClick={() => { navigate("/about"); setMenuActive(false); }}>About</li>
            <li onClick={() => { navigate("/contact"); setMenuActive(false); }}>Contact</li>

            {/* CART ICON */}
            <div className="cart-icon-wrapper" onClick={toggleCart}>
              🛒
              {cartItemCount > 0 && <span className="cart-badge">{cartItemCount}</span>}
            </div>

            {/* USER PROFILE */}
            {user ? (
              <div className="profile-container">
                <img
                  src={user.image}
                  alt="profile"
                  className="profile-img"
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/30/d4af37?text=U";
                  }}
                />
                <span className="profile-name">
                  {user.name}
                </span>
                <button className="login-btn" onClick={logout}>
                  Logout
                </button>
              </div>
            ) : (
              <button className="login-btn" onClick={handleGoogleLogin}>
                Login
              </button>
            )}
          </ul>
        </div>
      </nav>

      {/* SHOPPING CART DRAWER OVERLAY */}
      {isCartOpen && (
        <div className="cart-drawer-overlay" onClick={closeCart}>
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <h2>নিಮ್ಮ ಬಂಡಿ • Cart</h2>
              <button className="close-cart-btn" onClick={closeCart}>✕</button>
            </div>

            {/* Drawer Content */}
            {!isCheckingOut ? (
              <>
                <div className="cart-items-list">
                  {cart.length > 0 ? (
                    cart.map((item) => (
                      <div className="cart-item-card" key={item.cartItemId}>
                        <img
                          src={`${API_URL}/uploads/${item.image}`}
                          alt={item.title}
                          onError={(e) => {
                            e.target.src = "https://via.placeholder.com/80x80?text=No+Image";
                          }}
                        />
                        <div className="cart-item-info">
                          <h4>{item.title}</h4>
                          <p className="item-price">₹{item.price}</p>
                          
                          {/* Render customizations */}
                          {Object.keys(item.customization).length > 0 && (
                            <div className="item-customizations-list">
                              {Object.entries(item.customization).map(([key, val]) => {
                                if (!val) return null;
                                return (
                                  <span key={key} className="custom-option-pill">
                                    <strong>{key}:</strong> {val}
                                  </span>
                                );
                              })}
                            </div>
                          )}

                          <div className="qty-controls">
                            <button onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}>-</button>
                            <span>{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}>+</button>
                            <button className="remove-item-btn" onClick={() => removeFromCart(item.cartItemId)}>
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="empty-cart-state">
                      <p className="empty-cart-icon">🛒</p>
                      <p>Your shopping cart is empty.</p>
                      <button className="shop-now-btn" onClick={() => { navigate("/products"); closeCart(); }}>
                        Shop Collection
                      </button>
                    </div>
                  )}
                </div>

                {cart.length > 0 && (
                  <div className="cart-footer">
                    <div className="cart-summary-line">
                      <span>Subtotal:</span>
                      <span className="cart-subtotal-price">₹{cartSubtotal}</span>
                    </div>
                    <button className="checkout-btn" onClick={() => setIsCheckingOut(true)}>
                      Proceed to Checkout
                    </button>
                  </div>
                )}
              </>
            ) : (
              /* COD Checkout Address Form */
              <div className="checkout-form-container">
                <button className="back-to-cart-btn" onClick={() => setIsCheckingOut(false)}>
                  ← Back to Cart Items
                </button>

                <h3>Shipping & Delivery</h3>
                <p className="checkout-note">We currently support cash on delivery (COD) across India.</p>

                {errorMsg && <div className="checkout-error">{errorMsg}</div>}

                <form onSubmit={handlePlaceOrder} className="checkout-fields">
                  <div className="checkout-field-group">
                    <label>WhatsApp / Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 919353198519"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>

                  <div className="checkout-field-group">
                    <label>Street Address</label>
                    <input
                      type="text"
                      required
                      placeholder="House No, Apartment, Road Name"
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                    />
                  </div>

                  <div className="checkout-field-group">
                    <label>City / Town</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Hassan, Mysuru"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                  </div>

                  <div className="checkout-field-group">
                    <label>Pincode</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 573201"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                    />
                  </div>

                  <div className="checkout-field-group">
                    <label>Payment Method</label>
                    <input type="text" readOnly value="Cash on Delivery (COD)" />
                  </div>

                  <div className="checkout-footer-summary">
                    <div className="summary-row">
                      <span>Total Items:</span>
                      <span>{cartItemCount} items</span>
                    </div>
                    <div className="summary-row grand-total">
                      <span>Grand Total:</span>
                      <span>₹{cartSubtotal}</span>
                    </div>
                  </div>

                  <button type="submit" className="confirm-order-btn">
                    Place COD Order & Ping Whatsapp
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CHECKOUT SUCCESS MODAL */}
      {checkoutSuccess && (
        <div className="success-modal-overlay">
          <div className="success-modal-card">
            <div className="modal-success-icon">✓</div>
            <h2>ಆದೇಶ ಯಶಸ್ವಿಯಾಗಿದೆ!</h2>
            <h3>Order Placed Successfully!</h3>
            <p>
              Your order has been recorded. A pre-filled WhatsApp message has been generated. 
              Please send it to confirm your dispatch with the admin.
            </p>
            <button className="modal-ok-btn" onClick={() => setCheckoutSuccess(false)}>
              Back to Catalog
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;