# Flower Shop - Product Management App

A comprehensive React-based Product Management Application designed for a flower shop. This application demonstrates React fundamentals including components, hooks, state management, routing, and computation logic.

## 📋 Project Overview

The Flower Shop Product Management App is a fully functional e-commerce product management system built with React 18.2.0 and React Router. It allows users to browse, filter, and manage a catalog of flower products while maintaining an interactive shopping cart.

## ✨ Features Implemented

### 1. **Display Product List (35 points)** ✓
- ✅ Shows 3+ default flower products with all required fields:
  - Feature Image of the Product
  - Product Name
  - Price
  - Quantity
  - Subtotal (automatically calculated)
- ✅ Filter products by category (Roses, Sunflowers, Tulips, Orchids, Lilies)
- ✅ Display options: Card View (grid layout) and Table View
- ✅ Dedicated product detail page showing:
  - Full product description
  - Product specifications
  - Rating (0-5 stars)
  - Complete inventory details
  - Conditional rendering based on stock status
- ✅ Add to cart functionality with quantity selector
- ✅ Add/Remove quantity controls on detail page
- ✅ Conditional rendering: "Out of Stock" button when quantity = 0

### 2. **Add New Product (25 points)** ✓
- ✅ Comprehensive form with all required fields:
  - Feature Image URL
  - Product Name
  - Product Category (dropdown with predefined options)
  - Description (textarea)
  - Product Specifications (textarea)
  - Rating (0-5 numeric input)
  - Price (numeric input)
  - Quantity (numeric input)
- ✅ Dynamic product addition to the list
- ✅ Form validation:
  - All fields are mandatory
  - Price must be valid (> 0)
  - Quantity must be valid (>= 0)
  - Rating must be between 0-5
  - Error messages displayed for invalid inputs
- ✅ Image preview feature
- ✅ Auto-redirect to product list after successful submission

### 3. **Compute Totals (25 points)** ✓
- ✅ Subtotal calculation: price × quantity (displayed on each product card and detail page)
- ✅ Overall total computation:
  - Total Value of All Products displayed on product list page
  - Dynamically updates with filtered categories
  - Used `.reduce()` method for efficient calculation
- ✅ Cart total summary showing:
  - Total items in cart
  - Total quantity of all items
  - Grand total amount
- ✅ Real-time updates when products are added/removed

### 4. **Design and Functionality (15 points)** ✓
- ✅ Clean and organized layout:
  - Professional header with navigation
  - Responsive grid/table layouts
  - Intuitive product cards with hover effects
  - Clear categorization and filtering
- ✅ Proper indentation and naming conventions:
  - Consistent camelCase for variables and functions
  - Descriptive component and file names
  - Well-organized folder structure
  - Clean CSS class naming (BEM-like approach)
- ✅ Conditional formatting:
  - "Low Stock" badge when quantity < 5 (red highlight ⚠)
  - Low stock row highlighting in table view
  - Stock status indicator badges (In Stock / Low Stock)
  - Out of Stock disabled button state
  - Warning text on detail page for low inventory

## 📁 Project Structure

```
flowershop/
├── public/
│   └── index.html                 # Main HTML file
├── src/
│   ├── components/
│   │   ├── Header.js             # Navigation header with cart counter
│   │   ├── ProductCard.js        # Card component for product display
│   │   └── ProductTable.js       # Table component for product display
│   ├── pages/
│   │   ├── ProductList.js        # Main product listing page with filters
│   │   ├── ProductDetail.js      # Individual product detail page
│   │   ├── AddProduct.js         # Form for adding new products
│   │   └── Cart.js               # Shopping cart page
│   ├── styles/
│   │   ├── index.css             # Global styles
│   │   ├── App.css               # App wrapper styles
│   │   ├── Header.css            # Header navigation styles
│   │   ├── ProductCard.css       # Product card styling
│   │   ├── ProductTable.css      # Product table styling
│   │   ├── ProductList.css       # Product list page styling
│   │   ├── ProductDetail.css     # Product detail page styling
│   │   ├── AddProduct.css        # Add product form styling
│   │   └── Cart.css              # Cart page styling
│   ├── App.js                    # Main app component with routing
│   └── index.js                  # React entry point
├── package.json                   # Dependencies and scripts
└── README.md                      # This file
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation Steps

1. **Navigate to the project directory:**
   ```bash
   cd flowershop
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   - The app will automatically open at `http://localhost:3000`

## 🚀 Available Scripts

