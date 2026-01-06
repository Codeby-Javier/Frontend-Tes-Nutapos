# VueJS Folder Documentation

## Deskripsi
Folder ini berisi `app.js` yang merupakan logika aplikasi menggunakan Vue 3. File ini handle state management, computed properties, methods untuk CRUD operations, dan API integration.

## File: app.js

### 1. Vue App Setup

#### Options API (Index 1)
```javascript
const { createApp } = Vue;

createApp({
    data() { return { /* state */ } },
    computed: { /* computed properties */ },
    mounted() { /* lifecycle */ },
    methods: { /* methods */ }
}).mount('#app');
```

#### Composition API (Index 2)
```javascript
const { createApp, ref, reactive, computed, onMounted } = Vue;

createApp({
    setup() {
        // State declarations
        // Computed properties
        // Methods
        // Lifecycle hooks
        return { /* expose to template */ }
    }
}).mount('#app');
```

### 2. State Management

#### Index 1 - Options API Data
```javascript
data() {
    return {
        apiUrl: 'https://crudcrud.com/api/.../discounts',
        discounts: [],          // Array of discount objects
        searchQuery: '',        // Search input
        selectAll: false,       // Select all checkbox
        selectedItems: [],      // Selected row IDs
        sortColumn: '',         // Current sort column
        sortDirection: 'asc',   // Sort direction
        showModal: false,       // Modal visibility
        form: {                 // Form data
            namaDiskon: '',
            jenisDiskon: '',
            nilaiDiskon: 0,
            minimalBelanja: 0,
            tanggalMulai: '',
            tanggalBerakhir: '',
            keterangan: '',
            aktif: true
        },
        isEditing: false,       // Edit mode flag
        editId: null,           // ID being edited
        loading: false,         // Loading state
        alert: {                // Alert state
            show: false,
            type: 'success',
            message: ''
        }
    };
}
```

#### Index 2 - Composition API State
```javascript
const discounts = ref([]);
const isLoading = ref(false);
const isModalOpen = ref(false);
const isEditing = ref(false);
const toastMessage = ref('');

const searchQuery = ref('');
const filterOutlet = ref('all');
const sortKey = ref('nama');
const sortOrder = ref('asc');
const selectedRows = ref([]);

const form = reactive({
    _id: null,
    nama: '',
    tipe: 'Persentase',
    nilai: 0,
    berlakuSampai: '',
    apiUrl: ''
});
```

### 3. Computed Properties

#### Filtering & Sorting (Index 1)
```javascript
computed: {
    filteredDiscounts() {
        let filtered = this.discounts;
        
        // Search filtering
        if (this.searchQuery) {
            const query = this.searchQuery.toLowerCase();
            filtered = filtered.filter(d =>
                d.namaDiskon.toLowerCase().includes(query) ||
                d.keterangan?.toLowerCase().includes(query)
            );
        }
        
        // Sorting
        if (this.sortColumn) {
            filtered = [...filtered].sort((a, b) => {
                let aVal = a[this.sortColumn];
                let bVal = b[this.sortColumn];
                
                if (typeof aVal === 'string') {
                    aVal = aVal.toLowerCase();
                    bVal = bVal.toLowerCase();
                }
                
                if (this.sortDirection === 'asc') {
                    return aVal > bVal ? 1 : -1;
                } else {
                    return aVal < bVal ? 1 : -1;
                }
            });
        }
        
        return filtered;
    }
}
```

#### Computed in Setup (Index 2)
```javascript
const paginatedDiscounts = computed(() => {
    // Same filtering logic as above
});

const isAllSelected = computed(() => {
    return paginatedDiscounts.value.length > 0 &&
           selectedRows.value.length === paginatedDiscounts.value.length;
});
```

### 4. Methods - CRUD Operations

#### loadDiscounts (Fetch Data)
```javascript
async loadDiscounts() {
    if (!this.apiUrl) {
        this.showAlert('error', 'Silakan masukkan API URL terlebih dahulu');
        return;
    }
    
    this.loading = true;
    try {
        const response = await fetch(this.apiUrl);
        if (response.ok) {
            this.discounts = await response.json();
        } else {
            throw new Error('Gagal memuat data');
        }
    } catch (error) {
        this.showAlert('error', 'Gagal memuat data: ' + error.message);
    } finally {
        this.loading = false;
    }
}
```

#### createDiscount (POST)
```javascript
async createDiscount() {
    const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(this.form)
    });
    
    if (response.ok) {
        this.showAlert('success', 'Diskon berhasil ditambahkan');
        await this.loadDiscounts();
    } else {
        throw new Error('Gagal menambahkan diskon');
    }
}
```

