import "./home.css";
import { useEffect, useState } from "react";
import { getProducts } from "../services/productService"; // your service to fetch products

const Home = () => {
  const [products, setProducts] = useState([]);
  const role = localStorage.getItem("role");

  useEffect(() => {
  const fetchProducts = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data);
    } catch (err) {
      console.error("Failed to load products", err);
    }
  };
  fetchProducts();
}, []);


  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1 className="banner-content" >Welcome to MyStore</h1>
          <p className="banner-content"> Discover amazing products at unbeatable prices!</p>
          <button className="shop-btn">Shop Now</button>
        </div>
        <div className="hero-image">
          <img src="https://www.shutterstock.com/image-vector/ecommerce-website-banner-template-presents-260nw-2252124451.jpg" alt="Ecommerce Banner" />
        </div>
      </section>

      {/* Featured Products */}
      <section className="products">
        <h2>Featured Products</h2>
        <div className="product-grid">
          {products.map((prod) => (
            <div key={prod._id} className="product-card">
              <h3>{prod.name}</h3>
              <p>₹ {prod.price}</p>
              <button>Add to Cart</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
