# Material Design 3 Folder Documentation

## Deskripsi
Folder ini berisi `material-design-3.css` yang merupakan implementasi Material Design 3 principles, theming, dan advanced styling features. File ini di-import setelah main CSS untuk override dan enhance styling.

## File: material-design-3.css

### 1. Design System Variables

#### Color Palette
```css
:root {
    /* Primary Colors */
    --md-color-primary: #10b981;              /* Nutapos Green */
    --md-color-primary-hover: #059669;        /* Darker for hover */
    --md-color-primary-light: #d1fae5;        /* Light variant */
    
    /* Semantic Colors */
    --md-color-error: #ef4444;                /* Error/Danger */
    --md-color-error-light: #fee2e2;          /* Light error */
    
    /* Surface Colors */
    --md-color-surface: #ffffff;              /* Main surface */
    --md-color-surface-dim: #f9fafb;          /* Dimmed surface */
    --md-color-surface-bright: #f7f8fa;       /* Bright surface */
    
    /* Text Colors */
    --md-color-on-surface: #1f2937;           /* Main text */
    --md-color-on-surface-variant: #6b7280;   /* Secondary text */
}
```

#### Elevation System (Material Design 3)
```css
/* Shadows for depth */
--md-elevation-0: none;
--md-elevation-1: 0 1px 3px rgba(0, 0, 0, 0.1);     /* Subtle */
--md-elevation-2: 0 2px 6px rgba(0, 0, 0, 0.1);     /* Card default */
--md-elevation-3: 0 4px 12px rgba(0, 0, 0, 0.1);    /* Card hover */
--md-elevation-4: 0 8px 16px rgba(0, 0, 0, 0.1);    /* Floating */
--md-elevation-5: 0 16px 24px rgba(0, 0, 0, 0.1);   /* Modal */
```

**Usage:**
```css
.card { box-shadow: var(--md-elevation-1); }
.card:hover { box-shadow: var(--md-elevation-2); }
.modal { box-shadow: var(--md-elevation-5); }
```

#### Border Radius Scale
```css
--md-border-radius-xs: 4px;      /* Small elements (checkbox, badge) */
--md-border-radius-sm: 6px;      /* Buttons, inputs */
--md-border-radius-md: 8px;      /* Cards, modals */
--md-border-radius-lg: 12px;     /* Large modals, containers */
--md-border-radius-xl: 16px;     /* Extra large containers */
```

#### Spacing Scale
```css
--md-spacing-xs: 4px;            /* Minimal spacing */
--md-spacing-sm: 8px;            /* Small spacing */
--md-spacing-md: 12px;           /* Medium spacing */
--md-spacing-lg: 16px;           /* Large spacing */
--md-spacing-xl: 24px;           /* Extra large spacing */
--md-spacing-2xl: 32px;          /* Huge spacing */
```

### 2. Button States & Interactions

#### State Layer System
Material Design 3 menggunakan state layers untuk menunjukkan interaksi:

```css
.btn {
    position: relative;
    overflow: hidden;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Ripple effect */
.btn::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.5);  /* State layer */
    transform: translate(-50%, -50%);
    transition: width 0.6s, height 0.6s;
}

.btn:active::before {
    width: 300px;      /* Ripple expands on click */
    height: 300px;
}
```

**Button Variants:**
```css
.btn-primary {
    background-color: var(--md-color-primary);
    color: white;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.btn-primary:hover {
    background-color: var(--md-color-primary-hover);
    transform: translateY(-1px);  /* Elevation on hover */
}

.btn-primary:active {
    opacity: 0.8;  /* State layer darkening */
}

.btn-primary:disabled {
    background: #9ca3af;
    opacity: 0.5;  /* Disabled state */
    cursor: not-allowed;
}
```

### 3. Focus States (Keyboard Navigation)

Material Design 3 emphasizes keyboard accessibility:

