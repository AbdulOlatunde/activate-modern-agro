import React from "react";
import "./contact.css";
import { Link, NavLink } from "react-router-dom";


const Contact = () => {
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
              <a href="index.html">Home</a>
            </li>
            <li>
              <a href="articles.html">Articles</a>
            </li>
            <li>
              <a href="about.html">About Us</a>
            </li>
            <li>
              <a href="store.html">Store</a>
            </li>
            <li>
              <a href="contact.html" className="active">
                Contact Us
              </a>
            </li>
            <li>
              <a href="faq.html">FAQs</a>
            </li>
          </ul>
        </nav>
      </header>

      {/* Main Contact Section */}
      <section className="contact-page">
        <h2>Contact Us</h2>

        <div className="contact-image">
          <img src="/images/customer care.jpeg" alt="Customer Support" />
        </div>

        <div className="contact-details">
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
            <a href="mailto:support@modernagro.com">@modernagro.com</a>
          </p>
        </div>
      </section>
    </>
  );
};

export default Contact;
