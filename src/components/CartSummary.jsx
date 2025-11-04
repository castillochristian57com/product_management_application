import React from "react";

export default function CartSummary({ products, overallTotal }) {
  return (
    <aside className="cart-summary">
      <h3>Cart Summary</h3>
      <ul>
        {products.map(p => (
          <li key={p.id}>
            {p.name} — {p.quantity} × ₱{p.price.toFixed(2)} = ₱{(p.price * p.quantity).toFixed(2)}
          </li>
        ))}
      </ul>
      <div className="total">Overall Total: ₱{overallTotal.toFixed(2)}</div>
    </aside>
  );
}
