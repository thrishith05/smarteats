import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useAuthStore from '../store/authStore';

function NavBar() {
  const { user, logout } = useAuthStore();
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        SmartEats
      </Link>
      <div className="nav-links">
        <Link to="/restaurants">Browse</Link>
        <Link to="/cart">Cart</Link>
        {user?.role === 'delivery_agent' && <Link to="/delivery">Deliveries</Link>}
        {!user && <Link to="/login">Login</Link>}
        {!user && <Link to="/register">Signup</Link>}
        {user && (
          <button type="button" onClick={logout} className="link-btn">
            Logout
          </button>
        )}
        <button type="button" className="theme-toggle" onClick={toggleTheme}>
          <span>{theme === 'dark' ? '🌙' : '☀️'}</span>
          <small>{theme === 'dark' ? 'Dark' : 'Light'}</small>
        </button>
      </div>
    </nav>
  );
}

export default NavBar;

