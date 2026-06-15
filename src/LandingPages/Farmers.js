import React from "react";
import "../Assets/Farmers.css";

const Farmers = () => {
  const farmers = [
    {
      id: 1,
      name: "Cheerneni Hanmanthu",
      village: "Beerpur",
      crop: "Chilli",
      image:
        "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      name: "Saindla Srinivas",
      village: "Beerpur",
      crop: "Sun Flower",
      image:
        "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      name: "Thati Nagaraju",
      village: "Kamnoor",
      crop: "Tamata",
      image: "https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?w=800&auto=format&fit=crop",
    },
  ];

  return (
    <div className="farmers-page">
      <section className="farmers-hero">
        <div className="farmers-overlay">
          <h1>👨‍🌾 Our Farmers</h1>
          <p>
            Together we grow stronger crops, healthier soil, and a brighter future for agriculture.
          </p>
        </div>
      </section>

      <section className="farmers-about">
        <h2>🌱 Supporting Farmers Every Season</h2>

        <p>
          We provide high-quality fertilizers, crop nutrition guidance and farming support to help
          farmers achieve better yields and sustainable growth.
        </p>
      </section>

      <section className="farmers-grid-section">
        <h2>🚜 Featured Farmers</h2>

        <div className="farmers-grid">
          {farmers.map((farmer) => (
            <div className="farmer-card" key={farmer.id}>
              <img src={farmer.image} alt={farmer.name} />

              <div className="farmer-content">
                <h3>{farmer.name}</h3>
                <p>📍 {farmer.village}</p>
                <p>🌾 {farmer.crop} Farmer</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="farmer-stats">
        <div className="stat-card">
          <h2>5000+</h2>
          <p>Farmers Connected</p>
        </div>

        <div className="stat-card">
          <h2>75+</h2>
          <p>Villages Covered</p>
        </div>

        <div className="stat-card">
          <h2>10+</h2>
          <p>Years Supporting Agriculture</p>
        </div>

        <div className="stat-card">
          <h2>100%</h2>
          <p>Farmer Satisfaction</p>
        </div>
      </section>

      <section className="farmer-banner">
        <h2>🌾 Farmers Are The Heart Of Agriculture</h2>

        <p>Quality Fertilizers • Better Yield • Happy Farmers</p>
      </section>
    </div>
  );
};

export default Farmers;
