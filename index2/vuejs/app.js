const { createApp, ref, reactive, computed, onMounted } = Vue;

createApp({
    setup() {
        // --- CONFIGURATION ---
        const API_KEY = 'ae31a605cf4d48ecac6fc9ad3e64efc1';
        const BASE_URL = `https://crudcrud.com/api/${API_KEY}/diskon`;

        // --- STATE ---
        const discounts = ref([]);
        const isLoading = ref(false);
        const isModalOpen = ref(false);
        const isEditing = ref(false);
        const toastMessage = ref('');
        
        // Search & Sort & Filter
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

        // --- COMPUTED (FILTERING & SORTING) ---
        const paginatedDiscounts = computed(() => {
            let data = [...discounts.value];

            // 1. Search
            if (searchQuery.value) {
                const lower = searchQuery.value.toLowerCase();
                data = data.filter(item => 
                    item.nama.toLowerCase().includes(lower)
                );
            }

            // 2. Sort
            if (sortKey.value) {
                data.sort((a, b) => {
                    let valA = a[sortKey.value];
                    let valB = b[sortKey.value];
                    
                    if (typeof valA === 'string') valA = valA.toLowerCase();
                    if (typeof valB === 'string') valB = valB.toLowerCase();

                    if (valA < valB) return sortOrder.value === 'asc' ? -1 : 1;
                    if (valA > valB) return sortOrder.value === 'asc' ? 1 : -1;
                    return 0;
                });
            }

            return data;
        });

        const isAllSelected = computed(() => {
            return paginatedDiscounts.value.length > 0 && 
                   selectedRows.value.length === paginatedDiscounts.value.length;
        });

        // --- METHODS ---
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

        const saveDiscount = async () => {
            try {
                const payload = { ...form };
                delete payload._id;

                if (isEditing.value) {
                    await fetch(`${BASE_URL}/${form._id}`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });
                    showToast('Diskon berhasil diperbarui');
                } else {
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

        const deleteItem = async (id) => {
            if(!confirm('Hapus diskon ini secara permanen?')) return;
            try {
                await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
                showToast('Diskon dihapus');
                // Remove from local selection if present
                selectedRows.value = selectedRows.value.filter(rowId => rowId !== id);
                fetchDiscounts();
            } catch (error) {
                showToast('Gagal menghapus data');
            }
        };

        // Modal Logic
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

        // Checkbox Logic
        const toggleSelectAll = () => {
            if (isAllSelected.value) {
                selectedRows.value = [];
            } else {
                selectedRows.value = paginatedDiscounts.value.map(d => d._id);
            }
        };

        // Sort Logic
        const sortBy = (key) => {
            if (sortKey.value === key) {
                sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc';
            } else {
                sortKey.value = key;
                sortOrder.value = 'asc';
            }
        };

        // Helpers
        const showToast = (msg) => {
            toastMessage.value = msg;
            setTimeout(() => { toastMessage.value = ''; }, 3000);
        };

        const formatDate = (dateString) => {
            if (!dateString) return '-';
            return new Date(dateString).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
        };

        const formatDisplayValue = (item) => {
            if (item.tipe === 'Persentase') return item.nilai + '%';
            return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(item.nilai);
        };
        
        const isActive = (dateString) => {
            return new Date(dateString) >= new Date().setHours(0,0,0,0);
        };

        onMounted(() => {
            fetchDiscounts();
        });

        return {
            discounts, isLoading, isModalOpen, isEditing, toastMessage,
            form, saveDiscount, deleteItem, openModal, editItem, closeModal,
            formatDate, formatDisplayValue, isActive,
            // Search/Sort/Filter
            searchQuery, filterOutlet, sortKey, sortOrder, selectedRows,
            paginatedDiscounts, isAllSelected, sortBy, toggleSelectAll
        };
    }
}).mount('#app');
