# HTML Folder Documentation (Index 2)

## Deskripsi
Folder ini berisi file `index.html` yang merupakan struktur markup aplikasi manajemen diskon modern. File HTML ini dirancang dengan semantic HTML dan proper Vue 3 integration.

## File: index.html

### Header Section
```html
<head>
    <!-- Meta tags untuk browser compatibility dan responsiveness -->
    <!-- Google Fonts: Inter (weight 400-700) -->
    <!-- Material Symbols Outlined icons -->
    <!-- CSS files: styles.css + material-design-3.css -->
    <!-- Vue 3 global build dari CDN -->
</head>
```

### Body Structure

#### Main App Container
```html
<div id="app">
    <!-- Vue.js akan mount di sini -->
    <!-- Reactive elements dengan v-model, v-for, @click, etc -->
</div>
```

#### Page Header
```html
<header class="page-header">
    <div>
        <h1>Manajemen Diskon</h1>
        <div class="subtitle">Atur promo dan voucher untuk outlet Anda</div>
    </div>
    <button class="btn btn-primary" @click="openModal()">
        <span class="material-symbols-outlined">add</span>
        Tambah Diskon
    </button>
</header>
```

#### Toolbar (Search & Filter)
```html
<div class="toolbar">
    <div class="search-wrapper">
        <span class="material-symbols-outlined icon">search</span>
        <input type="text" v-model="searchQuery" placeholder="...">
    </div>
    
    <div class="filter-wrapper">
        <select v-model="filterOutlet" class="filter-select">
            <option value="all">Semua Outlet</option>
            <option value="Kopi Anak Bangsa">Kopi Anak Bangsa</option>
            <option value="Nutapos Center">Nutapos Center</option>
            <option value="Outlet Jakarta">Outlet Jakarta</option>
        </select>
    </div>
</div>
```

#### Main Card & Table
```html
<main class="card">
    <!-- Loading state -->
    <div v-if="isLoading" style="...">
        <div style="...spinner animation..."></div>
    </div>
    
    <!-- Table -->
    <div v-else class="table-container">
        <table v-if="paginatedDiscounts.length > 0">
            <thead>
                <tr>
                    <th>
                        <input type="checkbox" @change="toggleSelectAll">
                    </th>
                    <th @click="sortBy('nama')" class="sortable">
                        Nama Diskon
                        <span>{{ sortKey === 'nama' ? ... : 'swap_vert' }}</span>
                    </th>
                    <!-- More headers... -->
                </tr>
            </thead>
            <tbody>
                <tr v-for="item in paginatedDiscounts" :key="item._id">
                    <td>
                        <input type="checkbox" v-model="selectedRows">
                    </td>
                    <td>
                        <div>{{ item.nama }}</div>
                        <div class="subtitle">Berakhir: {{ formatDate(...) }}</div>
                    </td>
                    <!-- More cells... -->
                </tr>
            </tbody>
        </table>
        
        <!-- Empty state -->
        <div v-else style="...">
            <span class="material-symbols-outlined">inbox</span>
            <p>Tidak ada data ditemukan.</p>
        </div>
    </div>
</main>
```

#### Modal Dialog
```html
<div class="modal-overlay" :class="{ open: isModalOpen }" @click.self="closeModal">
    <div class="modal-content">
        <div class="modal-header">
            {{ isEditing ? 'Edit Diskon' : 'Tambah Diskon Baru' }}
        </div>
        
        <form @submit.prevent="saveDiscount">
            <!-- Form groups -->
            <div class="form-group">
                <label class="form-label">Nama Diskon</label>
                <input type="text" v-model="form.nama" required>
            </div>
            
            <!-- More form fields... -->
            
            <div class="modal-actions">
                <button type="button" class="btn btn-secondary" @click="closeModal">Batal</button>
                <button type="submit" class="btn btn-primary">
                    {{ isEditing ? 'Simpan Perubahan' : 'Buat Diskon' }}
                </button>
            </div>
        </form>
    </div>
</div>
```

#### Toast Notification
```html
<div class="toast" :class="{ show: toastMessage }">
    <span class="material-symbols-outlined toast-icon">check_circle</span>
    {{ toastMessage }}
</div>
```

### Vue 3 Integration Points

#### Data Binding
```html
v-model="searchQuery"              <!-- Two-way binding -->
:value="item._id"                  <!-- One-way binding (to attribute) -->
{{ item.nama }}                    <!-- Interpolation -->
```

