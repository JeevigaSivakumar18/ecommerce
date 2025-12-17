import { useEffect, useState } from "react";
import { viewCart, deleteCart } from "../services/cartService";
import { checkoutOrder } from "../services/orderService";

import "./cart.css";

const Cart = () => {
  const [items, setItems] = useState([]);
  const [showBill, setShowBill] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const load = async () => {
    const res = await viewCart();
    setItems(res.data);
  };

  const remove = async (id) => {
    await deleteCart(id);
    load();
  };

  useEffect(() => {
    load();
  }, []);

  const totalPrice = items.reduce(
    (total, item) => total + item.prod_id?.price * item.quantity,
    0
  );

  const handlePayment = async () => {
  try {
    await checkoutOrder();   // 🔥 THIS CREATES ORDER IN DB

    setPaymentSuccess(true);
    setShowBill(false);
    setItems([]);

  } catch (err) {
    alert("Payment failed");
    console.error(err);
  }
};


  return (
    <div className="cart-page">
      <h1>Your Shopping Cart</h1>

      {items.length === 0 && !paymentSuccess ? (
        <p className="empty-cart">Your cart is empty 😢</p>
      ) : (
        <div className="cart-content">
          <div className="cart-items">
            {items.map((item) => (
              <div key={item._id} className="cart-item-card">
                
                  {/* alt={item.prod_id?.name} */}
                <div className="cart-item-details">
                  <h2>{item.prod_id?.name}</h2>
                  <p>{item.prod_id?.descrip}</p>
                  <p>Price: ₹ {item.prod_id?.price}</p>
                  <p>Quantity: {item.quantity}</p>
                  <button className="remove-btn" onClick={() => remove(item._id)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Box */}
          <div className="cart-summary-box">
            <h2>Order Summary</h2>
            <p>Total Items: {items.length}</p>
            <h3>Total: ₹ {totalPrice}</h3>
            <button className="buy-now-btn" onClick={() => setShowBill(true)}>
              Buy Now
            </button>
          </div>
        </div>
      )}

      {/* Bill Section */}
      {showBill && (
        <div className="bill-modal">
          <div className="bill-content">
            <h2>Bill Summary</h2>
            <ul>
              {items.map((item) => (
                <li key={item._id}>
                  {item.prod_id?.name} x {item.quantity} = ₹{" "}
                  {item.prod_id?.price * item.quantity}
                </li>
              ))}
            </ul>
            <h3>Total: ₹ {totalPrice}</h3>

            <h3>Payment Options</h3>
            <button onClick={handlePayment}>Pay with Card</button>
            <button onClick={handlePayment}>Pay with UPI</button>
            <button onClick={handlePayment}>Pay with Net Banking</button>

            <button className="close-btn" onClick={() => setShowBill(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {paymentSuccess && (
        <div className="payment-success">
          <h2>Payment Successful ✅</h2>
          <p>Thank you for your purchase!</p>
        </div>
      )}
    </div>
  );
};

export default Cart;
