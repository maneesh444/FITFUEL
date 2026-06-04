import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero-section glass-panel animate-fade-in">
        <div className="hero-content">
          <h1 className="hero-title">
            FUEL YOUR <span className="gradient-text">AMBITION</span>
          </h1>
          <p className="hero-subtitle">
            Premium supplements and personalized diet plans to hit your fitness goals faster.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="btn btn-primary">Shop Supplements</Link>
            <Link to="/diet-planner" className="btn btn-secondary">Get Your Diet Plan</Link>
          </div>
        </div>
      </section>

      <section className="features-section grid">
        <div className="feature-card glass-panel">
          <h3>Elite Nutrition</h3>
          <p>Lab-tested, high-quality supplements designed for peak performance and recovery.</p>
        </div>
        <div className="feature-card glass-panel">
          <h3 className="gradient-text">Custom Meal Plans</h3>
          <p>Stop guessing. Get a full weekly meal plan tailored to your exact macros and goals.</p>
        </div>
        <div className="feature-card glass-panel">
          <h3>Expert Guidance</h3>
          <p>Supplement recommendations that perfectly align with your custom diet and training phase.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
