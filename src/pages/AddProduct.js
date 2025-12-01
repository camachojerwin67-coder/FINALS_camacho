import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/AddProduct.css';

function AddProduct({ onAddProduct }) {
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    specs: '',
    image: '',
    rating: 5,
    price: '',
    quantity: ''
  });

  const categories = ['Roses', 'Sunflowers', 'Tulips', 'Orchids', 'Lilies', 'Daisies', 'Carnations', 'Lavender', 'Mixed Bouquet', 'Other'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Product name is required';
    if (!formData.category) newErrors.category = 'Category is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.specs.trim()) newErrors.specs = 'Specifications are required';
    if (!formData.image.trim()) newErrors.image = 'Image URL is required';
    if (!formData.price || parseFloat(formData.price) <= 0) {
      newErrors.price = 'Valid price is required';
    }
    if (!formData.quantity || parseInt(formData.quantity) < 0) {
      newErrors.quantity = 'Valid quantity is required';
    }
    if (formData.rating < 0 || formData.rating > 5) {
      newErrors.rating = 'Rating must be between 0 and 5';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const newProduct = {
      name: formData.name.trim(),
      category: formData.category,
      description: formData.description.trim(),
      specs: formData.specs.trim(),
      image: formData.image.trim(),
      rating: parseFloat(formData.rating),
      price: parseFloat(formData.price),
      quantity: parseInt(formData.quantity, 10)
    };

    onAddProduct(newProduct);
    alert('Product added successfully!');

    // Reset form
    setFormData({
      name: '',
      category: '',
      description: '',
      specs: '',
      image: '',
      rating: 5,
      price: '',
      quantity: ''
    });
    setErrors({});

    // Navigate back to products list
    navigate('/');
  };

  return (
    <div className="add-product-container">
      <div className="form-header">
        <h2>Add New Product</h2>
        <p>Fill in all fields to add a new product to our catalog</p>
      </div>

      <form className="add-product-form" onSubmit={handleSubmit}>
        <div className="form-section">
          <h3>Basic Information</h3>

          <div className="form-group">
            <label htmlFor="name">Product Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="e.g., Red Roses Bouquet"
              className={errors.name ? 'input-error' : ''}
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="category">Category *</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className={errors.category ? 'input-error' : ''}
            >
              <option value="">-- Select Category --</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && <span className="error-message">{errors.category}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="image">Feature Image URL *</label>
            <input
              type="url"
              id="image"
              name="image"
              value={formData.image}
              onChange={handleInputChange}
              placeholder="https://via.placeholder.com/300x300"
              className={errors.image ? 'input-error' : ''}
            />
            {errors.image && <span className="error-message">{errors.image}</span>}
            {formData.image && (
              <div className="image-preview">
                <img src={formData.image} alt="Preview" />
              </div>
            )}
          </div>
        </div>

        <div className="form-section">
          <h3>Details</h3>

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Provide a detailed description of the product"
              rows="4"
              className={errors.description ? 'input-error' : ''}
            />
            {errors.description && (
              <span className="error-message">{errors.description}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="specs">Product Specifications *</label>
            <textarea
              id="specs"
              name="specs"
              value={formData.specs}
              onChange={handleInputChange}
              placeholder="e.g., Dozen roses, Fresh for 7-10 days"
              rows="3"
              className={errors.specs ? 'input-error' : ''}
            />
            {errors.specs && <span className="error-message">{errors.specs}</span>}
          </div>
        </div>

        <div className="form-section">
          <h3>Pricing & Inventory</h3>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="price">Price ($) *</label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                placeholder="0.00"
                step="0.01"
                min="0"
                className={errors.price ? 'input-error' : ''}
              />
              {errors.price && <span className="error-message">{errors.price}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="quantity">Quantity *</label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                placeholder="0"
                min="0"
                className={errors.quantity ? 'input-error' : ''}
              />
              {errors.quantity && <span className="error-message">{errors.quantity}</span>}
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Rating</h3>

          <div className="form-group">
            <label htmlFor="rating">Rating (0-5) *</label>
            <div className="rating-input">
              <input
                type="number"
                id="rating"
                name="rating"
                value={formData.rating}
                onChange={handleInputChange}
                min="0"
                max="5"
                step="0.1"
                className={errors.rating ? 'input-error' : ''}
              />
              <span className="rating-display">⭐ {formData.rating}</span>
            </div>
            {errors.rating && <span className="error-message">{errors.rating}</span>}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-submit">
            Add Product
          </button>
          <button
            type="button"
            className="btn-cancel"
            onClick={() => navigate('/')}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddProduct;
