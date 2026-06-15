import React from "react";
import "../Assets/Products.css";

const Products = () => {
  const products = [
    {
      id: 1,
      name: "Urea",
      icon: "🌾",
      image:
        "https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=1200&auto=format&fit=crop",
      description:
        "High nitrogen fertilizer that promotes healthy crop growth and improves productivity.",
    },
    {
      id: 2,
      name: "DAP",
      icon: "🌱",
      image:
        "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1200&auto=format&fit=crop",
      description:
        "Provides essential phosphorus and nitrogen nutrients for strong root development.",
    },
    {
      id: 3,
      name: "Urea",
      icon: "🌿",
      image:
        "https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=1200&auto=format&fit=crop",
      description:
        "Rich source of nitrogen that promotes healthy plant growth and improves crop yield.",
    },
    {
      id: 4,
      name: "Potash",
      icon: "🌾",
      image:
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop",
      description:
        "Enhances crop quality, improves disease resistance, and strengthens plant roots.",
    },
    {
      id: 5,
      name: "Organic Compost",
      icon: "♻️",
      image:
        "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?q=80&w=1200&auto=format&fit=crop",
      description:
        "Natural fertilizer that enriches soil fertility and supports sustainable farming.",
    },
    {
      id: 6,
      name: "Bio Fertilizer",
      icon: "🌱",
      image:
        "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=1200&auto=format&fit=crop",
      description:
        "Eco-friendly solution that boosts soil microorganisms and improves nutrient availability.",
    },
    {
      id: 7,
      name: "NPK Fertilizer",
      icon: "🧪",
      image:
        "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1200&auto=format&fit=crop",
      description:
        "Balanced blend of Nitrogen, Phosphorus, and Potassium for overall crop development.",
    },
    {
      id: 8,
      name: "Vermicompost",
      icon: "🪱",
      image:
        "https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=1200&auto=format&fit=crop",
      description:
        "Nutrient-rich organic manure produced by earthworms to improve soil structure and productivity.",
    },
    {
  id: 9,
  name: "Zinc Sulphate",
  icon: "⚡",
  image:
    "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?q=80&w=1200&auto=format&fit=crop",
  description:
    "Corrects zinc deficiency in crops, promotes healthy growth, and improves grain quality and yield.",
}
  ];

  return (
    <div className="products-page">
      {/* Hero Section */}

      <section className="products-hero">
        <div className="hero-content">
          <span className="hero-badge">🌱 Trusted Agricultural Solutions</span>

          <h1>Premium Fertilizer Products</h1>

          <p>
            Empowering farmers with quality fertilizers, better soil nutrition, and increased crop
            yields.
          </p>
        </div>
      </section>

      {/* Products */}

      <section className="products-section">
        <h2>🌾 Our Fertilizers</h2>

        <div className="products-grid">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>

              <div className="product-content">
                <h3>
                  {product.icon} {product.name}
                </h3>

                <p>{product.description}</p>

                <button>Learn More</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}

      <section className="benefits-section">
        <h2>🌿 Why Farmers Choose Us</h2>

        <div className="benefits-grid">
          <div className="benefit-card">
            <span>🚜</span>
            <h3>Higher Yield</h3>
            <p>Improve crop productivity and profits.</p>
          </div>

          <div className="benefit-card">
            <span>🌱</span>
            <h3>Healthy Growth</h3>
            <p>Balanced nutrition for strong crops.</p>
          </div>

          <div className="benefit-card">
            <span>🧪</span>
            <h3>Quality Fertilizers</h3>
            <p>Premium products with proven results.</p>
          </div>

          <div className="benefit-card">
            <span>🌾</span>
            <h3>Better Harvest</h3>
            <p>Maximize farm output every season.</p>
          </div>
        </div>
      </section>

      {/* Banner */}

      <section className="farmer-banner">
        <h2>🌱 Supporting Farmers For A Better Tomorrow</h2>

        <p>Quality Fertilizers • Better Crops • Prosperous Farming</p>
      </section>
    </div>
  );
};

export default Products;
