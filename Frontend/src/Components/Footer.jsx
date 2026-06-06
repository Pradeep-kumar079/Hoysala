import './Footer.css';

const Footer = () => {

  return (

    <footer className="footer">

      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-section">

          <h2 className="footer-logo">
            ನಮ್ಮ ಹೊಯ್ಸಳ
          </h2>

          <p className="footer-text">
            Bringing creativity, culture, photography,
            printing, and digital services together
            for your business and memories.
          </p>

        </div>

        {/* Quick Links */}
        <div className="footer-section">

          <h3>Quick Links</h3>

          <ul>

            <li>Home</li>
            <li>About</li>
            <li>Services</li>
            <li>Contact</li>
            <li><a href="/admin-login">Admin Login</a></li>

          </ul>

        </div>

        {/* Services */}
        <div className="footer-section">

          <h3>Services</h3>

          <ul>

            <li>T-Shirt Printing</li>
            <li>Gift Printing</li>
            <li>Photography</li>
            <li>Videography</li>

          </ul>

        </div>

        {/* Contact */}
        <div className="footer-section">

          <h3>Contact</h3>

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
          © 2026 ನಮ್ಮ ಹೊಯ್ಸಳ | All Rights Reserved
        </p>

      </div>

    </footer>

  );
};

export default Footer;