### `npm start`
Runs the app in development mode.
- Open [http://localhost:3000](http://localhost:3000) to view it in the browser
- The page will reload when you make changes

### `npm run build`
Builds the app for production to the `build` folder.

### `npm test`
Launches the test runner in interactive watch mode.

## 📊 Key Technologies Used

- **React 18.2.0** - UI library
- **React Router DOM 6.8.0** - Client-side routing
- **React Hooks** - State management (useState)
- **JavaScript ES6+** - Modern JavaScript features
- **CSS3** - Responsive styling with flexbox and grid

## 🎨 Design Highlights

### Color Scheme
- **Primary Color**: Rose/Mauve (#c08080)
- **Secondary Color**: Light Rose (#d4a5a5)
- **Accent Color**: Coral Red (#ff6b6b)
- **Background**: Light Gray (#f8f9fa)

### Responsive Design
- Mobile-first approach
- Breakpoints at 768px and 992px
- Flexible grid layouts
- Touch-friendly buttons and controls

### UX Features
- Smooth hover effects and transitions
- Clear visual feedback for interactions
- Informative error messages
- Loading indicators and status badges
- Consistent navigation throughout

## 💾 Data Management

### Default Products
The app includes 3 pre-loaded flower products:
1. **Red Roses Bouquet** - $45.99 (Category: Roses)
2. **Sunflower Delight** - $35.50 (Category: Sunflowers)
3. **Tulip Mix** - $28.99 (Category: Tulips)

### State Management
- Uses React `useState` Hook for:
  - Product list management
  - Cart items tracking
  - Form input handling
  - Filter selections
  - View mode toggling

## 🔍 Key Features Explanation

### Product Filtering
- Filter products by category
- Shows filtered results count
- Updates total dynamically

### Product Card View
- Shows product image, name, category, rating, quantity
- Displays subtotal (price × quantity)
- Shows low stock badge when quantity < 5
- Links to detailed product view

### Product Table View
- Compact tabular display
- All product information at a glance
- Row highlighting for low stock items
- Quick action buttons

### Product Detail Page
- Full product information
- Product specifications display
- Stock management controls (add/remove)
- Add to cart functionality
- Real-time stock level display
- Conditional button states

### Add Product Form
- Comprehensive field validation
- Image URL preview
- Real-time error messages
- Category dropdown selection
- Rating slider (0-5)
- Form reset after successful submission

### Shopping Cart
- Display all added items
- Item quantities and subtotals
- Remove item functionality
- Cart summary (total items, quantity, amount)
- Empty cart state handling

## 🧮 Calculation Examples

### Subtotal Calculation
```javascript
// For each product: price × quantity
const subtotal = 45.99 × 10 = $459.90
```

### Total Computation
```javascript
// Sum of all subtotals using .reduce()
const total = products.reduce((sum, product) => 
  sum + (product.price * product.quantity), 0
)
```

### Stock Status Logic
```javascript
// Low stock warning
if (quantity < 5) {
  // Display "Low Stock" badge and warning
  // Highlight row/card
  // Show warning message
}
```

## ✅ Validation Rules

### Form Validation
- ✓ Product Name: Required, non-empty string
- ✓ Category: Required selection
- ✓ Image URL: Required, valid URL format
- ✓ Description: Required, non-empty text
- ✓ Specifications: Required, non-empty text
- ✓ Price: Required, must be > 0
- ✓ Quantity: Required, must be ≥ 0
- ✓ Rating: Must be between 0 and 5

## 🎯 Learning Outcomes Met

✅ **React Components & Props**
- Created reusable components (ProductCard, ProductTable, Header)
- Passed data between components using props
- Implemented conditional rendering

✅ **State Management with Hooks**
- Used useState for product list, cart, filters
- Implemented update functions for state changes
- Managed form state with multiple fields

✅ **Array Methods**
- Used `.map()` for rendering product lists
- Used `.reduce()` for calculating totals
- Used `.filter()` for category filtering
- Used `.find()` for product lookup

✅ **Form Handling & Validation**
- Built controlled form inputs
- Implemented validation logic
- Displayed error messages
- Reset forms after submission

✅ **Computed Values**
- Calculated subtotals dynamically
- Computed overall totals
- Displayed summary information

✅ **Clean Code**
- Consistent naming conventions
- Organized folder structure
- Proper indentation
- Modular component design

## 🐛 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Notes for Students

1. **Extending the App:**
   - Add local storage to persist cart items
   - Implement user authentication
   - Add product search functionality
   - Create an admin dashboard

2. **Improving Performance:**
   - Use useMemo for expensive calculations
   - Implement useCallback for optimization
   - Add lazy loading for product images

3. **Adding Features:**
   - Product reviews and ratings
   - Wishlist functionality
   - Order history
   - Payment integration

## 🤝 Contributing

This is an educational project. Feel free to modify and extend it according to your learning goals.

## 📄 License

This project is open source and available for educational purposes.

---

**Project Created:** November 2025
**Version:** 1.0.0
**Status:** Complete with all requirements met
