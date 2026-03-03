import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { FaShoppingCart, FaSignInAlt, FaUserPlus } from "react-icons/fa";
import styles from "../styles/Navbar.module.css";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className={styles.navbarContainer}>
      <div className={styles.navbarLeft}>
        <Link to="/" className={styles.navbarLogo}>
          BookStore
        </Link>

        <Link to="/" className={styles.navbarLink}>Home</Link>
        <Link to="/books" className={styles.navbarLink}>Books</Link>
      </div>

      <div className={styles.navbarRight}>
        <Link to="/cart" >
          <FaShoppingCart size={20} />
        </Link>

        {!user ? (
          <>
            <Link to="/login" className={styles.navbarBtnOutline}>
              <FaSignInAlt size={20} className={styles.btn} /> Sign In
            </Link>

            <Link to="/register" className={styles.navbarBtnFilled}>
              <FaUserPlus size={20} className={styles.btn} /> Register
            </Link>
          </>
        ) : (
          <button onClick={logout} className={styles.navbarBtnOutline}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
