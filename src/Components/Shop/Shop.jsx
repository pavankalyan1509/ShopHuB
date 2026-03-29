import React from "react";
import { Outlet, Link } from "react-router-dom";
import "./Shop.css";

const Shop = () => {
  return (
    <main className="shop-page">
      <section className="shop-hero">
        <h2>Shop by collection</h2>
        <p>
          Choose your next outfit from the latest men&apos;s, women&apos;s, and
          kids&apos; collections.
        </p>
      </section>

      <div className="shop-buttons">
        <Link to="men">
          <button>MEN</button>
        </Link>
        <Link to="women">
          <button>WOMEN</button>
        </Link>
        <Link to="kids">
          <button>KIDS</button>
        </Link>
      </div>

      <Outlet />
    </main>
  );
};

export default Shop;
