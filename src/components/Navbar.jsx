import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./navbar.css";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <h2 className="logo">🧶 Crochet Crafts</h2>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/products">Products</Link></li>
        {isAuthenticated && <li><Link to="/my-orders">📦 My Orders</Link></li>}
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/admin">🛠️ Admin</Link></li>
        {isAuthenticated ? (
          <>
            <li className="user-info">👤 {user.fullName}</li>
            <li><button onClick={handleLogout} className="logout-btn">Logout</button></li>
          </>
        ) : (
          <li><Link to="/login" className="login-link">Login</Link></li>
        )}
      </ul>
    </nav>
  );
}
