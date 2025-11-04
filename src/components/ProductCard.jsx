import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product, onUpdateQuantity }) {
  const subtotal = +(product.price * product.quantity).toFixed(2);

  function addToCart() {
    onUpdateQuantity(product.id, product.quantity + 1);
  }
  function removeQty() {
    const newQty = Math.max(0, product.quantity - 1);
    onUpdateQuantity(product.id, newQty);
  }

  return (
    <div className={'card ${product.quantity < 5 ? "low-stock" : ""}'}>
      <img src={product.image} alt={product.name} className="thumb" />
      <h3>{product.name}</h3>
      <p className="cat">{product.category}</p>
      <p>Price: ₱{product.price.toFixed(2)}</p>
      <p>Quantity: {product.quantity}</p>
      <p>Subtotal: ₱{subtotal.toFixed(2)}</p>

      <div className="card-actions">
        <button onClick={addToCart}>+ Add</button>
        <button onClick={removeQty} disabled={product.quantity <= 0}>- Remove</button>
        <Link to={'/product/' + product.id} className="detail-link">View Details</Link>
      </div>

      {product.quantity < 5 && <div className="badge">Low Stock</div>}
    </div>
  );
}