#### updateDiscount (PUT)
```javascript
async updateDiscount() {
    const response = await fetch(`${this.apiUrl}/${this.editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(this.form)
    });
    
    if (response.ok) {
        this.showAlert('success', 'Diskon berhasil diupdate');
        await this.loadDiscounts();
    } else {
        throw new Error('Gagal mengupdate diskon');
    }
}
```

#### deleteDiscount (DELETE)
```javascript
async deleteDiscount(id) {
    if (!confirm('Apakah Anda yakin ingin menghapus diskon ini?')) {
        return;
    }
    
    this.loading = true;
    try {
        const response = await fetch(`${this.apiUrl}/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            this.showAlert('success', 'Diskon berhasil dihapus');
            await this.loadDiscounts();
        } else {
            throw new Error('Gagal menghapus diskon');
        }
    } catch (error) {
        this.showAlert('error', 'Gagal menghapus diskon: ' + error.message);
    } finally {
        this.loading = false;
    }
}
```

### 5. Methods - UI Interactions

#### Modal Management
```javascript
openModal(diskon = null) {
    if (diskon) {
        this.isEditing = true;
        this.editId = diskon._id;
        this.form = { /* copy diskon data */ };
    } else {
        this.resetForm();
    }
    this.showModal = true;
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

closeModal() {
    this.showModal = false;
    document.body.style.overflow = 'auto';
    setTimeout(() => this.resetForm(), 300); // Wait for animation
}

closeModalOverlay(e) {
    if (e.target.classList.contains('modal-overlay')) {
        this.closeModal();
    }
}
```

#### Form Management
```javascript
resetForm() {
    this.form = {
        namaDiskon: '',
        jenisDiskon: '',
        nilaiDiskon: 0,
        minimalBelanja: 0,
        tanggalMulai: '',
        tanggalBerakhir: '',
        keterangan: '',
        aktif: true
    };
    this.isEditing = false;
    this.editId = null;
}

validateForm() {
    if (!this.form.namaDiskon) {
        this.showAlert('error', 'Nama diskon harus diisi');
        return false;
    }
    
    if (!this.form.jenisDiskon) {
        this.showAlert('error', 'Jenis diskon harus dipilih');
        return false;
    }
    
    if (this.form.nilaiDiskon <= 0) {
        this.showAlert('error', 'Nilai diskon harus lebih dari 0');
        return false;
    }
    
    // Additional validations...
    
    return true;
}

async submitForm() {
    if (!this.validateForm()) return;
    
    this.loading = true;
    try {
        if (this.isEditing) {
            await this.updateDiscount();
        } else {
            await this.createDiscount();
        }
        this.closeModal();
    } catch (error) {
        this.showAlert('error', 'Terjadi kesalahan: ' + error.message);
    } finally {
        this.loading = false;
    }
}
```

#### Table Interactions
```javascript
sortBy(column) {
    if (this.sortColumn === column) {
        this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
        this.sortColumn = column;
        this.sortDirection = 'asc';
    }
}

toggleSelectAll() {
    if (this.selectAll) {
        this.selectedItems = this.filteredDiscounts.map(d => d._id);
    } else {
        this.selectedItems = [];
    }
}

editDiscount(diskon) {
    this.openModal(diskon);
}
```

### 6. Methods - Utilities

#### Alerts & Notifications
```javascript
showAlert(type, message) {
    this.alert = {
        show: true,
        type: type,
        message: message
    };
    
    setTimeout(() => {
        this.alert.show = false;
    }, 5000); // Auto hide after 5 seconds
}

showToast(msg) {
    this.toastMessage = msg;
    setTimeout(() => {
        this.toastMessage = '';
    }, 3000); // Auto hide after 3 seconds
}
```

#### Formatters
```javascript
formatNumber(num) {
    return new Intl.NumberFormat('id-ID').format(num);
}

formatDate(dateString) {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
}

formatDisplayValue(item) {
    if (item.tipe === 'Persentase') {
        return item.nilai + '%';
    }
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(item.nilai);
}

isActive(dateString) {
    return new Date(dateString) >= new Date().setHours(0, 0, 0, 0);
}
```

### 7. Lifecycle Hooks

#### Mounted
```javascript
mounted() {
    this.loadDiscounts();
}

// Composition API
onMounted(() => {
    fetchDiscounts();
});
```
- Automatically load data when component is mounted
- Can be empty if API is called manually

### 8. Data Flow

```
Template Input
    ↓
v-model ↔ Data State
    ↓
Methods (User Actions)
    ↓
API Calls (Fetch)
    ↓
Update State
    ↓
Computed Properties (Filter/Sort)
    ↓
Template Re-render
    ↓
User sees changes
```

### 9. API Configuration

#### Index 1
```javascript
apiUrl: 'https://crudcrud.com/api/ae31a605cf4d48ecac6fc9ad3e64efc1/discounts'
```

#### Index 2
```javascript
const API_KEY = 'ae31a605cf4d48ecac6fc9ad3e64efc1';
const BASE_URL = `https://crudcrud.com/api/${API_KEY}/diskon`;
```

### 10. Error Handling

```javascript
try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Network response error');
    const data = await response.json();
    // Process data
} catch (error) {
    this.showAlert('error', 'Error message: ' + error.message);
    console.error(error); // For debugging
} finally {
    this.loading = false; // Always reset loading state
}
```

### File Size
- Index 1: ~7 KB (minified)
- Index 2: ~6 KB (minified)

### Performance Considerations
✅ Efficient re-rendering dengan Vue reactivity  
✅ Computed properties untuk caching  
✅ Event delegation untuk large lists  
✅ Proper cleanup dalam lifecycle  
✅ Minimal API calls  

### Debugging Tips
1. Use Vue DevTools browser extension
2. Add console.log() untuk track state changes
3. Check Network tab untuk monitor API calls
4. Use browser's input validation before API call
5. Always wrap async/await dalam try-catch

### Common Issues & Solutions

**Issue: Modal tidak close**
- Check closeModal() dipanggil
- Check overflow style reset di closeModal()

**Issue: Data tidak load**
- Verify API URL benar
- Check CORS settings
- Check network response status

**Issue: Sorting tidak work**
- Check sortBy() method logic
- Verify sortColumn dan sortDirection state
- Check computed property implementation

**Issue: Form validation tidak triggered**
- Ensure validateForm() dipanggil sebelum submit
- Check conditional rendering di template
