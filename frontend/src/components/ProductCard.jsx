import "./ProductCard.css";

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="prod-card">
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
