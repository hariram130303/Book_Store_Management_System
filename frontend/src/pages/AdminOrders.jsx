import { useEffect, useState } from "react";
import { api } from "../api/axios";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  const loadOrders = () => {
    api.get("/orders").then((res) => setOrders(res.data));
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const updateOrder = async (id, status, paymentStatus) => {
    try {
      await api.put(`/orders/${id}/status`, { status, paymentStatus });
      loadOrders();
    } catch {
      alert("Error updating order");
    }
  };

  return (
    <div className="page">
      <h2>Admin — Manage Orders</h2>

      {orders.map((order) => (
        <div className="card" key={order._id} style={{ marginBottom: "20px" }}>
          <h3>Order ID: {order._id}</h3>

          <p>
            <strong>User:</strong> {order.user.name} ({order.user.email})
          </p>

          <p><strong>Status:</strong> {order.status}</p>
          <p><strong>Payment:</strong> {order.paymentStatus}</p>
          <p><strong>Total Price:</strong> ₹{order.totalPrice}</p>

          <h4>Items</h4>
          {order.items.map((item, idx) => (
            <div key={idx}>
              {item.book?.title} — Qty: {item.quantity} — ₹{item.price}
            </div>
          ))}

          {/* Change Status */}
          <div style={{ marginTop: 15 }}>
            <strong>Update Order Status: </strong>
            <select
              onChange={(e) =>
                updateOrder(order._id, e.target.value, order.paymentStatus)
              }
              defaultValue={order.status}
              className="input"
              style={{ width: "200px", display: "inline-block" }}
            >
              <option>Pending</option>
              <option>Shipped</option>
              <option>Delivered</option>
              <option>Cancelled</option>
            </select>
          </div>

          {/* Change Payment Status */}
          <div style={{ marginTop: 15 }}>
            <strong>Update Payment Status: </strong>
            <select
              onChange={(e) =>
                updateOrder(order._id, order.status, e.target.value)
              }
              defaultValue={order.paymentStatus}
              className="input"
              style={{ width: "200px", display: "inline-block" }}
            >
              <option>Pending</option>
              <option>Paid</option>
              <option>Failed</option>
            </select>
          </div>
        </div>
      ))}
    </div>
  );
}
