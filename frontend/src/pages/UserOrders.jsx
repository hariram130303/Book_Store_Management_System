import { useEffect, useState } from "react";
import { api } from "../api/axios";

export default function UserOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get("/orders/my").then((res) => setOrders(res.data));
  }, []);

  return (
    <div className="page">
      <h2>My Orders</h2>

      {orders.length === 0 && <p>No orders found.</p>}

      {orders.map((order) => (
        <div className="card" key={order._id} style={{ marginBottom: "20px" }}>
          <h3>Order ID: {order._id}</h3>

          <p><strong>Status:</strong> {order.status}</p>
          <p><strong>Payment:</strong> {order.paymentStatus}</p>
          <p><strong>Total Price:</strong> ₹{order.totalPrice}</p>

          <h4>Items</h4>
          {order.items.map((item, idx) => (
            <div key={idx} style={{ marginBottom: 8 }}>
              {item.book?.title} — Qty: {item.quantity} — ₹{item.price}
            </div>
          ))}

          <p style={{ marginTop: 10, fontSize: "14px", color: "gray" }}>
            Ordered on: {new Date(order.createdAt).toLocaleDateString()}
          </p>
        </div>
      ))}
    </div>
  );
}