#### Directives
```html
v-for="item in paginatedDiscounts"  <!-- Loop -->
v-if="isLoading"                     <!-- Conditional (remove from DOM) -->
v-show="toastMessage"                <!-- Conditional (hide with display) -->
:key="item._id"                      <!-- Key for list rendering -->
@click="openModal()"                 <!-- Event listener -->
@change="toggleSelectAll"            <!-- Change event -->
@submit.prevent="saveDiscount"       <!-- Prevent default + submit -->
@click.self="closeModal"             <!-- Only trigger on self -->
```

#### Class Binding
```html
:class="{ open: isModalOpen }"       <!-- Conditional class -->
:class="{ active: sortKey === 'nama' }" <!-- Dynamic class -->
:style="{ color: isActive(...) ? '#10b981' : '#9ca3af' }" <!-- Dynamic style -->
```

### Responsive Features
- Meta viewport untuk mobile optimization
- Flexible toolbar dengan flex-wrap
- Table dengan overflow-x auto untuk scroll pada mobile
- Modal dengan responsive padding
- CSS media queries untuk adjustment

### Accessibility Features
- Semantic HTML: form, button, select, input
- Proper label associations
- Keyboard navigation ready (Vue handles)
- ARIA-friendly structure
- Focus management dalam modal

### Material Symbols Icons Used
- `search` - Search icon
- `add` - Add/tambah icon
- `edit` - Edit icon
- `delete` - Delete/hapus icon
- `arrow_upward` - Sort ascending
- `arrow_downward` - Sort descending
- `swap_vert` - Default sort icon
- `inbox` - Empty state icon
- `check_circle` - Success toast icon

### External Dependencies
```html
<!-- Vue 3 Global Build (Production) -->
<script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>

<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700">

<!-- Material Symbols Outlined -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined">

<!-- Local CSS -->
<link rel="stylesheet" href="../css/styles.css">
<link rel="stylesheet" href="../material-design-3/material-design-3.css">

<!-- Local JavaScript -->
<script src="../vuejs/app.js"></script>
```

### File Structure Best Practices
✅ Single responsibility (HTML hanya untuk structure)  
✅ Semantic HTML elements  
✅ Proper nesting dan indentation  
✅ No inline styles (except necessary)  
✅ No inline scripts (external file)  
✅ Proper form structure  
✅ Accessible form labels  
✅ Mobile-first responsive  

### Data Model Expectations
```javascript
// Item structure expected dari API
{
    _id: "ObjectId",
    nama: "Diskon Name",
    tipe: "Persentase|Nominal",
    nilai: 50,
    berlakuSampai: "2025-12-31",
    apiUrl: "https://..."
}
```

### Form Data Model
```javascript
{
    _id: null,                  // Edit mode
    nama: "",                   // Discount name
    tipe: "Persentase",        // Type
    nilai: 0,                  // Value
    berlakuSampai: "",         // Expiry date
    apiUrl: ""                 // API URL
}
```

### Event Flow
```
User Action (click/input/submit)
    ↓
Vue Event Handler (@click, @change, @submit)
    ↓
JavaScript Method (openModal, saveDiscount, etc)
    ↓
API Call (if needed)
    ↓
State Update (v-model binding)
    ↓
Component Re-render
    ↓
UI Update
```

### Performance Considerations
- Efficient rendering dengan Vue 3 reactivity
- Computed properties untuk filtering/sorting
- Event delegation (no individual listeners per row)
- Lazy loading ready (easy to add pagination)
- CSS animations use transform (GPU accelerated)

### Customization Points
1. **Ubah title**: Edit `<title>` tag
2. **Ubah header text**: Edit `<h1>` dan `.subtitle`
3. **Ubah filter options**: Edit `<option>` dalam select
4. **Tambah kolom tabel**: Edit `<th>` dan `<td>`
5. **Ubah form fields**: Edit form inputs dalam modal
6. **Ubah icons**: Replace Material Symbols dengan icon lain

### Browser Compatibility
- Chrome 90+: ✅ Full support
- Firefox 88+: ✅ Full support
- Safari 14+: ✅ Full support
- Edge 90+: ✅ Full support
- Mobile browsers: ✅ Full support (modern versions)

### SEO & Meta Tags
```html
<meta charset="UTF-8">               <!-- Character encoding -->
<meta name="viewport" ...>           <!-- Mobile viewport -->
<title>Manajemen Diskon - Nutapos</title> <!-- Page title -->
```

### Security Notes
- No sensitive data in HTML
- No inline event handlers
- External script untuk logic
- Form validation di Vue layer
- Ready untuk HTTPS
