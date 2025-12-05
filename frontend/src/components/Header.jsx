import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <span className="logo-icon">🏨</span>
            <span className="logo-text">LuxStay</span>
          </Link>
          <nav className="nav">
            <Link to="/" className="nav-link">Hotels</Link>
            <a href="#" className="nav-link">About</a>
            <a href="#" className="nav-link">Contact</a>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
