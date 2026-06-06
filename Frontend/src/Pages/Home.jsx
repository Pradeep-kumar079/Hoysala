import {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import Navbar from "../Components/Navbar";
import Banner from "../Components/Banner";
import Categories from "../Components/Categories";
import Footer from "../Components/Footer";

import "./Home.css";

const Home = () => {

  const [products, setProducts] =
    useState([]);

  useEffect(() => {

    fetchProducts();

  }, []);

  const fetchProducts =
    async () => {

      try {

        const response =
          await axios.get(
            "http://localhost:5000/api/products"
          );

        setProducts(
          response.data
        );

        console.log(
          response.data
        );

      } catch (error) {

        console.log(error);

      }

    };

  return (

    <div>

      {/* Navbar */}

      <Navbar />

      {/* Banner */}

      <Banner />

      {/* Categories */}

      <Categories />

      {/* Products */}

      <section className="products-section">

        <h1 className="products-title">

          Featured Products

        </h1>

        <div className="products-grid">

          {products.length > 0 ? (

            products.map(
              (product) => (

              <div
                className="product-card"
                key={product._id}
              >

                {/* Product Image */}

                <img

                  src={`http://localhost:5000/uploads/${product.image}`}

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

                  <button>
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

      {/* Footer */}

      <Footer />

    </div>

  );

};

export default Home;