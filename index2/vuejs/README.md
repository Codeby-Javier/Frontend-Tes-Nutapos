# VueJS Folder Documentation (Index 2)

## Deskripsi
Folder ini berisi `app.js` yang merupakan logika aplikasi menggunakan Vue 3 Composition API. File ini handle state management, computed properties, dan methods untuk CRUD operations.

## File: app.js

### 1. Vue 3 Composition API Setup

```javascript
const { createApp, ref, reactive, computed, onMounted } = Vue;

createApp({
    setup() {
        // State
        // Computed properties
        // Methods
        // Lifecycle hooks
        
        return {
            // Expose to template
        };
    }
}).mount('#app');
```

### 2. Configuration

```javascript
const API_KEY = 'ae31a605cf4d48ecac6fc9ad3e64efc1';
const BASE_URL = `https://crudcrud.com/api/${API_KEY}/diskon`;
```

### 3. State Management

#### Reactive State (ref)
```javascript
const discounts = ref([]);           // Array of discount objects
const isLoading = ref(false);        // Loading state
const isModalOpen = ref(false);      // Modal visibility
const isEditing = ref(false);        // Edit mode flag
const toastMessage = ref('');        // Toast notification
const searchQuery = ref('');         // Search input
const filterOutlet = ref('all');     // Filter selection
const sortKey = ref('nama');         // Current sort column
const sortOrder = ref('asc');        // Sort direction
const selectedRows = ref([]);        // Selected row IDs
```

#### Reactive State (reactive)
```javascript
const form = reactive({
    _id: null,                       // Edit mode ID
    nama: '',                        // Discount name
    tipe: 'Persentase',             // Type (Persentase/Nominal)
    nilai: 0,                        // Value
    berlakuSampai: '',               // Expiry date
    apiUrl: ''                       // API URL
});
```

### 4. Computed Properties

#### Filtered & Sorted Data
```javascript
const paginatedDiscounts = computed(() => {
    let data = [...discounts.value];
    
    // Search filtering
    if (searchQuery.value) {
        const lower = searchQuery.value.toLowerCase();
        data = data.filter(item =>
            item.nama.toLowerCase().includes(lower)
        );
    }
    
    // Sorting
    if (sortKey.value) {
        data.sort((a, b) => {
            let valA = a[sortKey.value];
            let valB = b[sortKey.value];
            
            if (typeof valA === 'string') {
                valA = valA.toLowerCase();
                valB = valB.toLowerCase();
            }
            
            if (valA < valB) return sortOrder.value === 'asc' ? -1 : 1;
            if (valA > valB) return sortOrder.value === 'asc' ? 1 : -1;
            return 0;
        });
    }
    
    return data;
});

