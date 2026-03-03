import { Link } from "react-router-dom";
import styles from "../styles/BookCard.module.css";

export default function BookCard({ book }) {
  return (
    <div className={styles.card}>
      
      {/* Genre Badge */}
      {book.genre && (
        <span className={styles.badge}>{book.genre}</span>
      )}

      {/* Book Image */}
      {book.imageUrl && (
        <img
          src={book.imageUrl}
          alt={book.title}
          className={styles.image}
        />
      )}

      {/* Text Section */}
      <div className={styles.content}>
        <h3 className={styles.title}>{book.title}</h3>
        <p className={styles.author}>{book.author}</p>

        <p className={styles.price}>₹{book.price}</p>

        {/* Buttons */}
        <div className={styles.actions}>
          <Link to={`/book/${book._id}`} className={styles.viewBtn}>
            View
          </Link>

          <button className={styles.addBtn}>
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
