import React from "react";
import { Link, useParams } from "react-router-dom";
import products from "../../Data/products";
import "./ProductDetail.css";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <main className="product-detail">
        <div className="product-detail-empty">
          <h2>Product not found</h2>
          <p>
            We could not find that item. Please return to the product catalog.
          </p>
          <Link to="/products" className="product-detail-actions">
            Back to catalog
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="product-detail">
      <div className="product-detail-card">
        <img
          className="product-detail-image"
          src={product.image}
          alt={product.title}
        />

        <div className="product-detail-heading">
          <h1>{product.title}</h1>
          <span className="product-detail-price">₹{product.price}</span>
        </div>

        <p className="product-detail-description">{product.description}</p>

        <div className="product-detail-meta">
          <span>Product ID: {product.id}</span>
          <span>Category: All collections</span>
        </div>

        <div className="product-detail-actions">
          <button type="button">Add to cart</button>
          <Link to="/products">Back to catalog</Link>
        </div>
      </div>
    </main>
  );
};

export default ProductDetail;
