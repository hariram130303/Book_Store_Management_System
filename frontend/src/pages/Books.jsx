import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/axios";

export default function Books() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [sortPrice, setSortPrice] = useState("");
  const [page, setPage] = useState(1);

  const booksPerPage = 6; // pagination count

  useEffect(() => {
    api.get("/books").then((res) => setBooks(res.data));
  }, []);

  // ------ SEARCH, FILTER, SORT ------
  const filteredBooks = books
    .filter((b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase())
    )
    .filter((b) =>
      genre ? b.genre?.toLowerCase() === genre.toLowerCase() : true
    )
    .sort((a, b) => {
      if (sortPrice === "low-high") return a.price - b.price;
      if (sortPrice === "high-low") return b.price - a.price;
      return 0;
    });

  // ----- PAGINATION -----
  const totalPages = Math.ceil(filteredBooks.length / booksPerPage);
  const startIndex = (page - 1) * booksPerPage;
  const paginatedBooks = filteredBooks.slice(startIndex, startIndex + booksPerPage);

  // Add to Cart
  const addToCart = (book) => {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push({ ...book, quantity: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Book added to cart!");
  };

  return (
    <div className="page">
      <h2 className="center-title">Browse Books</h2>

      {/* ---------- FILTER BAR ---------- */}
      <div className="filter-bar">

        <input
          className="input filter-input"
          placeholder="Search books..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />

        <select
          className="input filter-input"
          onChange={(e) => {
            setGenre(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All Genres</option>
          <option>Fiction</option>
          <option>Non-fiction</option>
          <option>Mystery</option>
          <option>Science</option>
          <option>Romance</option>
          <option>Fantasy</option>
        </select>

        <select
          className="input filter-input"
          onChange={(e) => {
            setSortPrice(e.target.value);
            setPage(1);
          }}
        >
          <option value="">Sort by Price</option>
          <option value="low-high">Low → High</option>
          <option value="high-low">High → Low</option>
        </select>
      </div>

      {/* ---------- BOOK GRID ---------- */}
      <div className="books-grid">
        {paginatedBooks.map((b) => (
          <div className="book-card" key={b._id}>
            
            {b.imageUrl && (
              <img
                src={b.imageUrl}
                alt={b.title}
                className="book-image"
              />
            )}

            <h3 className="book-title">{b.title}</h3>

            <p><strong>Author:</strong> {b.author}</p>
            <p><strong>Genre:</strong> {b.genre || "N/A"}</p>

            <p className="book-price">₹{b.price}</p>

            <div className="book-buttons">
              <Link to={`/book/${b._id}`}>
                <button className="btn btn-primary">Details</button>
              </Link>

              <button
                className="btn btn-warning"
                onClick={() => addToCart(b)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ---------- PAGINATION ---------- */}
      <div className="pagination">
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            className={`page-btn ${page === i + 1 ? "active-page" : ""}`}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
