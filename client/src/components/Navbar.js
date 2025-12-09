import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../cssfiles/Navbar.css';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="navbar-wrapper">
      <nav className="navbar">
        <div className="navbar-content">
          <Link to="/" className="navbar-logo">ROSORA</Link>
          
          <button 
            className={`navbar-hamburger ${isOpen ? 'active' : ''}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          
          <ul className={`navbar-menu ${isOpen ? 'active' : ''}`}>
            <li><Link to="/" onClick={() => setIsOpen(false)}>Home</Link></li>
            <li><Link to="/shop" onClick={() => setIsOpen(false)}>Shop</Link></li>
            <li><Link to="/about" onClick={() => setIsOpen(false)}>About Us</Link></li>
            <li><Link to="/contact" onClick={() => setIsOpen(false)}>Contact Us</Link></li>
            
            <li><Link to="/cart" onClick={() => setIsOpen(false)}>Cart</Link></li>
          </ul>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;