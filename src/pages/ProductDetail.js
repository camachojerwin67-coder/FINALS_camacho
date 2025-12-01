import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../styles/ProductDetail.css';

function ProductDetail({ products, onAddToCart, onUpdateQuantity }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === parseInt(id));
  const [cartQuantity, setCartQuantity] = useState(1);

  if (!product) {
    return <div className="not-found">Product not found</div>;
  }

  const isLowStock = product.quantity < 5;

  const handleAddToCart = () => {
    if (cartQuantity > 0 && cartQuantity <= product.quantity) {
      onAddToCart(product, cartQuantity);
      alert(`${cartQuantity} ${product.name}(s) added to cart!`);
      setCartQuantity(1);
    } else {
      alert('Invalid quantity!');
    }
  };

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value, 10);
    if (value > 0 && value <= product.quantity) {
      setCartQuantity(value);
    }
  };

  const handleDecreaseStock = () => {
    if (product.quantity > 0) {
      onUpdateQuantity(product.id, product.quantity - 1);
    }
  };

  const handleIncreaseStock = () => {
    onUpdateQuantity(product.id, product.quantity + 1);
  };

  return (
    <div className="product-detail-container">
      <button className="btn-back" onClick={() => navigate('/')}>
        ← Back to Products
      </button>

      <div className="detail-content">
        <div className="detail-image-section">
          <img src={product.image} alt={product.name} className="detail-image" />
          {isLowStock && <span className="low-stock-badge-large">Low Stock</span>}
        </div>

        <div className="detail-info-section">
          <h1>{product.name}</h1>
          <p className="category-badge">{product.category}</p>

          <div className="rating-section">
            <span className="rating">⭐ {product.rating}/5</span>
          </div>

          <p className="description">{product.description}</p>

          <div className="specs-section">
            <h3>Product Specifications</h3>
            <p>{product.specs}</p>
          </div>

          <div className="price-section">
            <p className="price-label">Price:</p>
            <p className="price">${product.price.toFixed(2)}</p>
          </div>

          <div className="stock-section">
            <p className="stock-label">Stock Status:</p>
            <div className="stock-info">
              <span className={`stock-count ${isLowStock ? 'low' : 'high'}`}>
                {product.quantity} units available
              </span>
              {isLowStock && <span className="warning-text">⚠ Only a few left!</span>}
            </div>
          </div>

          <div className="stock-management">
            <h4>Manage Stock</h4>
            <div className="quantity-controls">
              <button className="btn-control" onClick={handleDecreaseStock}>
                −
              </button>
              <input
                type="number"
                value={product.quantity}
                disabled
                className="quantity-display"
              />
              <button className="btn-control" onClick={handleIncreaseStock}>
                +
              </button>
            </div>
          </div>

          <div className="cart-section">
            <h4>Add to Cart</h4>
            <div className="add-to-cart">
              <div className="quantity-selector">
                <label htmlFor="cart-qty">Quantity:</label>
                <select
                  id="cart-qty"
                  value={cartQuantity}
                  onChange={handleQuantityChange}
                  disabled={product.quantity === 0}
                >
                  {Array.from({ length: product.quantity }, (_, i) => i + 1).map(
                    num => (
                      <option key={num} value={num}>
                        {num}
                      </option>
                    )
                  )}
                </select>
              </div>

              <button
                className="btn-add-to-cart"
                onClick={handleAddToCart}
                disabled={product.quantity === 0}
              >
                {product.quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
            </div>
          </div>

          <div className="subtotal-info">
            <p>Subtotal for all stock: ${(product.price * product.quantity).toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
