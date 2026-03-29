import React from "react";
import women from "../Data/Women";
import "./CategoryPage.css";

const Women = () => {
  return (
    <main className="category-page">
      <section className="category-hero">
        <span className="eyebrow">Women&apos;s Collection</span>
        <h1>Curated styles for her</h1>
        <p>
          Browse soft silhouettes, elegant layers, and everyday wardrobe staples
          with beautiful details.
        </p>
      </section>

      <div className="category-grid">
        {women.map((item) => (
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

export default Women;
