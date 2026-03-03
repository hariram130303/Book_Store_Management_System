import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "../api/axios";
import BookCard from "../components/BookCard";
import styles from "../styles/pages.module.css";

export default function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    api.get("/books").then((res) => {
      setFeatured(res.data.slice(0, 4));
    });
  }, []);

  return (
    <div className="page">

      {/* Banner */}
      <div
        style={{
          background: "#4A148C",
          color: "white",
          padding: "40px",
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        <h1>Welcome to BookStore 📚</h1>
        <p>Your one-stop destination for books of all genres.</p>

        <Link
          to="/books"
          style={{
            padding: "10px 20px",
            background: "white",
            color: "#4A148C",
            fontWeight: "bold",
            borderRadius: "6px",
            textDecoration: "none",
            marginTop: "10px",
            display: "inline-block",
          }}
        >
          Browse Books
        </Link>
      </div>

      <div className={styles.wrapper}>
      {/* Featured Books */}
      <h2>Featured Books</h2>

      <div className="books-grid">
        {featured.map((book) => (
          <BookCard key={book._id} book={book} />
        ))}
      </div>
      </div>
          
    </div>
  );
}
