import "./about.css";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <>
      {/* Navbar */}
      <header>
        <nav className="navbar">
          <div className="logo">Modern<span>Agro</span></div>

          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/articles">Articles</Link></li>
            <li><Link to="/about" className="active">About Us</Link></li>
            <li><Link to="/store">Store</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/faq">FAQs</Link></li>
          </ul>
        </nav>
      </header>

      {/* About Page */}
      <section className="about-section">
        <h2>About Us</h2>

        <div className="about-content">
          <div className="about-image">
            <img src="/images/teacher type shii.jpeg" alt="Modern Agro Team" />
          </div>

          <div className="about-text">
            <p>
              At ModernAgro, we are passionate about transforming agriculture through innovation and knowledge.
              Founded with a vision to empower farmers with cutting-edge tools and techniques, we provide a
              platform where you can explore articles on precision farming, smart irrigation, and drone technology,
              while easily accessing quality seeds and eco-friendly chemicals to grow your success.
            </p>

            <p>
              Our team comprises agronomists, tech enthusiasts, and farming experts dedicated to bridging the gap
              between traditional practices and modern solutions. Partnering with trusted suppliers and agricultural
              communities, we ensure every product meets high standards, helping you boost yields and sustain your
              land for future generations.
            </p>

            <p>
              Whether you’re a smallholder or managing a large farm, we’re here to support your journey with
              reliable resources and expert insights.
            </p>

            <p>
              Join thousands of farmers worldwide who trust ModernAgro to lead the way in smart farming.
              Contact us at <a href="mailto:support@modernagro.com">support@modernagro.com</a> or reach out via
              WhatsApp at <strong>+1-800-555-AGRO</strong> to learn more about how we can help you thrive.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
