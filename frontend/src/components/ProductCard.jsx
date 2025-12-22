import "./ProductCard.css";

const ProductCard = ({ product, addToCart }) => {
  const imageUrl = product.image
    ? `http://localhost:5000/uploads/${product.image}`
    : "/placeholder.png"; // optional fallback

  return (
    <div className="prod-card">
      
      {/* 👇 PRODUCT IMAGE */}
      <img
        src={imageUrl}
        alt={product.name}
        className="prod-img"
      />
  
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <p className="desc">{product.descrip}</p>

      <button className="btn" onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
