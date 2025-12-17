import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/productService";
import { addToCart } from "../services/cartService";

const Products = () => {
  const [products, setProducts] = useState([]);

  const load = async () => {
    const res = await getProducts();
    setProducts(res.data);
  };

  const add = async (prod) => {
    await addToCart({
      prod_id: prod._id,
      name: prod.name,
      price: prod.price,
    });
    alert("Added to cart!");
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="container">
      <h1>All Products</h1>

      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p._id} product={p} addToCart={add} />
        ))}
      </div>
    </div>
  );
};

export default Products;
