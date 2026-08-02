import './Banner.css';

const Banner = () => {
  return (
    <section className="banner">
      <div className="banner-overlay">
        <div className="banner-content">
          <div className="banner-badge">ಪಾರಂಪರಿಕ ಮುದ್ರೆ • Estd 2026</div>
          <h1>
            Timeless Heritage, <br />
            <span>Modern Prints.</span>
          </h1>
          <p>
            Bring home premium DTF printed apparel, personalized gifts, and custom-engraved 
            souvenirs infused with the legendary stone-carving aesthetics of our great Hoysala dynasty.
          </p>
          <div className="banner-buttons">
            <button className="explore-btn" onClick={() => {
              document.getElementById('categories-sec')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              Explore Collection
            </button>
            <button className="learn-btn" onClick={() => {
              document.getElementById('products-sec')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              Customize Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;