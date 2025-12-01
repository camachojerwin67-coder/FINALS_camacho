# Quick Reference Guide

## File Locations & Purpose

### Core Files
- `src/App.js` - Main app with routing and state
- `src/index.js` - React entry point
- `public/index.html` - HTML template
- `package.json` - Dependencies and scripts

### Components
| File | Purpose |
|------|---------|
| `Header.js` | Navigation bar with cart counter |
| `ProductCard.js` | Individual product card display |
| `ProductTable.js` | Table view of products |

### Pages
| File | Route | Purpose |
|------|-------|---------|
| `ProductList.js` | `/` | Main products listing with filters |
| `ProductDetail.js` | `/product/:id` | Individual product details |
| `AddProduct.js` | `/add-product` | Form to add new product |
| `Cart.js` | `/cart` | Shopping cart view |

### Styles
| File | Component |
|------|-----------|
| `index.css` | Global styles |
| `App.css` | App wrapper |
| `Header.css` | Navigation header |
| `ProductCard.css` | Card styling |
| `ProductTable.css` | Table styling |
| `ProductList.css` | Product list page |
| `ProductDetail.css` | Detail page |
| `AddProduct.css` | Form styling |
| `Cart.css` | Cart page |

## Quick Commands

### Setup & Run
```powershell
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test
```

## Key Features at a Glance

### 1. Product Listing
- **Location:** Home page (`/`)
- **View modes:** Cards or Table
- **Filter:** By category
- **Display:** Image, name, price, quantity, subtotal

### 2. Product Details
- **Location:** `/product/:id`
- **Shows:** Full description, specs, rating, stock status
- **Actions:** Add to cart, manage quantity

### 3. Add Product
- **Location:** `/add-product`
- **Fields:** Name, Category, Image, Description, Specs, Rating, Price, Quantity
- **Validation:** All fields required

### 4. Shopping Cart
- **Location:** `/cart`
- **Shows:** Cart items with subtotals
- **Actions:** Remove items
- **Summary:** Total items, quantity, amount

## Important Functions

### State Updates (App.js)
```javascript
// Add a new product
addProduct(newProduct)

// Update product quantity
updateProductQuantity(productId, newQuantity)

// Add item to cart
addToCart(product, cartQuantity)

// Remove from cart
removeFromCart(productId)
```

### Calculation Methods
```javascript
// Subtotal for one product
price * quantity

// Total for all products (using .reduce())
products.reduce((total, product) => 
  total + (product.price * product.quantity), 0)

// Filter by category
products.filter(p => p.category === selectedCategory)
```

## Color Palette

```css
Primary Color:   #c08080 (Rose/Mauve)
Secondary Color: #d4a5a5 (Light Rose)
Accent Color:    #ff6b6b (Alert/Low Stock)
Background:      #f8f9fa (Light Gray)
Success:         #2e7d32 (Green)
Warning:         #ffa726 (Orange)
Error:           #d32f2f (Dark Red)
```

## Low Stock Indicator

**Triggers when:** `quantity < 5`

**Visual markers:**
- 🔴 Red badge on card
- ⚠️ Warning icon in table
- 🟡 Yellow row highlight
- ⚠️ Warning text on detail page

## Responsive Breakpoints

```css
Mobile:   < 768px    (Single column layouts)
Tablet:   768-992px  (2-column layouts)
Desktop:  > 992px    (Full layouts)
```

## Form Validation Rules

- **Product Name:** Required, non-empty
- **Category:** Required selection
- **Image URL:** Required, valid URL
- **Description:** Required, non-empty
- **Specs:** Required, non-empty
- **Price:** Required, must be > 0
- **Quantity:** Required, must be ≥ 0
- **Rating:** Must be 0-5

## Array Methods Used