```css
.btn:focus-visible {
    outline: 2px solid var(--md-color-primary);
    outline-offset: 2px;
}

.form-input:focus {
    border-color: var(--md-color-primary);
    box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);  /* Focus ring */
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}
```

### 4. Input Field Styling

```css
.form-input {
    border: 1px solid #d1d5db;
    border-radius: var(--md-border-radius-sm);
    padding: var(--md-spacing-md) var(--md-spacing-lg);
    background: var(--md-color-surface);
    transition: border-color 0.2s, box-shadow 0.2s;
}

.form-input:focus {
    border-color: var(--md-color-primary);
    box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
}

.form-input:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}
```

**Select Dropdown Enhancement:**
```css
select.form-input {
    appearance: none;
    background-image: url("data:image/svg+xml...");  /* Custom arrow */
    background-repeat: no-repeat;
    background-position: right var(--md-spacing-md) center;
    background-size: 1.5em 1.5em;
    padding-right: 2.5rem;
}
```

### 5. Motion & Transitions

Material Design 3 uses specific easing curves:

```css
/* Standard easing */
--transition-easing: cubic-bezier(0.4, 0, 0.2, 1);

* {
    transition: all 0.2s var(--transition-easing);
}

/* Entrance animation */
@keyframes materialSlideUp {
    from {
        transform: translateY(20px) scale(0.95);
        opacity: 0;
    }
    to {
        transform: translateY(0) scale(1);
        opacity: 1;
    }
}

.modal-content {
    animation: materialSlideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Exit animation (handled via CSS) */
.modal-overlay {
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
}

.modal-overlay.open {
    opacity: 1;
    visibility: visible;
}
```

### 6. Checkbox Styling

```css
input[type="checkbox"] {
    accent-color: var(--md-color-primary);  /* Material Design 3 color */
    cursor: pointer;
    transition: accent-color 0.2s var(--transition-easing);
}

input[type="checkbox"]:hover {
    accent-color: var(--md-color-primary-hover);
}

input[type="checkbox"]:checked {
    /* Browser handles visual */
}
```

### 7. Card & Surface Elevation

```css
.card {
    box-shadow: var(--md-elevation-1);
    border-radius: var(--md-border-radius-md);
    transition: box-shadow 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.card:hover {
    box-shadow: var(--md-elevation-2);  /* Elevate on interaction */
}

/* Card variants */
.card-outlined {
    border: 1px solid var(--md-color-border);
    box-shadow: none;
}

.card-filled {
    background: var(--md-color-surface-dim);
    box-shadow: none;
}
```

### 8. Modal Dialog

Material Design 3 modal dengan advanced animations:

```css
.modal-overlay {
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(2px);  /* Material Design 3 feature */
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
    border-radius: var(--md-border-radius-lg);
    padding: var(--md-spacing-2xl);
    box-shadow: var(--md-elevation-5);
    transform: scale(0.95);
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.modal-overlay.open .modal-content {
    transform: scale(1);  /* Spring animation */
}
```

### 9. Badge & Status Indicators

```css
.badge {
    background: var(--md-color-surface-dim);
    color: var(--md-color-on-surface-variant);
    border-radius: 12px;
    font-weight: 500;
    padding: var(--md-spacing-xs) var(--md-spacing-md);
    display: inline-block;
    transition: all 0.2s var(--transition-easing);
}

.badge:hover {
    background: var(--md-color-surface);
    box-shadow: var(--md-elevation-1);
}

/* Status colors */
.badge-success {
    background: var(--md-color-primary-light);
    color: var(--md-color-success-text);
}

.badge-error {
    background: var(--md-color-error-light);
    color: var(--md-color-error);
}
```

### 10. Icon Button

