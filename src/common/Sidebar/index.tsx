import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Film, X } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <div className={`sidebar-panel ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <span className="text-title-md">Menu</span>
          <button onClick={onClose} className="sidebar-close">
            <X size={24} />
          </button>
        </div>
        <nav className="sidebar-links">
          <Link
            to="/"
            className={location.pathname === '/' ? 'active' : ''}
            onClick={onClose}
          >
            <Home size={20} /> Home
          </Link>
          <Link
            to="/reels"
            className={location.pathname === '/reels' ? 'active' : ''}
            onClick={onClose}
          >
            <Film size={20} /> Reels
          </Link>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;