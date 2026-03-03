import { useEffect, useState } from "react";
import { api } from "../api/axios";
import { useParams } from "react-router-dom";

export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    api.get(`/books/${id}`).then((res) => setBook(res.data));
  }, [id]);

  const addToCart = () => {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push({ ...book, quantity: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Book added to cart");
  };

  if (!book) return <p>Loading...</p>;

  return (
    <div className="page">
      <div className="book-details-card">

        {/* IMAGE IF AVAILABLE */}
        {book.imageUrl && (
          <img
            src={book.imageUrl}
            alt={book.title}
            style={{
              width: "100%",
              maxHeight: "300px",
              objectFit: "cover",
              borderRadius: "12px",
              marginBottom: "15px",
            }}
          />
        )}

        <h2 style={{ marginBottom: "10px" }}>{book.title}</h2>

        <p style={{ marginBottom: "8px" }}>
          <strong>Author:</strong> {book.author}
        </p>

        {book.genre && (
          <p style={{ marginBottom: "8px" }}>
            <strong>Genre:</strong> {book.genre}
          </p>
        )}

        {book.isbn && (
          <p style={{ marginBottom: "8px" }}>
            <strong>ISBN:</strong> {book.isbn}
          </p>
        )}

        {book.stock !== undefined && (
          <p style={{ marginBottom: "8px" }}>
            <strong>Stock:</strong>{" "}
            {book.stock > 0 ? `${book.stock} available` : "Out of Stock"}
          </p>
        )}

        {book.description && (
          <p style={{ margin: "12px 0" }}>
            <strong>Description:</strong> {book.description}
          </p>
        )}

        <p
          className="book-details-price"
          style={{
            color: "green",
            fontSize: "20px",
            fontWeight: "bold",
            margin: "12px 0",
          }}
        >
          ₹{book.price}
        </p>

        <button
          className="btn btn-primary"
          onClick={addToCart}
          style={{ marginTop: "10px" }}
        >
          Add to Cart
        </button>
        
      </div>
    </div>
  );
}
