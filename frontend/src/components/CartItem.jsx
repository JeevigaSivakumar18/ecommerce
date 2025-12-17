import "./CartItem.css";

const CartItem = ({ item, remove }) => {
  return (
    <div className="cart-box">
      <h3>{item.name}</h3>
      <p>₹{item.price}</p>

      <button className="btn" onClick={() => remove(item._id)}>
        Remove
      </button>
    </div>
  );
};

export default CartItem;
