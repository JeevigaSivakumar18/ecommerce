import { useEffect, useState } from "react";
import axios from "axios";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);


  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/order/allorders",
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setOrders(res.data);
    };

    fetchOrders();
  }, []);

  const updateStatus = async (orderId, status) => {
  const token = localStorage.getItem("token");

  await axios.patch(
    `http://localhost:5000/order/status/${orderId}`,
    { status },
    {
      headers: { Authorization: `Bearer ${token}` }
    }
  );
};


  return (
    <div>
      <h2>All Orders</h2>

      {orders.map(order => (
        <div key={order._id} style={{ border: "1px solid #ccc", margin: "10px" }}>
          <p><b>User:</b> {order.userId?.email}</p>
          <p><b>Total:</b> ₹{order.totalAmount}</p>
          <p>
  <b>Status:</b>{" "}
  <select
    value={order.status}
    disabled={order.status === "Delivered"}
    onChange={async (e) => {
      const newStatus = e.target.value;
      await updateStatus(order._id, newStatus);

      // update UI instantly
      setOrders(prev =>
        prev.map(o =>
          o._id === order._id ? { ...o, status: newStatus } : o
        )
      );
    }}
  >
    <option value="Pending">Pending</option>
    <option value="Shipped">Shipped</option>
    <option value="Delivered">Delivered</option>
  </select>
</p>


          {order.items.map(item => (
            <p key={item._id}>
              {item.productId?.name} × {item.quantity}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
};

export default AdminOrders;
