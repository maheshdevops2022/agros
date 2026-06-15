import React from "react";
import "../Assets/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h2>🌾 AGROS</h2>
          <p>
            Empowering farmers with modern agricultural solutions, quality products, and sustainable
            farming practices.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>
              <a href="/home">Home</a>
            </li>
            <li>
              <a href="/products">Products</a>
            </li>
            <li>
              <a href="/farmers">Farmers</a>
            </li>
            <li>
              <a href="/contact">Contact</a>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Our Products</h3>
          <ul>
            <li>🌾 Paddy</li>
            <li>🌶️ Chilli</li>
            <li>🧶 Cotton</li>
            <li>🌽 Maize</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact Info</h3>

          <p>
            🏠 Beerpur Village & Mandal
            <br />
            Jagitial District, Telangana - 505454
          </p>

          <p>📞 +91 7095444017</p>
          <p>✉️ info@agros.com</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 AGROS. All Rights Reserved  | Designed By CHEERNENI MAHESH 🌱</p>
      </div>
    </footer>
  );
};

export default Footer;
