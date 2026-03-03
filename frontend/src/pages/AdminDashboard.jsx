import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div className="page">
      <h2>Admin Dashboard</h2>

      <div className="admin-box">
        
        <Link to="/admin/add-book">
          <button className="btn btn-primary">➕ Add Book</button>
        </Link>

        <Link to="/admin/books">
          <button className="btn btn-warning">📚 Manage Books</button>
        </Link>

        <Link to="/admin/orders">
          <button className="btn btn-primary">🧾 Manage Orders</button>
        </Link>

        
        
      </div>
    </div>
  );
}
