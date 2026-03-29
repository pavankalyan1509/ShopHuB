import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const categories = [
  {
    title: "Men",
    description: "Smart looks for every day and every occasion.",
    to: "/shop/men",
  },
  {
    title: "Women",
    description: "Modern silhouettes and easy styling for her.",
    to: "/shop/women",
  },
  {
    title: "Kids",
    description: "Playful, comfortable outfits built for fun.",
    to: "/shop/kids",
  },
];

const Home = () => {
  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="hero-copy">
          <span className="hero-eyebrow">New season essentials</span>
          <h1>Style that feels effortless.</h1>
          <p className="hero-text">
            Discover curated fashion for men, women, and kids with easy
            navigation and fast checkout. Your next outfit starts here.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/shop">
              Shop Now
            </Link>
            <Link className="btn btn-outline" to="/products">
              Explore Products
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card">
            <p>Featured drop</p>
            <h2>Seasonal must-haves</h2>
            <span>Styled for every closet</span>
          </div>
        </div>
      </section>

      <section className="home-highlights">
        <article>
          <h2>Fast browsing</h2>
          <p>
            Jump straight into your favorite category and find the perfect fit.
          </p>
        </article>
        <article>
          <h2>Quality pieces</h2>
          <p>
            Premium fabrics and modern designs made to wear again and again.
          </p>
        </article>
        <article>
          <h2>Family-friendly</h2>
          <p>
            Everything from casual essentials to statement pieces for every age.
          </p>
        </article>
      </section>

      <section className="home-categories">
        <h2>Shop by category</h2>
        <div className="category-grid">
          {categories.map((category) => (
            <Link
              key={category.title}
              to={category.to}
              className="category-card"
            >
              <h3>{category.title}</h3>
              <p>{category.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Home;
