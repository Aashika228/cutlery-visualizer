import React from 'react';
import { NavLink } from 'react-router-dom';
import { ShoppingCart, User, Home, Search, Heart, Edit3, BookOpen } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar glass-panel">
      <div className="navbar-brand">
        <NavLink to="/">
          <span className="brand-icon">🍽️</span> 
          DecoTable
        </NavLink>
      </div>
      <div className="navbar-links">
        <NavLink to="/dashboard" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Home size={18} /> Dashboard
        </NavLink>
        <NavLink to="/explore" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Search size={18} /> Explore
        </NavLink>
        <NavLink to="/catalogue" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <BookOpen size={18} /> Catalogue
        </NavLink>
        <NavLink to="/customization" className={({isActive}) => isActive ? "nav-item active" : "nav-item"} style={{ color: 'var(--accent-color)', fontWeight: 'bold' }}>
          <Edit3 size={18} /> Customize
        </NavLink>
        <NavLink to="/liked" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Heart size={18} /> Liked
        </NavLink>
      </div>
      <div className="navbar-actions">
        <NavLink to="/cart" className={({isActive}) => isActive ? "nav-action active" : "nav-action"}>
          <ShoppingCart size={20} />
        </NavLink>
        <NavLink to="/account" className={({isActive}) => isActive ? "nav-action active" : "nav-action"}>
          <User size={20} />
        </NavLink>
        <NavLink to="/login" className="login-btn">
          Login / Sign Up
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
