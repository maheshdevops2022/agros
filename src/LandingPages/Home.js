import React from "react";
import "../Assets/Home.css";

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>🌱 Smart Fertilizer Management</h1>
          <p>
            Manage farmers, fertilizer inventory, sales, and crop nutrition efficiently from one
            platform.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">Explore Products</button>
            <button className="secondary-btn">View Farmers</button>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854"
            alt="Agriculture"
          />
        </div>
      </section>

      {/* Stats */}
      <section className="stats">
        <div className="stat-card">
          <h2>500+</h2>
          <p>Farmers</p>
        </div>

        <div className="stat-card">
          <h2>150+</h2>
          <p>Fertilizer Products</p>
        </div>

        <div className="stat-card">
          <h2>50+</h2>
          <p>Villages Served</p>
        </div>

        <div className="stat-card">
          <h2>98%</h2>
          <p>Customer Satisfaction</p>
        </div>
      </section>

      {/* Services */}
      <section className="services">
        <h2>Our Services</h2>

        <div className="service-grid">
          <div className="service-card">
            <h3>🌾 Fertilizers</h3>
            <p>High-quality fertilizers for healthy crop growth and increased yield.</p>
          </div>

          <div className="service-card">
            <h3>🧪 Crop Nutrition</h3>
            <p>Expert recommendations for balanced nutrients and soil health.</p>
          </div>

          <div className="service-card">
            <h3>🚜 Farmer Management</h3>
            <p>Easily maintain farmer records, purchases, and field details.</p>
          </div>

          <div className="service-card">
            <h3>📦 Inventory Tracking</h3>
            <p>Track fertilizer stock levels and manage sales effectively.</p>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="hero">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="hero-badge">🌱 Trusted by Farmers</span>

          <h1>
            Empowering Farmers <br />
            With Smart Fertilizer Solutions
          </h1>

          <p>
            Improve crop yield, soil fertility, and farm productivity with high-quality fertilizers
            and expert agricultural guidance.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">Explore Products</button>
            <button className="secondary-btn">View Farmers</button>
          </div>

          <div className="hero-stats">
            <div>
              <h3>1500+</h3>
              <span>Farmers</span>
            </div>

            <div>
              <h3>100+</h3>
              <span>Products</span>
            </div>

            <div>
              <h3>75+</h3>
              <span>Villages</span>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="floating-card card-1">🌾 Premium Fertilizers</div>

          <div className="floating-card card-2">🌱 Organic Solutions</div>

          <div className="floating-card card-3">🚜 Smart Farming</div>
        </div>
      </section>
    </div>
  );
};

export default Home;
