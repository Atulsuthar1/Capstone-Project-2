import React from "react";
import ProductForm from "./components/productform";
import ProductList from "./components/productlist";

function App() {
  return (
    <div>
      <h1>Product Management</h1>
      <ProductForm />
      <ProductList />
    </div>
  );
}

export default App;