| Method | Purpose | Example |
|--------|---------|---------|
| `.map()` | Render lists | `products.map(p => <ProductCard ... />)` |
| `.reduce()` | Calculate totals | `products.reduce((sum, p) => sum + p.price * p.quantity, 0)` |
| `.filter()` | Filter products | `products.filter(p => p.category === cat)` |
| `.find()` | Find specific item | `products.find(p => p.id === productId)` |

## Folder Structure Overview

```
src/
├── components/     ← Reusable UI components
├── pages/         ← Page components with routes
├── styles/        ← CSS files (one per component/page)
├── App.js         ← Main app container
└── index.js       ← Entry point
```

## Navigation Links

| Link | Route | Component |
|------|-------|-----------|
| 🌸 Flower Shop | `/` | ProductList |
| Add Product | `/add-product` | AddProduct |
| Cart (badge) | `/cart` | Cart |
| Product Name | `/product/:id` | ProductDetail |

## Data Structure

### Product Object
```javascript
{
  id: 1,
  name: "Red Roses Bouquet",
  category: "Roses",
  price: 45.99,
  quantity: 10,
  description: "...",
  image: "https://...",
  specs: "...",
  rating: 4.8
}
```

### Cart Item Object
```javascript
{
  ...product,
  cartQuantity: 3  // Quantity added to cart
}
```

## Useful Code Snippets

### Calculate Subtotal
```javascript
const subtotal = product.price * product.quantity;
```

### Calculate Total
```javascript
const total = products.reduce((sum, p) => 
  sum + (p.price * p.quantity), 0
);
```

### Filter by Category
```javascript
const filtered = products.filter(p => p.category === 'Roses');
```

### Find Product by ID
```javascript
const product = products.find(p => p.id === parseInt(id));
```

### Low Stock Check
```javascript
const isLowStock = product.quantity < 5;
```

## CSS Class Naming Convention

```css
/* Card component */
.product-card { }
.product-image { }
.product-info { }

/* Buttons */
.btn-add-to-cart { }
.btn-remove { }
.btn-details { }

/* Status badges */
.low-stock-badge { }
.status-in-stock { }
.status-low-stock { }

/* Sections */
.filter-section { }
.cart-summary { }
.total-display { }
```

## Testing Tips

### Test the App
1. ✅ Load home page - verify products display
2. ✅ Click product - verify detail page opens
3. ✅ Add product - verify it appears in list
4. ✅ Filter by category - verify filtering works
5. ✅ Add to cart - verify item appears in cart
6. ✅ Change quantity - verify totals update
7. ✅ Check low stock items - verify warnings show
8. ✅ View different layouts - verify switching works

## Common Tasks

### Adding a New Feature
1. Create component in `/components` or page in `/pages`
2. Create corresponding CSS in `/styles`
3. Import in App.js or parent component
4. Update routing if needed
5. Style and test

### Modifying a Product
1. Update in `src/App.js` default state
2. Or use AddProduct form to add new

### Changing Colors
1. Edit CSS variables in respective `.css` files
2. Update color hex codes
3. Apply consistently across app

### Responsive Design Adjustments
1. Modify media queries in CSS files
2. Test at different breakpoints
3. Update grid/flex values as needed

## Important Notes

- **State Management:** Using useState hooks in App.js
- **Routing:** React Router v6 with `<Routes>` and `<Route>`
- **Styling:** CSS Grid and Flexbox for layouts
- **Calculations:** Using .reduce() for totals, .map() for rendering
- **Validation:** Client-side validation on form submission
- **Images:** Using placeholder URLs (can be replaced with real URLs)

## Keyboard Shortcuts (in Development)

- `Ctrl+Shift+R` - Hard refresh browser
- `F12` - Open Developer Tools
- `Ctrl+K` - Focus address bar
- `npm start` - Start dev server

## External Resources

- React Docs: https://react.dev
- React Router: https://reactrouter.com
- MDN CSS: https://developer.mozilla.org/en-US/docs/Web/CSS
- JavaScript Array Methods: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array

---

**Last Updated:** November 2025  
**Version:** 1.0.0
