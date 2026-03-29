import React from "react";
import { Link } from "react-router-dom";
import products from "../../Data/products";
import "./Products.css";

const Products = () => {
  return (
    <main className="products-page">
      <section className="products-hero">
        <h1>Products catalog</h1>
        <p>
          Explore every item in our store. Each card includes pricing,
          description, and a quick path to details.
        </p>
      </section>

      <div className="product-grid">
        {products.map((product) => (
          <article className="product-card" key={product.id}>
            <img
              className="product-card-image"
              src={product.image}
              alt={product.title}
            />
            <h3>{product.title}</h3>
            <span className="product-price">₹{product.price}</span>
            <p className="product-description">{product.description}</p>
            <Link to={`/products/${product.id}`}>View details</Link>
          </article>
        ))}
      </div>
    </main>
  );
};

export default Products;
