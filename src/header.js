import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Assets/header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      {/* Logo */}
      <div className="logo-section">
        <h2>🌾 AGROS</h2>
      </div>

      {/* Navigation */}
      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li>
          <Link
            to="/"
            onClick={() => {
              setMenuOpen(false);
              window.scrollTo(0, 0);
            }}
          >
            Home
          </Link>
        </li>

        <li>
          <Link
            to="/products"
            onClick={() => {
              setMenuOpen(false);
              window.scrollTo(0, 0);
            }}
          >
            Products
          </Link>
        </li>

        <li>
          <Link
            to="/farmers"
            onClick={() => {
              setMenuOpen(false);
              window.scrollTo(0, 0);
            }}
          >
            Farmers
          </Link>
        </li>

        <li>
          <Link
            to="/contact"
            onClick={() => {
              setMenuOpen(false);
              window.scrollTo(0, 0);
            }}
          >
            Contact
          </Link>
        </li>

        <li>
          <Link to="/login" className="login-btn" onClick={() => setMenuOpen(false)}>
            Login
          </Link>
        </li>
      </ul>

      {/* Mobile Menu Button */}
      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? "✕" : "☰"}
      </div>
    </header>
  );
};

export default Header;
