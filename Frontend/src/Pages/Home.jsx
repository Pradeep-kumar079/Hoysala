import {
  useEffect,
  useState,
} from "react";

import axios from "axios";
import { API_URL } from "../config";

import { useNavigate } from "react-router-dom";

import Navbar from "../Components/Navbar";
import Banner from "../Components/Banner";
import Categories from "../Components/Categories";
import Footer from "../Components/Footer";

import "./Home.css";

const Home = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let ignore = false;
    axios.get(`${API_URL}/api/products`)
      .then(response => {
        if (!ignore) {
          setProducts(response.data);
        }
      })
      .catch(error => {
        console.log(error);
      });
    return () => {
      ignore = true;
    };
  }, []);

  const worksData = [
    {
      id: 1,
      title: "ವೀರ Sala Graphic Tee",
      category: "DTF Print Apparel",
      customer: "Pradeep K. (Bengaluru)",
      feedback: "The print colors are extremely vibrant and the cotton fabric is incredibly soft. Best customized tee!",
      image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop",
      rating: 5
    },
    {
      id: 2,
      title: "Hoysala Emblem Wood Plaque",
      category: "Custom Engravings",
      customer: "Anand S. (Hassan)",
      feedback: "Breathtaking precision in the engraving. It sits proudly in our living room. Highly recommended!",
      image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1200&auto=format&fit=crop",
      rating: 5
    },
    {
      id: 3,
      title: "Belur Heritage Portrait Session",
      category: "Outdoor Photography",
      customer: "Shruthi & Family (Mysuru)",
      feedback: "Captured our family moments perfectly amidst the ancient temple carvings. Absolutely stunning pictures.",
      image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=1200&auto=format&fit=crop",
      rating: 5
    }
  ];

  return (

    <div>

      {/* Navbar */}

      <Navbar />

      {/* Banner */}

      <Banner />

      {/* Categories */}

      <Categories />

      {/* Products */}

      <section className="products-section" id="products-sec">
        <div className="section-header">
          <span className="section-subtitle">ನಮ್ಮ ಉತ್ಪನ್ನಗಳು • Store</span>
          <h2 className="products-title">Featured Products</h2>
          <div className="title-divider"></div>
        </div>

        <div className="products-grid">

          {products.length > 0 ? (

            products.map(
              (product) => (

              <div
                className="product-card"
                key={product._id}
                onClick={() => navigate(`/product/${product._id}`)}
                style={{ cursor: "pointer" }}
              >

                {/* Product Image */}

                <img

                  src={`${API_URL}/uploads/${product.image}`}

                  alt={product.title}

                  className="product-image"

                  onError={(e) => {

                    e.target.src =
                      "https://via.placeholder.com/300x250?text=No+Image";

                  }}

                />

                {/* Product Content */}

                <div className="product-content">

                  <h3>
                    {product.title}
                  </h3>

                  <p className="product-category">
                    {product.category}
                  </p>

                  <h2>
                    ₹{product.price}
                  </h2>

                  <button onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/product/${product._id}`);
                  }}>
                    View Product
                  </button>

                </div>

              </div>

            ))

          ) : (

            <h2
              style={{
                textAlign: "center",
                width: "100%",
              }}
            >
              No Products Found
            </h2>

          )}

        </div>

      </section>


      {/*Our Works */}
      <section className="our-works-section" id="our-works-sec">
        <div className="section-header">
          <span className="section-subtitle">ನಮ್ಮ ಕಾರ್ಯಗಳು • Our Works</span>
          <h2 className="our-works-title">Our Recent Projects</h2>
          <div className="title-divider"></div>
        </div>

        <div className="works-grid">
          {worksData.map((work) => (
            <div className="work-card" key={work.id}>
              <div className="work-image-wrapper">
                <img src={work.image} alt={work.title} className="work-image" />
                <span className="work-category-tag">{work.category}</span>
              </div>
              <div className="work-content">
                <h3>{work.title}</h3>
                <div className="work-rating">
                  {"★".repeat(work.rating)}
                </div>
                <p className="work-feedback">
                  "{work.feedback}"
                </p>
                <span className="work-customer">
                  — {work.customer}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}

      <Footer />

    </div>

  );

};

export default Home;