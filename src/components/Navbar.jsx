import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes, FaChurch } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { path: '/', name: 'Home' },
    { path: '/equip-thursday', name: 'Equip Thursday' },
    { path: '/events', name: 'Events' },
    { path: '/media', name: 'Photos & Videos' },
    { path: '/giving', name: 'Giving' },
    { path: '/venue', name: 'Venue' },
    { path: '/admin', name: 'Admin' },
  ];

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link to="/" className="logo">
          <FaChurch className="logo-icon" />
          <div className="logo-text">
            <span className="logo-main">Every Nation</span>
            <span className="logo-sub">Nairobi</span>
          </div>
        </Link>

        <div className={`nav-links ${isOpen ? 'active' : ''}`}>
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className="nav-link"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <button className="menu-toggle" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;