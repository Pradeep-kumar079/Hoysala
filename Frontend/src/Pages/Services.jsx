import { useNavigate } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import "./Services.css";

const Services = () => {
  const navigate = useNavigate();

  const servicesData = [
    {
      id: "photography",
      title: "Professional Photography",
      titleKn: "ಛಾಯಾಗ್ರಹಣ",
      description: "Capturing details, moments, and emotions. We specialize in wedding coverage, traditional portraits, product photography, and visual storytelling.",
      features: [
        "Traditional & Cinematic Shoots",
        "E-Commerce Product Photography",
        "High-Resolution Edited Digital Files",
        "Outdoor Heritage Portfolios"
      ],
      price: "Starts from ₹5,000",
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "gifts",
      title: "Customized Gifting",
      titleKn: "ಶಿಲ್ಪ ಕಲೆ",
      description: "Beautiful personal memories engraved in wood and printed on high-end artifacts. Perfect for birthdays, weddings, anniversaries, and corporate events.",
      features: [
        "Custom Wood Carvings & Engravings",
        "Premium Printed Mugs & Frames",
        "Earthy Stone-Finish Plaques",
        "Custom Corporate Gift Hampers"
      ],
      price: "Starts from ₹299",
      image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "dtf",
      title: "DTF T-Shirt Printing",
      titleKn: "ವೀರ Sala Apparel",
      description: "Direct-to-Film (DTF) printing provides vibrant, durable, and highly detailed graphics on fabric. Custom designs, Kannada slogans, team wear, and hoodies.",
      features: [
        "Vibrant & Durable Multi-Color Prints",
        "100% Premium Cotton Fabrics",
        "No Minimum Order Quantity",
        "Custom Typography & Digital Mockups"
      ],
      price: "Starts from ₹399",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop"
    }
  ];

  return (
    <div className="services-page">
      <Navbar />

      <section className="services-hero">
        <div className="services-hero-content">
          <span className="section-subtitle">ನಮ್ಮ ಸೇವೆಗಳು • Offerings</span>
          <h1>Heritage Craftsmanship, Modern Services</h1>
          <p>
            Whether it is capturing raw emotions, customizing wood-carved artifacts, 
            or printing vibrant t-shirts, we bring dedication and heritage quality to every piece.
          </p>
        </div>
      </section>

      <section className="services-list-section">
        <div className="services-list-container">
          {servicesData.map((service, index) => (
            <div key={service.id} className={`service-item-card ${index % 2 === 1 ? "reverse" : ""}`}>
              <div className="service-img-wrapper">
                <img src={service.image} alt={service.title} />
              </div>
              <div className="service-details">
                <span className="kn-tag">{service.titleKn}</span>
                <h2>{service.title}</h2>
                <p className="service-description">{service.description}</p>
                
                <ul className="service-features">
                  {service.features.map((feat, i) => (
                    <li key={i}>✦ {feat}</li>
                  ))}
                </ul>

                <div className="service-meta">
                  <span className="service-price">{service.price}</span>
                  <button 
                    className="service-cta-btn"
                    onClick={() => navigate("/contact", { state: { selectedService: service.title } })}
                  >
                    Inquire Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
