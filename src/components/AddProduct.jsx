import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddProductForm({ onAddProduct }) {
  const [form, setForm] = useState({
    image: "",
    name: "",
    category: "",
    description: "",
    specification: "",
    rating: "",
    price: "",
    quantity: ""
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  function validate() {
    const e = {};
    const required = ["image","name","category","description","specification","rating","price","quantity"];
    required.forEach(f => {
      if (!String(form[f]).trim()) e[f] = "Required";
    });
    if (form.price && Number.isNaN(Number(form.price))) e.price = "Must be a number";
    if (form.quantity && !Number.isInteger(Number(form.quantity))) e.quantity = "Must be whole number";
    if (form.rating && (Number(form.rating) < 0 || Number(form.rating) > 5)) e.rating = "Rating 0–5";
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const eobj = validate();
    if (Object.keys(eobj).length) {
      setErrors(eobj);
      return;
    }
    // construct product object
    const newProduct = {
      image: form.image,
      name: form.name,
      category: form.category,
      description: form.description,
      specification: form.specification,
      rating: Number(form.rating),
      price: parseFloat(form.price),
      quantity: parseInt(form.quantity, 10)
    };
    onAddProduct(newProduct);
    navigate("/");
  }

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors(prev => ({ ...prev, [e.target.name]: undefined }));
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h2>Add New Product</h2>

      <label>Image URL</label>
      <input name="image" value={form.image} onChange={handleChange} />
      {errors.image && <small className="err">{errors.image}</small>}

      <label>Product Name</label>
      <input name="name" value={form.name} onChange={handleChange} />
      {errors.name && <small className="err">{errors.name}</small>}

      <label>Category</label>
      <input name="category" value={form.category} onChange={handleChange} />
      {errors.category && <small className="err">{errors.category}</small>}

      <label>Description</label>
      <textarea name="description" value={form.description} onChange={handleChange} />
      {errors.description && <small className="err">{errors.description}</small>}

      <label>Specification</label>
      <input name="specification" value={form.specification} onChange={handleChange} />
      {errors.specification && <small className="err">{errors.specification}</small>}

      <label>Rating (0–5)</label>
      <input name="rating" value={form.rating} onChange={handleChange} />
      {errors.rating && <small className="err">{errors.rating}</small>}

      <label>Price</label>
      <input name="price" value={form.price} onChange={handleChange} />
      {errors.price && <small className="err">{errors.price}</small>}

      <label>Quantity</label>
      <input name="quantity" value={form.quantity} onChange={handleChange} />
      {errors.quantity && <small className="err">{errors.quantity}</small>}

      <button type="submit">Add Product</button>
    </form>
  );
}
