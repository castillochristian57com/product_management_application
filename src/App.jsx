import React, { useState, useMemo } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Products from "./data/product";
import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetails";
import AddProductForm from "./components/AddProduct";
import CartSummary from "./components/CartSummary";

export default function App() {
  const [products, setProducts] = useState(Products);

  function handleAddProduct(newProduct) {
    const nextId = Math.max(0, ...products.map(p => p.id)) + 1;
    setProducts(prev => [...prev, { ...newProduct, id: nextId }]);
  }

  function updateQuantity(productId, newQty) {
    setProducts(prev =>
      prev.map(p => (p.id === productId ? { ...p, quantity: newQty } : p))
    );
  }
  const totals = useMemo(() => {
    const subtotals = products.map(p => +(p.price * p.quantity).toFixed(2));
    const overall = subtotals.reduce((s, n) => s + n, 0);
    return { subtotals, overall: +overall.toFixed(2) };
  }, [products]);

  return (
    <div className="container">
      <header>
        <h1>Product Management App</h1>
        <nav>
          <Link to="/">Products</Link>| <Link to="/add">Add Product</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <ProductList
                  products={products}
                  onUpdateQuantity={updateQuantity}
                />
                <CartSummary products={products} overallTotal={totals.overall} />
              </>
            }
          />
          <Route
            path="/add"
            element={<AddProductForm onAddProduct={handleAddProduct} />}
          />
          <Route
            path="/product/:id"
            element={<ProductDetail products={products} onUpdateQuantity={updateQuantity} />}
          />
        </Routes>
      </main>
    </div>
  );
}
