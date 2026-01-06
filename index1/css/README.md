# CSS Folder Documentation

## Deskripsi
Folder ini berisi `styles.css` yang merupakan file styling utama aplikasi. CSS ini handle semua aspek visual: layout, typography, colors, animations, dan responsive design.

## File: styles.css

### 1. Reset & Global Styles
```css
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Inter', sans-serif; background: #f7f8fa; }
```
- Remove default margins/paddings
- Border box sizing untuk easier calculation
- Base font dan background color

### 2. Color Palette
**Primary Colors:**
- Primary: `#10b981` (Nutapos Green)
- Primary Hover: `#059669` (Darker green)

**Text Colors:**
- Main: `#1a1a1a` atau `#1f2937`
- Secondary: `#6b7280`
- Disabled: `#9ca3af`

**Background Colors:**
- Page: `#f7f8fa` (Light gray)
- Card: `#ffffff` (White)
- Dim: `#f9fafb`

**Status Colors:**
- Success: `#d1fae5` (Light green)
- Error: `#fee2e2` (Light red)
- Border: `#e5e7eb` (Light gray)

### 3. Layout Components

#### Container
```css
.container { max-width: 1400px; margin: 0 auto; padding: 32px; }
```

#### Page Header
```css
.page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
}
```

#### Card
```css
.card {
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    overflow: hidden;
}
```

### 4. Typography

**Headings:**
- `.page-title`: 28px, font-weight 600
- `.page-subtitle`: 14px, color secondary

**Text Styles:**
- `.discount-name`: font-weight 500
- Status text: 12px, inline-flex

### 5. Components

#### Buttons
```css
.btn { padding: 10px 20px; border-radius: 6px; transition: all 0.2s; }
.btn-primary { background: #10b981; color: #fff; }
.btn-primary:hover { background: #059669; }
.btn-secondary { background: #f3f4f6; color: #374151; }
```

**Button States:**
- Normal: Primary color
- Hover: Darker shade
- Active: Opacity change
- Disabled: Gray color

#### Search Box
```css
.search-box {
    position: relative;
    flex: 1;
    max-width: 400px;
}
.search-box input { padding: 10px 16px 10px 40px; }
.search-box .material-icons { position: absolute; left: 12px; }
```

#### Table
```css
table { width: 100%; border-collapse: collapse; }
thead { background: #f9fafb; border-bottom: 1px solid #e5e7eb; }
th { padding: 14px 16px; font-weight: 600; text-transform: uppercase; }
td { padding: 16px; border-bottom: 1px solid #f3f4f6; }
tbody tr:hover { background: #f9fafb; }
```

#### Modal
```css
.modal-overlay {
    position: fixed;
    top: 0; left: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
}
.modal { background: #fff; border-radius: 12px; max-width: 600px; }
```

#### Form Elements
```css
.form-input {
    width: 100%;
    padding: 10px 14px;
    border: 1px solid #d1d5db;
    border-radius: 6px;
    font-family: 'Inter', sans-serif;
}
.form-input:focus {
    outline: none;
    border-color: #10b981;
    box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
}
```

### 6. Animations

#### Fade In
```css
@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}
.modal-overlay { animation: fadeIn 0.2s; }
```

#### Slide Up
```css
@keyframes slideUp {
    from { transform: translateY(20px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
}
.modal { animation: slideUp 0.3s; }
```

#### Spin (Loading)
```css
@keyframes spin {
    0% { transform: rotate(0); }
    100% { transform: rotate(360deg); }
}
.spinner { animation: spin 1s linear infinite; }
```

### 7. Responsive Design

**Mobile (< 768px):**
```css
@media (max-width: 768px) {
    .container { padding: 16px; }
    .page-header { flex-direction: column; align-items: flex-start; }
    .toolbar { flex-direction: column; }
    .form-row { grid-template-columns: 1fr; }
    th, td { padding: 12px 8px; }
    .modal { width: 95%; }
}
```

### 8. Utility Classes

**Spacing:**
- margin-bottom: 24px, 20px, 16px
- padding: 32px, 24px, 16px, 14px

**Typography:**
- font-weight: 600, 500, 400
- font-size: 28px, 20px, 14px, 13px, 12px

**Colors:**
- Text: #1f2937, #374151, #6b7280, #9ca3af
- Background: #ffffff, #f9fafb, #f7f8fa, #f3f4f6

### 9. State Management

**Interactive Elements:**
```css
input:focus { border-color: #10b981; box-shadow: ...; }
button:hover { background: darker shade; }
button:disabled { opacity: 0.5; cursor: not-allowed; }
tr:hover { background: #f9fafb; }
```

### 10. Special Elements

**Checkbox:**
```css
.checkbox-cell input[type="checkbox"] {
    width: 18px;
    height: 18px;
    accent-color: #10b981;
    cursor: pointer;
}
```

**Badge:**
```css
.badge {
    padding: 4px 10px;
    border-radius: 12px;
    font-size: 12px;
    font-weight: 500;
}
.badge-gray { background: #f3f4f6; color: #6b7280; }
```

**Alert:**
```css
.alert { padding: 14px 16px; border-radius: 8px; animation: slideDown 0.3s; }
.alert-success { background: #d1fae5; color: #065f46; border: 1px solid #6ee7b7; }
.alert-error { background: #fee2e2; color: #991b1b; border: 1px solid #fca5a5; }
```

### File Size
- Index 1: ~8 KB (minified)
- Index 2: ~9 KB (minified)

### Performance Optimization
✅ Minimal vendor prefixes (modern browsers)  
✅ Efficient selectors  
✅ Grouped media queries  
✅ No unused styles  
✅ Optimized animations (transform/opacity only)  

### Customization Guide

**Change Primary Color:**
```css
/* Replace all #10b981 occurrences with new color */
.btn-primary { background: #YOUR_COLOR; }
.form-input:focus { border-color: #YOUR_COLOR; }
/* etc... */
```

**Change Font:**
```css
body { font-family: 'Your Font', sans-serif; }
/* Update font-family dalam Google Fonts CDN */
```

**Adjust Spacing:**
```css
.container { padding: 16px; } /* less padding */
.page-header { margin-bottom: 16px; } /* less gap */
```

**Modify Animation Speed:**
```css
.btn { transition: all 0.5s; } /* slower */
.modal { animation: slideUp 0.5s; } /* slower */
```

### Browser Compatibility
- CSS Grid: ✅ Chrome 57+, Firefox 52+, Safari 10.1+
- CSS Flexbox: ✅ Chrome 29+, Firefox 28+, Safari 9+
- CSS Variables: ✅ Chrome 49+, Firefox 31+, Safari 9.1+
- Backdrop Filter: ✅ Chrome 76+, Safari 9+, Firefox 103+
