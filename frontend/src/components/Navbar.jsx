import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const role = localStorage.getItem("role");
  return (
    <nav className="nav">
      <h2 className="logo">MyStore</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        {role === "admin" && (
  <Link to="/add-product">Add Product</Link>
)}
        {role === "user" && (
  <Link to="/cart">Cart</Link>
)}

{role === "admin" && (
  <Link to="/admin/orders">Orders</Link>
)}

      </div>
    </nav>
  );
};

export default Navbar;
