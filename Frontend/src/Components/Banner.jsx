import './Banner.css';

const Banner = () => {
  return (

    <section className="banner">

      <div className="banner-overlay">

        <div className="banner-content">

          <h1>
            Welcome to <span>ನಮ್ಮ ಹೊಯ್ಸಳ</span>
          </h1>

          <p>
            Discover the rich culture, history, temples,
            and heritage of the great Hoysala Empire.
          </p>

          <div className="banner-buttons">

            <button className="explore-btn">
              Explore
            </button>

            <button className="learn-btn">
              Learn More
            </button>

          </div>

        </div>

      </div>

    </section>

  );
};

export default Banner;