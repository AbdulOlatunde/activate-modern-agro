import React from "react";
import { Link } from "react-router-dom";
import "./articles.css";

export default function Articles() {
  return (
    <>
      {/* Navbar */}
      <header>
        <nav className="navbar">
          <div className="logo">Modern<span>Agro</span></div>

          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/articles" className="active">Articles</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/store">Store</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/faq">FAQs</Link></li>
          </ul>
        </nav>
      </header>

      {/* Intro */}
      <section className="articles-intro">
        <h1>Modern Agriculture Insights</h1>
        <p>
          Stay updated with the latest trends, innovations, and practical 
          farming tips. From smart technology to organic practices, explore 
          articles that empower you to grow better and smarter.
        </p>
      </section>

      {/* Featured Article */}
      <section className="featured-article">
        <img src="/images/Futuristic agro.jpeg" alt="Featured Farming Tech" />
        <div className="featured-content">
          <h2>Discover How Precision Farming Boosts Crop Yield by 20%</h2>
          <p>
            Learn how drones, smart irrigation, and data-driven farming are 
            revolutionizing agriculture. This comprehensive guide provides 
            practical tips to help you get started with precision farming today.
          </p>

          {/* For now, no article page, so keep it on same page */}
          <Link to="/articles" className="btn">Read More</Link>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="articles-page">
        <h2>Latest Articles</h2>

        <div className="articles-grid">

          {/* Article 1 */}
          <div className="article-card">
            <img src="/images/Smart farmer using tablet control agricu….jpeg" alt="Organic Farming" />
            <h3>Why Organic Farming is the Future</h3>
            <p>
              Explore the benefits, challenges, and transition strategies to 
              sustainable organic farming practices.
            </p>
            <Link to="/articles" className="read-more">Read More</Link>
          </div>

          {/* Article 2 */}
          <div className="article-card">
            <img src="/images/farmer lady.jpeg" alt="Soil Health" />
            <h3>5 Ways to Improve Soil Health</h3>
            <p>
              Practical, natural methods for boosting soil fertility and ensuring 
              long-term sustainability.
            </p>
            <Link to="/articles" className="read-more">Read More</Link>
          </div>

          {/* Article 3 */}
          <div className="article-card">
            <img src="/images/African farmer holding package of vegeta….jpeg" alt="Climate Smart Agriculture" />
            <h3>Climate-Smart Agriculture Explained</h3>
            <p>
              How farmers can adapt to climate change with sustainable and 
              efficient farming systems.
            </p>
            <Link to="/articles" className="read-more">Read More</Link>
          </div>

          {/* Article 4 */}
          <div className="article-card">
            <img src="/images/Drip irrigation.jpeg" alt="Hydroponics Farming" />
            <h3>Hydroponics: Farming Without Soil</h3>
            <p>
              Discover the growing trend of hydroponics and why it might be the 
              solution for urban and space-limited farming.
            </p>
            <Link to="/articles" className="read-more">Read More</Link>
          </div>

          {/* Article 5 */}
          <div className="article-card">
            <img src="/images/tractor on farm.jpeg" alt="Smart Machinery" />
            <h3>How Smart Machinery is Changing Farming</h3>
            <p>
              From autonomous tractors to AI-powered harvesters, see how technology 
              is making farming more efficient.
            </p>
            <Link to="/articles" className="read-more">Read More</Link>
          </div>

          {/* Article 6 */}
          <div className="article-card">
            <img src="/images/farming-drone2.jpeg" alt="Water Conservation" />
            <h3>Water Conservation Tips for Farmers</h3>
            <p>
              Learn practical irrigation techniques and water-saving methods to 
              maximize yields with less waste.
            </p>
            <Link to="/articles" className="read-more">Read More</Link>
          </div>

        </div>
      </section>
    </>
  );
}
