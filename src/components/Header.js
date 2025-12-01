import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Header.css';

function Header({ cartCount }) {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>🌸 Flower Shop</h1>
        </div>
        <nav className="nav-menu">
          <Link to="/" className="nav-link">Products</Link>
          <Link to="/add-product" className="nav-link">Add Product</Link>
          <Link to="/cart" className="nav-link">
            Cart <span className="cart-badge">{cartCount}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
