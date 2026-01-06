# CSS Folder Documentation (Index 2)

## Deskripsi
Folder ini berisi `styles.css` yang merupakan file styling utama aplikasi Index 2. CSS ini handle semua aspek visual dengan enhanced features untuk modern UI.

## File: styles.css

### 1. CSS Variables (Color System)

```css
:root {
    --color-primary: #10b981;
    --color-primary-hover: #059669;
    --color-bg-page: #f7f8fa;
    --color-bg-card: #ffffff;
    --color-text-main: #1f2937;
    --color-text-secondary: #6b7280;
    --color-border: #e5e7eb;
    --color-danger: #ef4444;
    --color-success-light: #d1fae5;
    --color-success-text: #065f46;
}
```

### 2. Global Styles

#### Base Reset
```css
* { box-sizing: border-box; margin: 0; padding: 0; }
body {
    font-family: 'Inter', sans-serif;
    background-color: var(--color-bg-page);
    color: var(--color-text-main);
    -webkit-font-smoothing: antialiased;
    padding: 24px;
}
```

#### Layout Container
```css
#app { max-width: 1200px; margin: 0 auto; }
```

### 3. Header & Typography

```css
.page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
    flex-wrap: wrap;
    gap: 16px;
}

h1 {
    font-size: 24px;
    font-weight: 700;
    color: #111827;
}

.subtitle {
    font-size: 14px;
    color: var(--color-text-secondary);
    margin-top: 4px;
}
```

### 4. Toolbar (Search & Filter)

```css
.toolbar {
    display: flex;
    gap: 16px;
    margin-bottom: 16px;
    flex-wrap: wrap;
}

.search-wrapper {
    position: relative;
    width: 300px;
}

.search-wrapper .icon {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--color-text-secondary);
    font-size: 20px;
}

.search-input {
    width: 100%;
    padding: 10px 12px 10px 40px;
    border: 1px solid var(--color-border);
    border-radius: 8px;
    font-size: 14px;
    outline: none;
    transition: border-color 0.2s;
}

.search-input:focus {
    border-color: var(--color-primary);
}

.filter-select {
    padding: 10px 12px;
    border: 1px solid var(--color-border);
    border-radius: 8px;
    background: white;
    font-family: inherit;
    color: var(--color-text-main);
    outline: none;
    cursor: pointer;
}
```

### 5. Buttons

```css
.btn {
    border: none;
    cursor: pointer;
    font-family: inherit;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 10px 20px;
    border-radius: 8px;
    transition: all 0.2s ease;
    font-size: 14px;
}

.btn-primary {
    background-color: var(--color-primary);
    color: white;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.btn-primary:hover {
    background-color: var(--color-primary-hover);
    transform: translateY(-1px);
}

.btn-icon {
    padding: 6px;
    width: 32px;
    height: 32px;
    border-radius: 6px;
    color: var(--color-text-secondary);
    background: transparent;
}

.btn-icon:hover {
    background-color: #f3f4f6;
    color: var(--color-text-main);
}

.btn-icon.delete:hover {
    background-color: #fee2e2;
    color: var(--color-danger);
}

.btn-secondary {
    background-color: white;
    border: 1px solid var(--color-border);
    color: #374151;
}

.btn-secondary:hover {
    background-color: #f9fafb;
}
```

### 6. Card Component

```css
.card {
    background-color: var(--color-bg-card);
    border-radius: 12px;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
    overflow: hidden;
}
```

### 7. Table Styles

```css
.table-container { width: 100%; overflow-x: auto; }
table { width: 100%; border-collapse: collapse; text-align: left; }

thead {
    background-color: #f9fafb;
    border-bottom: 1px solid var(--color-border);
}

th {
    padding: 12px 24px;
    font-size: 12px;
    font-weight: 600;
    color: var(--color-text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    user-select: none;
}

th.sortable {
    cursor: pointer;
    transition: color 0.2s;
}

th.sortable:hover {
    color: var(--color-text-main);
}

th.sortable.active .sort-icon {
    opacity: 1;
    color: var(--color-primary);
}

.sort-icon {
    vertical-align: middle;
    font-size: 16px;
    margin-left: 4px;
    opacity: 0.3;
}

td {
    padding: 16px 24px;
    border-bottom: 1px solid var(--color-border);
    color: var(--color-text-main);
    font-size: 14px;
    vertical-align: middle;
}

tbody tr:hover {
    background-color: #f9fafb;
}
```

### 8. Form Elements

```css
.form-group { margin-bottom: 20px; }

.form-label {
    display: block;
    margin-bottom: 8px;
    font-size: 14px;
    font-weight: 500;
    color: #374151;
}

.form-input {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid var(--color-border);
    border-radius: 8px;
    font-family: inherit;
    font-size: 14px;
    transition: border-color 0.2s, box-shadow 0.2s;
}

.form-input:focus {
    outline: none;
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
}
```

### 9. Modal Styles

```css
.modal-overlay {
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(2px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
}

.modal-overlay.open {
    opacity: 1;
    visibility: visible;
}

.modal-content {
    background-color: white;
    border-radius: 12px;
    padding: 32px;
    width: 100%;
    max-width: 500px;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    transform: scale(0.95);
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.modal-overlay.open .modal-content {
    transform: scale(1);
}

.modal-header {
    font-size: 20px;
    font-weight: 700;
    margin-bottom: 24px;
    color: #111827;
}

.modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    margin-top: 32px;
}
```

### 10. Toast & Alerts

```css
.toast {
    position: fixed;
    bottom: 24px;
    right: 24px;
    background-color: #1f2937;
    color: white;
    padding: 12px 24px;
    border-radius: 8px;
    font-size: 14px;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
    transform: translateY(100px);
    opacity: 0;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    z-index: 2000;
    display: flex;
    align-items: center;
    gap: 12px;
}

.toast.show {
    transform: translateY(0);
    opacity: 1;
}

.toast-icon {
    color: var(--color-primary);
}
```

### 11. Badges

```css
.badge {
    padding: 4px 10px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
}

.badge-persen {
    background-color: var(--color-success-light);
    color: var(--color-success-text);
}
```

### 12. Status Indicator

```css
.status-text {
    font-size: 12px;
    font-weight: 500;
    display: inline-flex;
    align-items: center;
    gap: 4px;
}

.status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
}
```

### 13. Responsive Design

```css
@media (max-width: 768px) {
    .search-wrapper { width: 100%; }
    .page-header { flex-direction: column; align-items: flex-start; }
    .btn { width: 100%; }
    .modal-content { padding: 24px; margin: 16px; }
}
```

### 14. Animations

```css
@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}
```

### File Size
- ~9 KB (minified)

### Customization
Edit CSS variables di `:root` untuk mengubah color scheme:

```css
:root {
    --color-primary: #YOUR_COLOR;      /* Change primary color */
    --color-error: #YOUR_ERROR_COLOR;  /* Change error color */
}
```

### Browser Support
- Chrome 90+: ✅
- Firefox 88+: ✅
- Safari 14+: ✅
- Edge 90+: ✅
- IE 11: ❌ (CSS variables tidak support)
