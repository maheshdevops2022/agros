import React, { useState } from "react";
import "../Assets/Contact.css";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    village: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}

      <section className="contact-hero">
        <div className="contact-hero-content">
          <span className="hero-badge">🌱 We're Here To Help Farmers</span>

          <h1>Contact Our Agriculture Experts</h1>

          <p>
            Get fertilizer recommendations, crop nutrition guidance, and farming support from our
            team.
          </p>
        </div>
      </section>

      {/* Contact Section */}

      <section className="contact-section">
        <div className="contact-info">
          <h2>📍 Get In Touch</h2>

          <div className="info-card">
            <h3>📞 Phone</h3>
            <p>+91 7095 444 017</p>
          </div>

          <div className="info-card">
            <h3>📧 Email</h3>
            <p>maheshcheerneni@fertilizers.com</p>
          </div>

          <div className="info-card">
            <h3>Contact Info</h3>

            <p>
              🏠 Beerpur Village & Mandal
              <br />
              Jagitial District, Telangana - 505454
            </p>

            <p>📞 +91 7095444017</p>
            <p>✉️ info@agros.com</p>
          </div>

          <div className="info-card">
            <h3>🕒 Working Hours</h3>
            <p>Mon - Sat : 9 AM - 7 PM</p>
          </div>
        </div>

        <div className="contact-form-card">
          <h2>🌾 Send Your Enquiry</h2>

          <form>
            <div className="form-group">
              <label>Farmer Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter Your Name"
              />
            </div>

            <div className="form-group">
              <label>Mobile Number</label>
              <input
                type="tel"
                name="mobile"
                value={form.mobile}
                onChange={handleChange}
                placeholder="Enter Mobile Number"
              />
            </div>

            <div className="form-group">
              <label>Village</label>
              <input
                type="text"
                name="village"
                value={form.village}
                onChange={handleChange}
                placeholder="Enter Village"
              />
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Enter Your Message"
                rows="5"
              />
            </div>

            <button type="submit" className="submit-btn">
              Send Enquiry 🌱
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;
