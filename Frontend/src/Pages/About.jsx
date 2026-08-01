import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import "./About.css";

const About = () => {
  const values = [
    {
      title: "Precision",
      titleKn: "ನಿಖರತೆ",
      desc: "Like the master sculptors of the Belur and Halebidu temples who carved micro-details into solid soapstone, we execute every print, photograph, and design with absolute precision."
    },
    {
      title: "Artistry",
      titleKn: "ಕಲೆಗಾರಿಕೆ",
      desc: "We do not just mass-produce; we create pieces of art. Our customized gifts and designs reflect the traditional beauty of ancient Karnataka fused with modern trends."
    },
    {
      title: "Customization",
      titleKn: "ಗ್ರಾಹಕ ತೃಪ್ತಿ",
      desc: "Every memory is unique. We give our clients absolute control to personalize their garments and gifts, ensuring the final craft represents their personal stories."
    }
  ];

  return (
    <div className="about-page">
      <Navbar />

      {/* Hero Banner */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="section-subtitle">ನಮ್ಮ ಕಥೆ • Our Story</span>
          <h1>The Heritage of Carving, the Craft of Printing</h1>
          <p>
            Bridging centuries of Kannada artistry with state-of-the-art print and media technology.
          </p>
        </div>
      </section>

      {/* Story Details Section */}
      <section className="about-story-section">
        <div className="about-story-container">
          <div className="story-text">
            <h2>Modern Sculpting of Memories</h2>
            <p>
              The Hoysala Empire is immortalized through its temples, defined by intricate carvings and details. 
              At **ನಮ್ಮ ಹೊಯ್ಸಳ (Namma Hoysala)**, we draw inspiration from that same dedication to quality, detail, and craftsmanship.
            </p>
            <p>
              Established as a creative studio and print shop, we began with a simple vision: to turn client memories 
              into high-end physical assets. Today, we specialize in premium **Direct-to-Film (DTF) apparel printing**, 
              **custom gift engravings**, and **professional photography** services.
            </p>
            <p>
              For us, printing on a garment or engraving on a wooden plaque is not just a service—it is the modern 
              equivalent of carving on stone. We make sure it lasts, looks breathtaking, and honors your legacy.
            </p>
          </div>
          <div className="story-image">
            <img 
              src="https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=1200&auto=format&fit=crop" 
              alt="Hoysala stone carving sculpture detail" 
            />
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="about-values-section">
        <div className="section-header">
          <span className="section-subtitle">ನಮ್ಮ ನಿಯಮಗಳು • Core Pillars</span>
          <h2>Our Core Values</h2>
          <div className="title-divider"></div>
        </div>

        <div className="values-grid">
          {values.map((val, idx) => (
            <div key={idx} className="value-card">
              <span className="value-index">0{idx + 1}</span>
              <span className="kn-value-tag">{val.titleKn}</span>
              <h3>{val.title}</h3>
              <p>{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
