import { useState } from "react";
import { addProduct } from "../services/productService";

const AddProduct = () => {
  const [form, setForm] = useState({
    name: "",
    price: "",
    descrip: "",
    image: null
  });

  const submit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", form.name);
    data.append("price", form.price);
    data.append("descrip", form.descrip);
    data.append("image", form.image);

    await addProduct(data);
    alert("Product added!");

    setForm({ name: "", price: "", descrip: "", image: null });
  };

  return (
    <div className="container">
      <h2>Add Product</h2>

      <form onSubmit={submit} encType="multipart/form-data">

        <input
          placeholder="Name"
          value={form.name}
          onChange={(e)=>setForm({...form,name:e.target.value})}
        />

        <input
          placeholder="Price"
          type="number"
          value={form.price}
          onChange={(e)=>setForm({...form,price:e.target.value})}
        />

        <input
          placeholder="Description"
          value={form.descrip}
          onChange={(e)=>setForm({...form,descrip:e.target.value})}
        />

        {/* 👇 NEW FILE INPUT */}
        <input
          type="file"
          accept="image/*"
          onChange={(e)=>setForm({...form,image:e.target.files[0]})}
        />

        <button className="btn">Add Product</button>
      </form>
    </div>
  );
};

export default AddProduct;
