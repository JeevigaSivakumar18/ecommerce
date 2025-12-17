import { useState } from "react";
import { addProduct } from "../services/productService";

const AddProduct = () => {
  const [form, setForm] = useState({
    name: "",
    price: "",
    descrip: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    await addProduct(form);
    alert("Product added!");
    setForm({ name: "", price: "", descrip: "" });
  };

  return (
    <div className="container">
      <h2>Add Product</h2>

      <form onSubmit={submit}>
        <input placeholder="Name" value={form.name}
          onChange={(e)=>setForm({...form,name:e.target.value})} />

        <input placeholder="Price" type="number" value={form.price}
          onChange={(e)=>setForm({...form,price:e.target.value})} />

        <input placeholder="Description" value={form.descrip}
          onChange={(e)=>setForm({...form,descrip:e.target.value})} />

        <button className="btn">Add Product</button>
      </form>
    </div>
  );
};

export default AddProduct;
