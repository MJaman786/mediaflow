import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Home, Film } from 'lucide-react';

interface NavbarProps {
  onMenuToggle: () => void;
  isSidebarOpen: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ onMenuToggle, isSidebarOpen }) => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="text-display-sm" style={{ fontWeight: 600, letterSpacing: '-0.5px' }}>
            Media<span style={{ color: 'var(--brand-pink)' }}>.</span>
          </span>
        </Link>

        {/* Desktop nav links */}
        <div className="navbar-links">
          <Link
            to="/"
            className={location.pathname === '/' ? 'active' : ''}
          >
            <Home size={18} /> Home
          </Link>
          <Link
            to="/reels"
            className={location.pathname === '/reels' ? 'active' : ''}
          >
            <Film size={18} /> Reels
          </Link>
        </div>

        {/* Hamburger (mobile) */}
        <button
          className="navbar-hamburger"
          onClick={onMenuToggle}
          aria-label="Toggle menu"
        >
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;