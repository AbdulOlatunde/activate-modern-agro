import React from "react";
import { Link } from "react-router-dom";
import "./faqs.css";

export default function Faqs() {
  return (
    <>
      {/* Navbar */}
      <header>
        <nav className="navbar">
          <div className="logo">
            Modern<span>Agro</span>
          </div>
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/articles">Articles</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/store">Store</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/faqs" className="active">FAQs</Link></li>
          </ul>
        </nav>
      </header>

      {/* FAQ Section */}
      <main className="faq-section">
        <h1>Questions Our Users Commonly Ask</h1>

        <div className="faq">
          <div className="question">
            What types of products does ModernAgro offer?
          </div>
          <div className="answer">
            We offer a wide range of high-quality seeds, eco-friendly chemicals,
            and smart farming tools like irrigation kits and drone-compatible
            supplies. All products are sourced from trusted suppliers and come
            with detailed usage guides to ensure the best results for your farm.
          </div>
        </div>

        <div className="faq">
          <div className="question">
            How can I access the articles and learning resources?
          </div>
          <div className="answer">
            You can explore our free articles, guides, and video tutorials on
            topics like precision farming and drone technology by visiting the
            "Articles" section. Simply sign up for an account to save your
            favorites and access offline, perfect for areas with limited
            internet.
          </div>
        </div>

        <div className="faq">
          <div className="question">
            How do I track my order after purchasing?
          </div>
          <div className="answer">
            Once your order is placed, you’ll receive a confirmation email with
            a tracking link. Log in to your ModernAgro account under "Order
            History" to monitor delivery status, and you will also get updates
            via WhatsApp or email when your seeds or chemicals ship.
          </div>
        </div>

        <div className="faq">
          <div className="question">
            Are the products safe for organic farming?
          </div>
          <div className="answer">
            Yes, all our products are certified safe for organic farming and
            comply with global organic farming standards. Detailed product guides
            highlight the safest ways to use them.
          </div>
        </div>
      </main>
    </>
  );
}
