import './Categories.css';

const Categories = () => {
  const categoryData = [
    {
      title: "ವೀರಾ Sala Collection",
      subtitle: "Custom DTF Printed T-Shirts",
      image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop"
    },
    {
      title: "ಶಿಲ್ಪ ಕಲೆ",
      subtitle: "Custom Engraved Gifts & Plaques",
      image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1200&auto=format&fit=crop"
    },
    {
      title: "ವಿಶೇಷ ಮುದ್ರೆ",
      subtitle: "Personalized Mugs, Frames & Boxes",
      image: "https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?q=80&w=1200&auto=format&fit=crop"
    },
    {
      title: "ಕನ್ನಡ ವಿಲಾಸ",
      subtitle: "Heritage Home Decor & Art Prints",
      image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=1200&auto=format&fit=crop"
    }
  ];

  return (
    <section className="categories-section" id="categories-sec">
      <div className="section-header">
        <span className="section-subtitle">ನಮ್ಮ ವಿಭಾಗಗಳು • Categories</span>
        <h2 className="category-title">Heritage Collections</h2>
        <div className="title-divider"></div>
      </div>

      <div className="categories-container">
        {categoryData.map((item, index) => (
          <div className="category-card" key={index}>
            <div className="card-image-wrapper">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
              />
            </div>
            <div className="category-overlay">
              <h3>{item.title}</h3>
              <p>{item.subtitle}</p>
              <div className="card-action">Explore Collection →</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;