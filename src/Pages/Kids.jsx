import React from "react";
import kids from "../Data/Kids";
import "./CategoryPage.css";

const Kids = () => {
  return (
    <main className="category-page">
      <section className="category-hero">
        <span className="eyebrow">Kids&apos; Collection</span>
        <h1>Playful looks for little ones</h1>
        <p>
          Shop bright, comfortable pieces made for active days, school, and fun.
        </p>
      </section>

      <div className="category-grid">
        {kids.map((item) => (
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

export default Kids;
