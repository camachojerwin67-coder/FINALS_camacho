import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import ProductTable from '../components/ProductTable';
import '../styles/ProductList.css';

function ProductList({ products }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('cards'); // 'cards' or 'table'

  // Get unique categories
  const categories = [
    'All',
    ...new Set(products.map(product => product.category))
  ];

  // Filter products by category
  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter(product => product.category === selectedCategory);

  // Calculate total for all filtered products
  const totalValue = filteredProducts.reduce(
    (total, product) => total + product.price * product.quantity,
    0
  );

  return (
    <div className="product-list-container">
      <div className="list-header">
        <h2>Our Products</h2>
        <p className="subtitle">Browse our beautiful collection of flowers</p>
      </div>

      <div className="filter-section">
        <div className="filters">
          <h3>Filter by Category:</h3>
          <div className="category-buttons">
            {categories.map(category => (
              <button
                key={category}
                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="view-toggle">
          <button
            className={`view-btn ${viewMode === 'cards' ? 'active' : ''}`}
            onClick={() => setViewMode('cards')}
          >
            🔲 Card View
          </button>
          <button
            className={`view-btn ${viewMode === 'table' ? 'active' : ''}`}
            onClick={() => setViewMode('table')}
          >
            📋 Table View
          </button>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <>
          {viewMode === 'cards' ? (
            <div className="products-grid">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <ProductTable products={filteredProducts} />
          )}

          <div className="total-display">
            <p>Total Value ({filteredProducts.length} products): ${totalValue.toFixed(2)}</p>
          </div>
        </>
      ) : (
        <div className="no-products">
          <p>No products found in this category.</p>
        </div>
      )}
    </div>
  );
}

export default ProductList;
