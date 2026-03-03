import { useEffect, useState } from "react";

export default function Cart() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(JSON.parse(localStorage.getItem("cart") || "[]"));
  }, []);

  return (
    <div className="page">
  <h2>Your Cart</h2>

  {items.map((item) => (
    <div key={item._id} className="cart-item">
      <span>{item.title}</span>
      <span>₹{item.price}</span>
    </div>
  ))}

  <div className="cart-total-box">
    Total: ₹{items.reduce((total, i) => total + i.price, 0)}
  </div>
</div>

  );
}
