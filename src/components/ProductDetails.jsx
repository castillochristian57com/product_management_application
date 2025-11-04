import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

export default function ProductDetail({ products, onUpdateQuantity }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => String(p.id) === String(id));

  if (!product) {
    return (
      <div>
        <p>Product not found.</p>
        <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  const subtotal = +(product.price * product.quantity).toFixed(2);

  return (
    <div className="detail">
      <img src={product.image} alt={product.name} />
      <div className="detail-info">
        <h2>{product.name}</h2>
        <p><strong>Category:</strong> {product.category}</p>
        <p><strong>Price:</strong> ₱{product.price.toFixed(2)}</p>
        <p><strong>Quantity:</strong> {product.quantity}</p>
        <p><strong>Subtotal:</strong> ₱{subtotal.toFixed(2)}</p>
        <p><strong>Rating:</strong> {product.rating}</p>
        <p><strong>Specification:</strong> {product.specification}</p>
        <p><strong>Description:</strong>{product.description}</p>

        <Link to="/">Back to Products</Link>
      </div>
    </div>
  );
}
