import { Routes, Route } from "react-router-dom";
import Header from "./header";
import React from "react";
import CustomerDetails from "./Pages/CustomerDetails";
import Home from "./LandingPages/Home";
import Products from "./LandingPages/Products";
import Contact from "./LandingPages/Contact";
import Farmers from "./LandingPages/Farmers";
import Footer from "./LandingPages/Footer";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/farmers" element={<Farmers />}/>
        <Route path="/login" element={<h1>Login Page</h1>} />
        <Route path="/customer" element={<CustomerDetails />} />
      </Routes>
      <Footer/>
    </>
  );
}

export default App;