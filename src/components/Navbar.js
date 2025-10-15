import React from 'react';
import { Link, useLocation } from 'react-router-dom'; // Import useLocation for page check
import './Navbar.css';

function Navbar() {
  const location = useLocation();
  
  // Apply "fixed-navbar" class if the current path is the banner page
  const isBannerPage = location.pathname === '/'; // Assuming '/' is the banner page route

  return (
    <nav className={`navbar ${isBannerPage ? 'fixed-navbar' : ''}`}>
      <div className="logo">
        <h1>NUTRISAFE</h1>
      </div>
      <ul className="nav-links">
        <li><Link to="/">HOME</Link></li>
        <li><Link to="/about">ABOUT US</Link></li>
        <li><Link to="/recipes">RECIPES</Link></li>
        <li><Link to="/rewards">REWARDS</Link></li>
        <li><Link to="/contact">CONTACT</Link></li>
        <li><Link to="/adminlogin">ADMIN</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
