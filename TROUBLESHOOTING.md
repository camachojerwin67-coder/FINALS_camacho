# Troubleshooting Guide

## Common Issues & Solutions

### 1. npm install fails

**Error:** `npm ERR! ... ERESOLVE unable to resolve dependency tree`

**Solution:**
```powershell
# Clear npm cache
npm cache clean --force

# Remove existing installations
Remove-Item node_modules -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item package-lock.json -Force -ErrorAction SilentlyContinue

# Reinstall
npm install
```

---

### 2. Port 3000 already in use

**Error:** `Something is already listening on port 3000`

**Solution Option 1 - Use different port:**
```powershell
$env:PORT=3001
npm start
```

**Solution Option 2 - Kill process on port 3000:**
```powershell
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process (replace XXXX with PID)
taskkill /PID XXXX /F
```

---

### 3. React won't start

**Error:** `Failed to compile` or blank screen

**Solution:**
```powershell
# Stop the server (Ctrl+C)
# Then try:
npm cache clean --force
npm install
npm start
```

---

### 4. Changes not reflecting in browser

**Issue:** Code changes don't appear after saving

**Solution:**
- Hard refresh: `Ctrl + Shift + R`
- Clear browser cache: Press `F12` → Application → Clear storage
- Restart dev server: `Ctrl+C` then `npm start`

---

### 5. "Cannot find module" error

**Error:** `Module not found: Can't resolve './pages/ProductList'`

**Solution:**
- Check file spelling and case sensitivity
- Verify file exists in correct location
- Check import path is correct
- File names should match exactly (JavaScript is case-sensitive)

---

### 6. CSS not loading

**Error:** Styles not appearing in browser

**Solution:**
- Verify CSS file path in imports is correct
- Check file name matches import statement
- CSS files should be in `src/styles/` folder
- Hard refresh browser (Ctrl+Shift+R)

---

### 7. Images not loading

**Error:** Product images show broken image icon

**Solution:**
- Check image URL is valid
- Verify placeholder URL: `https://via.placeholder.com/300x300`
- For custom images, ensure URL is publicly accessible
- Try different image URL format

---

### 8. Form validation errors

**Issue:** Error messages stuck or not clearing

**Solution:**
```javascript
// In AddProduct.js - make sure errors clear on input change:
const handleInputChange = (e) => {
  const { name, value } = e.target;
  setFormData(prev => ({ ...prev, [name]: value }));
  // Clear error for this field
  if (errors[name]) {
    setErrors(prev => ({ ...prev, [name]: '' }));
  }
};
```

---

### 9. Cart items not persisting

**Note:** Cart currently stores in app state only (resets on page refresh)

**To add persistence:**
```javascript
// In App.js, use localStorage:
useEffect(() => {
  const saved = localStorage.getItem('cart');
  if (saved) setCartItems(JSON.parse(saved));
}, []);

useEffect(() => {
  localStorage.setItem('cart', JSON.stringify(cartItems));
}, [cartItems]);
```

---

### 10. Routing not working

**Error:** Links don't navigate to pages

**Solution:**
- Verify `BrowserRouter` wraps all routes in App.js
- Check `Route` paths match navigation links
- Use `<Link>` for internal navigation, not `<a>`
- Verify `react-router-dom` is installed: `npm install react-router-dom`

---

## Performance Tips

### Improve App Speed

1. **Lazy load images:**
   ```html
   <img loading="lazy" src="..." alt="..." />
   ```

2. **Use React.memo for components:**
   ```javascript
   const ProductCard = React.memo(({ product }) => (...));
   ```

3. **Optimize calculations:**
   ```javascript
   const total = useMemo(
     () => products.reduce((sum, p) => sum + p.price * p.quantity, 0),
     [products]
   );
   ```

---

## Browser Compatibility

### Tested & Supported
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### If having issues:
1. Update your browser to latest version
2. Clear browser cache
3. Try in Incognito/Private mode
4. Try different browser

---

## Development Server Issues

### Port conflicts
```powershell
# Find what's using port 3000
Get-Process | Where-Object {$_.Id -eq (netstat -ano | findstr :3000).split()[4]}

# Or use different port
$env:PORT=3001; npm start
```

### Memory issues
```powershell
# Increase Node memory
$env:NODE_OPTIONS="--max-old-space-size=4096"
npm start
```

---

## Code Issues

### Infinite loops in useEffect

**Problem:**
```javascript
// ❌ This causes infinite loop
useEffect(() => {
  setProducts([...products, newProduct]); // Updates trigger effect again
}, [products]);
```

**Solution:**
```javascript
// ✅ Only run once on mount
useEffect(() => {
  // initialization code
}, []); // Empty dependency array

// ✅ Or specify exact dependencies
useEffect(() => {
  // code
}, [specificVariable]);
```

### State not updating

