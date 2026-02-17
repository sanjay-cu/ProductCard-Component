import React from "react";

const ProductCard = ({ name, price, description, inStock }) => {
  return (
    <div className="product-card">
      <h2 className="product-title">{name}</h2>
      <p className="product-description">{description}</p>
      <h3 className="product-price">₹ {price}</h3>

      <p className={`stock ${inStock ? "available" : "unavailable"}`}>
        {inStock ? "In Stock" : "Out of Stock"}
      </p>
    </div>
  );
};

export default ProductCard;
