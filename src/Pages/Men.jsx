import React from "react";
import mens from "../Data/Men";
import "./CategoryPage.css";

const Men = () => {
  return (
    <main className="category-page">
      <section className="category-hero">
        <span className="eyebrow">Men&apos;s Collection</span>
        <h1>Essentials for every season</h1>
        <p>
          Discover stylish men&apos;s essentials designed for comfort, confidence,
          and everyday wear.
        </p>
      </section>

      <div className="category-grid">
        {mens.map((item) => (
          <article className="category-card" key={item.id}>
            <div className="category-card-header">
              <h2>{item.title}</h2>
              <span>₹{item.price}</span>
            </div>
            <p>Color: {item.color}</p>
            <div className="category-card-footer">
              <button className="btn btn-primary" type="button">
                Add to bag
              </button>
              <span>#{item.id}</span>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
};

export default Men;
