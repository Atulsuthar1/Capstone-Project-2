import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addProduct } from "../features/products/productSlice";

const ProductForm = () => {
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    ProductName: "",
    Price: "",
    Offerprice: "",
    Qty: "",
    Descriptions: "",
    added_date: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.ProductName || !form.Price) {
      alert("Required fields missing");
      return;
    }

    dispatch(addProduct(form));

    setForm({
      ProductName: "",
      Price: "",
      Offerprice: "",
      Qty: "",
      Descriptions: "",
      added_date: "",
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="ProductName" placeholder="Name" value={form.ProductName} onChange={handleChange} />
      <input name="Price" type="number" placeholder="Price" value={form.Price} onChange={handleChange} />
      <input name="Offerprice" type="number" placeholder="Offer Price" value={form.Offerprice} onChange={handleChange} />
      <input name="Qty" type="number" placeholder="Qty" value={form.Qty} onChange={handleChange} />
      <input name="added_date" type="date" value={form.added_date} onChange={handleChange} />
      <textarea name="Descriptions" placeholder="Description" value={form.Descriptions} onChange={handleChange} />
      
      <button type="submit">Add Product</button>
    </form>
  );
};

export default ProductForm;