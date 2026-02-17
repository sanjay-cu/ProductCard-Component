import React from "react";
import ProductCard from "./ProductCard";
import "./ProductCard.css";

function App() {
  const products = [
    { id: 1, name: "Wireless Headphones", price: 2999, description: "Noise cancelling headphones", inStock: true },
    { id: 2, name: "Smart Watch", price: 4999, description: "Fitness tracking smartwatch", inStock: false },
    { id: 3, name: "Bluetooth Speaker", price: 1999, description: "Portable speaker with deep bass", inStock: true },
    { id: 4, name: "Laptop Stand", price: 999, description: "Ergonomic adjustable stand", inStock: true },
    { id: 5, name: "Gaming Mouse", price: 1499, description: "High precision RGB mouse", inStock: false },
    { id: 6, name: "Keyboard", price: 1299, description: "Mechanical backlit keyboard", inStock: true },
    { id: 7, name: "Power Bank", price: 899, description: "10000mAh fast charging", inStock: true },
    { id: 8, name: "USB Hub", price: 699, description: "Multiport USB 3.0 hub", inStock: false }
  ];

  return (
    <div className="app">
      <h1 className="main-heading">Product Store</h1>

      <div className="card-container">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            description={product.description}
            inStock={product.inStock}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
