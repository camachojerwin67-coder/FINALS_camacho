import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/ProductTable.css';

function ProductTable({ products }) {
  const calculateTotal = () => {
    return products.reduce((total, product) => {
      return total + (product.price * product.quantity);
    }, 0);
  };

  return (
    <div className="table-container">
      <table className="products-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Product Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Subtotal</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => {
            const isLowStock = product.quantity < 5;
            const subtotal = product.price * product.quantity;

            return (
              <tr key={product.id} className={isLowStock ? 'low-stock-row' : ''}>
                <td>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="table-image"
                  />
                </td>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>${product.price.toFixed(2)}</td>
                <td className="quantity-cell">
                  {isLowStock && <span className="low-stock-label">⚠ </span>}
                  {product.quantity}
                </td>
                <td>${subtotal.toFixed(2)}</td>
                <td>
                  {isLowStock ? (
                    <span className="status-low-stock">Low Stock</span>
                  ) : (
                    <span className="status-in-stock">In Stock</span>
                  )}
                </td>
                <td>
                  <Link
                    to={`/product/${product.id}`}
                    className="btn-view-details"
                  >
                    Details
                  </Link>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="total-summary">
        <h3>Total Value of All Products: ${calculateTotal().toFixed(2)}</h3>
      </div>
    </div>
  );
}

export default ProductTable;
