// src/components/Home.jsx

import React from 'react';
// import './Home.css'; // Import the new CSS file
import '../styles/home.css'

const Home = () => {
  return (
    <section className="home-hero">
      <h1 className="hero-title">The Decentralized Cross-chain Exchange</h1>
      <p className="hero-subtitle">
        One click Swap & Earn on Own
      </p>
      <button className="hero-cta-button">
        Get Started
      </button>
    </section>
  );
};

export default Home;