#### Select All State
const isAllSelected = computed(() => {
    return paginatedDiscounts.value.length > 0 &&
           selectedRows.value.length === paginatedDiscounts.value.length;
});
```

### 5. Methods - Data Fetching

```javascript
const fetchDiscounts = async () => {
    isLoading.value = true;
    try {
        const response = await fetch(BASE_URL);
        if (!response.ok) throw new Error('Gagal mengambil data');
        const data = await response.json();
        discounts.value = data;
    } catch (error) {
        showToast('Gagal memuat data');
        console.error(error);
    } finally {
        isLoading.value = false;
    }
};
```

### 6. Methods - CRUD Operations

#### Create (POST)
```javascript
const saveDiscount = async () => {
    try {
        const payload = { ...form };
        delete payload._id;
        
        if (isEditing.value) {
            // Update
            await fetch(`${BASE_URL}/${form._id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            showToast('Diskon berhasil diperbarui');
        } else {
            // Create
            await fetch(BASE_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            showToast('Diskon berhasil ditambahkan');
        }
        closeModal();
        fetchDiscounts();
    } catch (error) {
        showToast('Terjadi kesalahan saat menyimpan');
        console.error(error);
    }
};
```

#### Delete (DELETE)
```javascript
const deleteItem = async (id) => {
    if (!confirm('Hapus diskon ini secara permanen?')) return;
    
    try {
        await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
        showToast('Diskon dihapus');
        selectedRows.value = selectedRows.value.filter(rowId => rowId !== id);
        fetchDiscounts();
    } catch (error) {
        showToast('Gagal menghapus data');
    }
};
```

### 7. Methods - Modal Management

```javascript
const openModal = () => {
    isEditing.value = false;
    resetForm();
    isModalOpen.value = true;
};

const editItem = (item) => {
    isEditing.value = true;
    Object.assign(form, item);
    isModalOpen.value = true;
};

const closeModal = () => {
    isModalOpen.value = false;
};

const resetForm = () => {
    form._id = null;
    form.nama = '';
    form.tipe = 'Persentase';
    form.nilai = 0;
    form.berlakuSampai = '';
    form.apiUrl = '';
};
```

### 8. Methods - Table Interactions

```javascript
const sortBy = (key) => {
    if (sortKey.value === key) {
        sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc';
    } else {
        sortKey.value = key;
        sortOrder.value = 'asc';
    }
};

const toggleSelectAll = () => {
    if (isAllSelected.value) {
        selectedRows.value = [];
    } else {
        selectedRows.value = paginatedDiscounts.value.map(d => d._id);
    }
};
```

### 9. Methods - Utilities

```javascript
const showToast = (msg) => {
    toastMessage.value = msg;
    setTimeout(() => {
        toastMessage.value = '';
    }, 3000);
};

const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
};

const formatDisplayValue = (item) => {
    if (item.tipe === 'Persentase') return item.nilai + '%';
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(item.nilai);
};

const isActive = (dateString) => {
    return new Date(dateString) >= new Date().setHours(0, 0, 0, 0);
};
```

### 10. Lifecycle Hooks

```javascript
onMounted(() => {
    fetchDiscounts();
});
```

Auto-load data when component mounted.

### 11. Data Flow Diagram

```
Template (HTML)
    ↓
v-model/Event Binding
    ↓
Reactive State (ref/reactive)
    ↓
Methods (user actions)
    ↓
API Calls (Fetch)
    ↓
State Update
    ↓
Computed Properties (recompute)
    ↓
Template Re-render
    ↓
User sees changes
```

### 12. API Integration

#### Request/Response Pattern
```javascript
// Fetch
const response = await fetch(url, {
    method: 'GET|POST|PUT|DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)  // For POST/PUT
});

// Response
const data = await response.json();

// Error handling
if (!response.ok) throw new Error('Error message');
```

### 13. State Patterns

#### Composition API vs Options API
```javascript
// Composition API (Index 2)
const count = ref(0);
const doubleCount = computed(() => count.value * 2);

// vs Options API (Index 1)
data() { return { count: 0 }; },
computed: { doubleCount() { return this.count * 2; } }
```

### 14. Component Return

```javascript
return {
    // State
    discounts, isLoading, isModalOpen, isEditing, toastMessage,
    form, 
    
    // Methods
    saveDiscount, deleteItem, openModal, editItem, closeModal,
    formatDate, formatDisplayValue, isActive,
    
    // Search/Sort/Filter
    searchQuery, filterOutlet, sortKey, sortOrder, selectedRows,
    paginatedDiscounts, isAllSelected, sortBy, toggleSelectAll
};
```

### File Size
- ~6 KB (minified)

### Performance Considerations
✅ Efficient computed property caching  
✅ Minimal API calls  
✅ Proper array filtering  
✅ Event delegation  
✅ Lifecycle cleanup (handled automatically)  

### Debugging Tips
1. Use Vue DevTools extension
2. Add console.log() untuk state tracking
3. Check Network tab untuk API calls
4. Use debugger keyword untuk breakpoints
5. Inspect component state di Vue DevTools

### Common Issues

**Issue**: Data tidak load
- Check API URL benar
- Check CORS settings
- Verify response format (should be array)

**Issue**: Modal tidak close
- Check closeModal() dipanggil
- Check isModalOpen state

**Issue**: Sorting tidak work
- Verify sortBy() method
- Check sortKey dan sortOrder
- Verify computed property update

**Issue**: Toast tidak show
- Check showToast() dipanggil
- Check CSS class ".show" applied
- Check z-index not hidden

### Advantages of Composition API
✅ Better code organization  
✅ Reusable logic  
✅ Better TypeScript support  
✅ Easier to test  
✅ More flexible composition  

### Comparing to Index 1 (Options API)
| Aspek | Composition API | Options API |
|-------|-----------------|-------------|
| Setup | setup() function | data(), methods, computed |
| State | ref(), reactive() | this.property |
| Lifecycle | onMounted() | mounted() |
| Computed | computed() | computed object |
| Methods | arrow functions | method names |
| Organization | by feature | by type |

### Best Practices Implemented
✅ Proper error handling  
✅ Loading states  
✅ User feedback (toast)  
✅ Form validation ready  
✅ Efficient data filtering  
✅ Clean code structure  
✅ Reusable methods  
✅ Proper async/await  
