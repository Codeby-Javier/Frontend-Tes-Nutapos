# HTML Folder Documentation

## Deskripsi
Folder ini berisi file `index.html` yang merupakan struktur markup (skeleton) aplikasi. File HTML ini dirancang untuk me-reference file CSS dan JavaScript dari folder terpisah.

## File: index.html

### Header Section
```html
<head>
    <!-- Meta tags untuk browser compatibility -->
    <!-- External fonts: Google Fonts (Inter) -->
    <!-- External icons: Material Icons / Material Symbols -->
    <!-- CSS references: styles.css, material-design-3.css -->
    <!-- Vue 3 CDN script -->
</head>
```

### Body Structure
```html
<body>
    <div id="app">
        <!-- Vue app root element -->
        
        <!-- Main container dengan berbagai sections: -->
        - API URL section (Index 1 only)
        - Alert/notification area
        - Page header dengan title dan buttons
        - Card dengan toolbar (search/filter)
        - Table dengan data rows
        - Modal overlay untuk form
        - Toast notification (Index 2)
    </div>
    
    <!-- Vue 3 global build dari CDN -->
    <!-- Reference ke vuejs/app.js -->
</body>
```

### Key Components

#### 1. Search Box
- Position: relative dengan icon absolut
- Input dengan placeholder dan v-model binding
- Material Icons untuk search indicator

#### 2. Filter Dropdown
- Select element dengan Material Icons
- Dynamic options untuk outlet filtering
- Digunakan di Index 2

#### 3. Table Structure
```html
<table>
    <thead>
        <tr>
            <th> <!-- Checkbox untuk select all -->
            <th> <!-- Sortable columns dengan click handler -->
    <tbody>
        <tr> <!-- Row data dengan v-for loop -->
            <td> <!-- Cell dengan conditional rendering -->
```

#### 4. Modal Form
- Overlay dengan click-self untuk close
- Modal content dengan header, body, footer
- Form elements: input, select, textarea
- Buttons: Cancel, Submit

#### 5. Alert/Toast
- Fixed positioning
- Dynamic classes berdasarkan type (success/error)
- Animation untuk slide/fade in/out

### Vue Integration Points
- `v-model` untuk two-way data binding
- `v-for` untuk looping data
- `v-if/v-show` untuk conditional rendering
- `@click`, `@change`, `@submit` untuk event handling
- `:class`, `:style` untuk dynamic styling
- `{{ }}` untuk interpolation

### Responsive Design
- Meta viewport tag untuk mobile optimization
- CSS media queries di stylesheet
- Flexible grid layout untuk table
- Flexbox untuk toolbar

### Accessibility Features
- Semantic HTML (form, button, select)
- Proper label associations
- ARIA-friendly structure
- Keyboard navigation support (Vue handled)

### External Dependencies
- **Vue 3 Global Build**: `https://unpkg.com/vue@3/dist/vue.global.js`
- **Google Fonts - Inter**: `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700`
- **Material Icons**: `https://fonts.googleapis.com/icon?family=Material+Icons`
- **Material Symbols**: `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined`

### File Size
- Index 1: ~12 KB (minified)
- Index 2: ~14 KB (minified)

### Best Practices Implemented
✅ Semantic HTML  
✅ Proper nesting  
✅ No inline styles (except necessary ones)  
✅ Accessible form labels  
✅ Mobile-first responsive design  
✅ Keyboard navigation ready  
✅ Clean structure dan easy to maintain  

### Customization Points
1. **Change Title**: Edit `<title>` tag
2. **Change Colors**: Edit CSS variables dalam stylesheet
3. **Add New Columns**: Edit `<th>` dan `<td>` dalam table
4. **Modify Form Fields**: Edit inputs dalam modal
5. **Change Icons**: Replace Material Icons dengan icon set lain

### Performance Notes
- CDN untuk libraries (Vue, Fonts, Icons)
- Single HTML file - no additional asset files needed
- Async/defer tidak digunakan (Vue mounting setelah DOM ready)
- CSS minified dalam separate file
- Responsive images ready (tidak ada images di project ini)

### Browser Compatibility
- Chrome 90+: ✅ Full support
- Firefox 88+: ✅ Full support
- Safari 14+: ✅ Full support
- Edge 90+: ✅ Full support
- IE 11: ❌ Not supported (ES6+ required)
