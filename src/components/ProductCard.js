import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/ProductCard.css';

function ProductCard({ product }) {
  const isLowStock = product.quantity < 5;

  return (
    <div className={`product-card ${isLowStock ? 'low-stock' : ''}`}>
      <img src={product.image} alt={product.name} className="product-image" />
      {isLowStock && <span className="low-stock-badge">Low Stock</span>}
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="category">{product.category}</p>
        <div className="rating">
          ⭐ {product.rating} ({product.quantity} in stock)
        </div>
        <p className="price">${product.price.toFixed(2)}</p>
        <div className="subtotal">
          Subtotal: ${(product.price * product.quantity).toFixed(2)}
        </div>
        <Link to={`/product/${product.id}`} className="btn-details">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