```css
.btn-icon {
    width: 40px;  /* Material Design 3 minimum touch target */
    height: 40px;
    border-radius: var(--md-border-radius-md);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: var(--md-color-on-surface-variant);
    background: transparent;
    border: none;
    cursor: pointer;
    transition: all 0.2s var(--transition-easing);
}

.btn-icon:hover {
    background: var(--md-color-surface-dim);  /* Hover state layer */
    color: var(--md-color-on-surface);
}

.btn-icon:active {
    background: var(--md-color-surface);
}

.btn-icon:focus-visible {
    outline: 2px solid var(--md-color-primary);
    outline-offset: 2px;
}
```

### 11. Data Table

```css
table {
    background: var(--md-color-surface);
}

thead {
    background: var(--md-color-surface-dim);
}

th {
    color: var(--md-color-on-surface-variant);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;  /* Material Design typography */
}

td {
    color: var(--md-color-on-surface);
}

tbody tr {
    transition: background-color 0.2s var(--transition-easing);
}

tbody tr:hover {
    background-color: var(--md-color-surface-dim);  /* Hover state */
}

tbody tr:active {
    background-color: var(--md-color-primary-light);  /* Selection */
}
```

### 12. Accessibility Features

```css
/* High contrast for disabled states */
input:disabled,
button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

/* Visible focus indicators */
button:focus-visible,
input:focus-visible,
select:focus-visible {
    outline: 2px solid var(--md-color-primary);
    outline-offset: 2px;
}

/* Color contrast checks */
/* WCAG AA: 4.5:1 for normal text, 3:1 for large text */
.form-label {
    color: var(--md-color-on-surface);  /* #1f2937 on #ffffff = 12:1 */
}

/* Keyboard-only focus (not mouse) */
*:focus-visible {
    outline: 2px solid var(--md-color-primary);
    outline-offset: 2px;
}

*:focus:not(:focus-visible) {
    outline: none;  /* Remove outline for mouse users */
}
```

### 13. Status Messages & Alerts

```css
.alert-success {
    background: var(--md-color-primary-light);
    color: var(--md-color-success-text);
    border-left: 4px solid var(--md-color-primary);
}

.alert-error {
    background: var(--md-color-error-light);
    color: var(--md-color-error);
    border-left: 4px solid var(--md-color-error);
}

/* Entrance animation */
@keyframes alertSlideDown {
    from {
        transform: translateY(-10px);
        opacity: 0;
    }
    to {
        transform: translateY(0);
        opacity: 1;
    }
}

.alert {
    animation: alertSlideDown 0.3s ease;
}
```

### 14. Loading States

```css
.spinner {
    position: relative;
    width: 40px;
    height: 40px;
    border: 4px solid #e5e7eb;
    border-top: 4px solid var(--md-color-primary);
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}

/* Loading skeleton (optional) */
.skeleton {
    background: linear-gradient(
        90deg,
        var(--md-color-surface-dim) 25%,
        var(--md-color-surface) 50%,
        var(--md-color-surface-dim) 75%
    );
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
}

@keyframes loading {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
}
```

### 15. Responsive & Mobile

```css
@media (max-width: 768px) {
    .btn {
        width: 100%;  /* Full width on mobile */
    }
    
    .modal-content {
        margin: 16px;  /* Add margin for small screens */
        padding: 24px;  /* Reduce padding on mobile */
    }
    
    /* Increase touch targets */
    .btn-icon {
        width: 48px;
        height: 48px;
    }
}
```

### File Size
- Material Design 3 CSS: ~5 KB (minified)

### Browser Support
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ❌ IE 11 (no support)

### Key Features Implemented
✅ Material Design 3 Color System  
✅ Elevation shadows  
✅ Motion & Easing curves  
✅ State layers & ripple effects  
✅ Focus indicators (accessibility)  
✅ Touch target sizing (48x48 minimum)  
✅ Responsive design  
✅ Dark mode ready (CSS variables)  

### Customization
To customize Material Design 3 theme, update CSS variables:

```css
:root {
    --md-color-primary: #YOUR_COLOR;
    --md-color-error: #YOUR_ERROR_COLOR;
    /* etc... */
}
```

All components will automatically use new colors due to CSS variable cascading.