**Problem:**
```javascript
// ❌ Direct mutation doesn't trigger re-render
products[0].name = "New Name";
```

**Solution:**
```javascript
// ✅ Create new array
setProducts(
  products.map(p => 
    p.id === 1 ? { ...p, name: "New Name" } : p
  )
);
```

---

## Testing Checklist

Before submitting, test:

- [ ] **Home Page** - Products display correctly
- [ ] **Filtering** - Category filter works
- [ ] **View Toggle** - Switch between card/table view
- [ ] **Product Details** - Click product opens detail page
- [ ] **Add to Cart** - Item adds to cart correctly
- [ ] **Quantity Controls** - +/- buttons work
- [ ] **Add Product** - Form validation works
- [ ] **Form Validation** - Error messages show
- [ ] **Totals** - All calculations are correct
- [ ] **Low Stock** - Warning displays for qty < 5
- [ ] **Cart** - Items display and remove correctly
- [ ] **Navigation** - All links work
- [ ] **Responsive** - Works on mobile, tablet, desktop
- [ ] **No Console Errors** - Open DevTools, check console

---

## Database Errors

**Note:** This app uses React state only (no database)

### To add database in future:
1. Set up backend (Node.js, Python, etc.)
2. Create API endpoints
3. Replace state with API calls
4. Add loading states

---

## Git & Version Control

### Initialize git (if not already done)
```powershell
git init
git add .
git commit -m "Initial commit - Flower Shop app"
```

### Common git issues
```powershell
# Reset to clean state
git reset --hard HEAD

# See changes
git status
git diff

# Discard changes
git checkout -- .
```

---

## Security Considerations

### Current State
- App runs locally only
- No authentication
- No data persistence

### When deploying:
1. Add authentication
2. Use HTTPS
3. Validate input on backend
4. Use environment variables for secrets
5. Add CORS protection

---

## Browser DevTools Tips

### Open DevTools
- **Chrome/Edge:** F12 or Ctrl+Shift+I
- **Firefox:** F12 or Ctrl+Shift+I
- **Safari:** Cmd+Option+I

### Useful tabs
- **Elements** - Inspect HTML/CSS
- **Console** - View errors and logs
- **Network** - Check API calls
- **Application** - View localStorage/sessionStorage
- **Performance** - Profile app speed

### Common checks
```javascript
// Log state changes
console.log('Products:', products);
console.log('Cart:', cartItems);

// Check calculations
console.log('Total:', total);

// Debug component renders
console.log('ProductList rendered');
```

---

## Asking for Help

When reporting issues, provide:

1. **Error message** - What does it say?
2. **Steps to reproduce** - How do you trigger the error?
3. **Expected behavior** - What should happen?
4. **Actual behavior** - What actually happens?
5. **Environment** - OS, Browser, Node version
6. **Console errors** - Check F12 → Console

---

## Performance Monitoring

### Check app speed
```powershell
# Lighthouse audit (Chrome DevTools)
F12 → Lighthouse → Generate Report
```

### Monitor bundle size
```powershell
npm run build

# Check size of build folder
Get-ChildItem build -Recurse | Measure-Object -Property Length -Sum
```

---

## Common Mistakes & How to Fix

| Issue | Cause | Fix |
|-------|-------|-----|
| Images not showing | Wrong URL path | Verify URL is accessible |
| Totals wrong | Logic error in .reduce() | Check calculation formula |
| Filters not working | Wrong state management | Verify filter logic |
| Form not submitting | Validation failing | Check error messages |
| Cart empty | State not persisting | Use localStorage |
| Styles not applied | Wrong CSS path | Check import statement |
| Buttons disabled | Conditional logic | Check isDisabled condition |

---

## When to Clear Browser Data

- After major code changes
- If styles act weird
- If images won't load
- General troubleshooting

**How to clear:**
1. F12 → Application tab
2. Click "Clear site data"
3. Refresh page (Ctrl+R)

---

## Getting Help

### Useful Resources
- React Docs: https://react.dev
- React Router: https://reactrouter.com/en/main
- MDN JavaScript: https://developer.mozilla.org/en-US/docs/Web/JavaScript
- Stack Overflow: https://stackoverflow.com

### Check documentation
- See **README.md** for overview
- See **PROJECT_COMPLETE.md** for detailed requirements
- See **QUICK_REFERENCE.md** for code snippets

---

## Still Stuck?

1. **Restart everything:**
   ```powershell
   # Stop server (Ctrl+C)
   npm cache clean --force
   npm install
   npm start
   ```

2. **Check the code:**
   - Look for typos in file names
   - Verify import paths
   - Check syntax errors

3. **Read the docs:**
   - Review included documentation
   - Check code comments
   - Search online for similar issues

4. **Try a different approach:**
   - Test in different browser
   - Use incognito mode
   - Restart your computer

---

**Remember:** Every developer encounters issues - it's part of the learning process! 💪

Good luck! 🌸

