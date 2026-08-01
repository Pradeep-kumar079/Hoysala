import { useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import "./Contact.css";

const Contact = () => {
  const location = useLocation();
  const [formData, setFormData] = useState(() => {
    const selectedService = location.state?.selectedService || "General Inquiry";
    return {
      name: "",
      email: "",
      phone: "",
      service: selectedService,
      message: ""
    };
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Mock form submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "General Inquiry",
        message: ""
      });
    }, 1500);
  };

  return (
    <div className="contact-page">
      <Navbar />

      <section className="contact-hero">
        <div className="contact-hero-content">
          <span className="section-subtitle">ಸಂಪರ್ಕಿಸಿ • Connect</span>
          <h1>Bring Your Creative Visions to Life</h1>
          <p>
            Have a custom design, photography request, or DTF bulk print order? 
            Reach out to our craftsmen and start building today.
          </p>
        </div>
      </section>

      <section className="contact-body-section">
        <div className="contact-body-container">
          
          {/* Contact Details Card */}
          <div className="contact-info-col">
            <div className="contact-card-info">
              <span className="info-kn-tag">ವಿಳಾಸ • Location</span>
              <h3>Visit Our Studio</h3>
              <p>ನಮ್ಮ ಹೊಯ್ಸಳ Creative Hub</p>
              <p>Belur Temple Road, Hassan</p>
              <p>Karnataka, India</p>
            </div>

            <div className="contact-card-info">
              <span className="info-kn-tag">ಮಾಹಿತಿ • Direct Channels</span>
              <h3>Get In Touch</h3>
              <p>📞 Call/WhatsApp: +91 9353198519</p>
              <p>✉️ Email: support@nammahoysala.com</p>
              <p>⏰ Mon - Sat: 9:00 AM - 7:00 PM</p>
            </div>
          </div>

          {/* Form Card */}
          <div className="contact-form-col">
            {submitted ? (
              <div className="contact-success-state">
                <div className="success-icon">✓</div>
                <h3>ಧನ್ಯವಾದಗಳು! Thank You!</h3>
                <p>
                  Your creative inquiry has been received. Our team will review your requirements 
                  and reach out to you within 24 hours.
                </p>
                <button className="reset-btn" onClick={() => setSubmitted(false)}>
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-title">
                  <h2>Creative Inquiry Form</h2>
                  <p>Fill out the details below and we will handle the rest.</p>
                </div>

                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter 10-digit number"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="service">Service Needed</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Professional Photography">Professional Photography</option>
                    <option value="Customized Gifting">Customized Gifting</option>
                    <option value="DTF T-Shirt Printing">DTF T-Shirt Printing</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message & Customization Details</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your design, sizing, sizing details, photo shoot dates, or prints quantity..."
                  ></textarea>
                </div>

                <button type="submit" className="form-submit-btn" disabled={loading}>
                  {loading ? "Sending..." : "Submit Inquiry"}
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
