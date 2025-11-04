import React, { useState } from "react";
import ProductCard from "./ProductCard";

export default function ProductList({ products, onUpdateQuantity }) {
  const [categoryFilter, setCategoryFilter] = useState("All");
  const categories = ["All", ...Array.from(new Set(products.map(p => p.category)))];

  const filtered = products.filter(p => categoryFilter === "All" || p.category === categoryFilter);

  return (
    <section>
      <div className="filter-row">
        <label>Filter by category: </label>
        <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
          {categories.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="product-grid">
        {filtered.map(product => (
          <ProductCard key={product.id} product={product} onUpdateQuantity={onUpdateQuantity} />
        ))}
      </div>
    </section>
  );
}