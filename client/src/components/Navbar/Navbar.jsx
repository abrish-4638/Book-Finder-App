import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { BooksContext } from "../../context/BooksContext";
import { FavoritesContext } from "../../context/FavoritesContext"; 
import { AuthContext } from "../../context/AuthContext"; 

function NavBar() {
  const { books } = useContext(BooksContext);
  const { favorites } = useContext(FavoritesContext); 
  const { user, logout } = useContext(AuthContext); 
  const navigate = useNavigate();

  const handleLogout = () => {
    // Show a confirmation pop-up
    const confirmLogout = window.confirm("Are you sure you want to log out?");
    
    // Only proceed if the user clicks "OK"
    if (confirmLogout) {
      logout();           // Clears the user state and localStorage
      navigate("/login"); // Redirects to login page
    }
  };

  return (
    <nav style={styles.nav}>
      <h2 style={styles.title} onClick={() => navigate('/')}>📚Book Finder</h2>
      
      <ul style={styles.menu}>
        <li><Link to="/" style={styles.link}>Home</Link></li>
        <li><Link to="/add-book" style={styles.link}>Register Book</Link></li>
        <li>
          <Link to="/results" style={styles.link}>
            Search Results {books?.length > 0 && `(${books.length})`}
          </Link>
        </li>
        <li>
          <Link to="/favorites" style={styles.link}>
            Favorites ({favorites?.length || 0})
          </Link>
        </li>
      </ul>

      <div style={styles.authSection}>
        {!user ? (
          <Link to="/register" style={styles.registerBtn}>Register User/Login</Link>
        ) : (
          <div style={styles.userSection}>
            <span style={styles.welcome}>Welcome, <strong>{user.username}</strong></span>
            <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
          </div>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex", 
    justifyContent: "space-between", 
    alignItems: "center",
    padding: "0 30px", 
    height: "70px", 
    backgroundColor: "#11CCF4", 
    color: "#fff",
    position: "fixed", 
    zIndex: 1000,
    top: "10px",      
    left: "10px",     
    right: "10px",    
    borderRadius: "5px" 
  },
  title: { margin: 0, cursor: "pointer" },
  menu: { display: "flex", gap: "20px", listStyle: "none" },
  link: { color: "#fff", textDecoration: "none", fontWeight: "bold", fontSize: "0.9rem" },
  authSection: { display: "flex", alignItems: "center" },
  registerBtn: { backgroundColor: "#fff", color: "#11CCF4", textDecoration: "none", padding: "8px 18px", borderRadius: "20px", fontWeight: "bold" },
  userSection: { display: "flex", alignItems: "center", gap: "10px" },
  logoutBtn: { backgroundColor: "transparent", color: "white", border: "1px solid white", padding: "4px 10px", borderRadius: "4px", cursor: "pointer" },
  welcome: { fontWeight: "bold", fontSize: "0.9rem" }
};

export default NavBar;