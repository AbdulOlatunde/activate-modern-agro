import React from "react";
import "./home.css";
import { Link, NavLink } from "react-router-dom";

const Home = () => {
  return (
    <>
      {/* Navbar */}
      <header>
        <nav className="navbar">
          <div className="logo">
            Modern<span>Agro</span>
          </div>
          <ul className="nav-links">
            <li>
              <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/articles">Articles</NavLink>
            </li>
            <li>
              <NavLink to="/about">About Us</NavLink>
            </li>
            <li>
              <NavLink to="/store">Store</NavLink>
            </li>
            <li>
              <NavLink to="/contact">Contact Us</NavLink>
            </li>
            <li>
              <NavLink to="/faq">FAQs</NavLink>
            </li>
          </ul>
          <div className="nav-buttons">
            <Link to="#" className="btn login">
              Log In
            </Link>
            <Link to="#" className="btn signup">
              Sign Up
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>Grow Smarter With Modern Farming Solutions</h1>
          <p>Empowering Farmers with Smart Tools And Knowledge</p>

          <NavLink to="/articles" className="btn learn-more">
            Learn More
          </NavLink>
        </div>
        <div className="hero-image">
          <img src="/images/farming-done1.jpeg" alt="Farming Drone" />
        </div>
      </section>

      {/* Features / Articles Section */}
      <section className="features">
        <h2>Explore Cutting-Edge Techniques To Transform Your Harvest</h2>
        <div className="feature-cards">
          <div className="card">
            <NavLink to="/articles/precision-farming">
              <img src="/images/Futuristic agro.jpeg" alt="Feature 1" />
            </NavLink>
            <p>
              Discover How Precision Farming Boosts Crop Yield by 20% Using
              Drones And Smart Irrigation. Learn Practical Tips To Start!
            </p>
          </div>

          <div className="card">
            <NavLink to="/articles/smart-irrigation">
              <img src="/images/Drip irrigation.jpeg" alt="Feature 2" />
            </NavLink>
            <p>
              Learn How Smart Irrigation Save Water and boost Crop Health By
              Delivering Precise Amounts Of Water.
            </p>
          </div>

          <div className="card">
            <NavLink to="/articles/drones-in-farming">
              <img src="/images/farming-drone2.jpeg" alt="Feature 3" />
            </NavLink>
            <p>
              Discover How Drones Revolutionize Pest Management With Targeted
              Spraying, Reducing Chemical Use by up to 30%!
            </p>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="reviews">
        <h2>User Reviews</h2>
        <div className="review-cards">
          <div className="review">
            <img src="/images/chill alfa.JPG" alt="User 1" />
            <h3>Immap Ussey</h3>
            <p className="role">Farmer</p>
            <p className="review-text">
              Modern Agro has been really instrumental in the growth of my
              farm...
            </p>
          </div>

          <div className="review">
            <img src="/images/chill alfa.JPG" alt="User 2" />
            <h3>Reng Sayeed</h3>
            <p className="role">Farmer</p>
            <p className="review-text">
              All the products I have bought from here are really effective...
            </p>
          </div>

          <div className="review">
            <img src="/images/chill guy.JPG" alt="User 3" />
            <h3>Another Farmer</h3>
            <p className="role">Farmer</p>
            <p className="review-text">
              The articles are very helpful and practical. Highly recommended...
            </p>
          </div>

          <div className="review">
            <img src="/images/chill alfa.JPG" alt="User 1" />
            <h3>Immap Ussey</h3>
            <p className="role">Farmer</p>
            <p className="review-text">
              Modern Agro has been really instrumental in the growth of my
              farm...
            </p>
          </div>

          <div className="review">
            <img src="/images/chill alfa.JPG" alt="User 2" />
            <h3>Reng Sayeed</h3>
            <p className="role">Farmer</p>
            <p className="review-text">
              All the products I have bought from here are really effective...
            </p>
          </div>

          <div className="review">
            <img src="/images/chill guy.JPG" alt="User 3" />
            <h3>Another Farmer</h3>
            <p className="role">Farmer</p>
            <p className="review-text">
              The articles are very helpful and practical. Highly recommended...
            </p>
          </div>
        </div>
      </section>

      {/* Store Section */}
      <section className="store-section">
        <h2>Explore Our Store</h2>
        <div className="store-items">
          <div className="store-card">
            <img
              src="/images/Seed Packet.jpeg"
              alt="Silver Queen Organic Corn Seeds 25G"
            />
            <div className="card-info">
              <p>
                Silver Queen Organic Corn Seeds 25G
                <br />
                <span>Organic Vegetable Seeds</span>
              </p>
              <h4>$3.59</h4>
            </div>
          </div>

          <div className="store-card">
            <img
              src="/images/Organic fertilizer.jpeg"
              alt="Patoliya Organic Fertilizer 25kg"
            />
            <div className="card-info">
              <p>
                Patoliya Organic Fertilizer 25kg
                <br />
                <span>Specialty for Vegetable Farming</span>
              </p>
              <h4>$14.99</h4>
            </div>
          </div>

          <div className="store-card">
            <img
              src="/images/Seed Packet.jpeg"
              alt="Silver Queen Organic Corn Seeds 25G"
            />
            <div className="card-info">
              <p>
                Silver Queen Organic Corn Seeds 25G
                <br />
                <span>Organic Vegetable Seeds</span>
              </p>
              <h4>$3.59</h4>
            </div>
          </div>

          <div className="store-card">
            <img
              src="/images/Organic fertilizer.jpeg"
              alt="Patoliya Organic Fertilizer 25kg"
            />
            <div className="card-info">
              <p>
                Patoliya Organic Fertilizer 25kg
                <br />
                <span>Specialty for Vegetable Farming</span>
              </p>
              <h4>$14.99</h4>
            </div>
          </div>

          <div className="store-card">
            <img
              src="/images/Seed Packet.jpeg"
              alt="Silver Queen Organic Corn Seeds 25G"
            />
            <div className="card-info">
              <p>
                Silver Queen Organic Corn Seeds 25G
                <br />
                <span>Organic Vegetable Seeds</span>
              </p>
              <h4>$3.59</h4>
            </div>
          </div>

          <div className="store-card">
            <img
              src="/images/Organic fertilizer.jpeg"
              alt="Patoliya Organic Fertilizer 25kg"
            />
            <div className="card-info">
              <p>
                Patoliya Organic Fertilizer 25kg
                <br />
                <span>Specialty for Vegetable Farming</span>
              </p>
              <h4>$14.99</h4>
            </div>
          </div>
        </div>

        <NavLink to="/store" className="shop-btn">
          Shop Now
        </NavLink>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <h2>Contact Us</h2>
        <div className="contact-info">
          <p>
            <strong>Headquarters:</strong>
            <br />
            No 22, YouFitLostItYouTryFindUs Layout, Arlington, Texas, USA.
          </p>
          <p>
            <strong>Telephone No:</strong>
            <br />
            +1-800-555-AGRO
          </p>
          <p>
            <strong>Email:</strong>
            <br />
            support@modernagro.com
          </p>
        </div>
      </section>
    </>
  );
};

export default Home;
