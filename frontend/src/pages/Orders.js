import { useEffect, useState } from "react";
import axios from "axios";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const token = localStorage.getItem("token");

    const res = await axios.get(
      "http://localhost:5000/api/orders",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    setOrders(res.data);
  };

  return (
    <div className="container">
      <h1 className="title">My Orders</h1>

      {orders.map((order) => (
        <div key={order._id} className="order-card">
          <h3>Order ID: {order._id}</h3>

          <p>Total Amount: ₹{order.totalAmount}</p>

          <p>
            Products Ordered: {order.products.length}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Orders;