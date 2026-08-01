import { useNavigate } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand Section */}
        <div className="footer-section brand-col">
          <h2 className="footer-logo" onClick={() => navigate("/")} style={{ cursor: 'pointer' }}>
            ನಮ್ಮ ಹೊಯ್ಸಳ
          </h2>
          <p className="footer-text">
            Premium custom DTF printed apparel, personalized gift engravings, and custom 
            artifacts crafted to keep your memories and heritage alive.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li onClick={() => navigate("/")}>Home</li>
            <li onClick={() => navigate("/about")}>About</li>
            <li onClick={() => navigate("/services")}>Services</li>
            <li onClick={() => navigate("/contact")}>Contact</li>
            <li><a href="/admin-login">Admin Login</a></li>
          </ul>
        </div>

        {/* Services */}
        <div className="footer-section">
          <h3>Crafts & Services</h3>
          <ul>
            <li onClick={() => navigate("/services")}>DTF T-Shirt Printing</li>
            <li onClick={() => navigate("/services")}>Custom Engravings</li>
            <li onClick={() => navigate("/services")}>Personalized Gift Items</li>
            <li onClick={() => navigate("/services")}>Photography</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Reach Us</h3>
          <ul>
            <li>📍 Karnataka, India</li>
            <li>📞 +91 9353198519</li>
            <li>✉️ support@nammahoysala.com</li>
          </ul>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <p>
          © 2026 ನಮ್ಮ ಹೊಯ್ಸಳ | Crafted with ❤️ in Karnataka
        </p>
      </div>
    </footer>
  );
};

export default Footer;