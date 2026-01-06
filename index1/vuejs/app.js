const { createApp } = Vue;

createApp({
    data() {
        return {
            apiUrl: 'https://crudcrud.com/api/ae31a605cf4d48ecac6fc9ad3e64efc1/discounts',
            discounts: [],
            searchQuery: '',
            selectAll: false,
            selectedItems: [],
            sortColumn: '',
            sortDirection: 'asc',
            showModal: false,
            form: {
                namaDiskon: '',
                jenisDiskon: '',
                nilaiDiskon: 0,
                minimalBelanja: 0,
                tanggalMulai: '',
                tanggalBerakhir: '',
                keterangan: '',
                aktif: true
            },
            isEditing: false,
            editId: null,
            loading: false,
            alert: {
                show: false,
                type: 'success',
                message: ''
            }
        };
    },
    computed: {
        filteredDiscounts() {
            let filtered = this.discounts;

            if (this.searchQuery) {
                const query = this.searchQuery.toLowerCase();
                filtered = filtered.filter(diskon =>
                    diskon.namaDiskon.toLowerCase().includes(query) ||
                    (diskon.keterangan && diskon.keterangan.toLowerCase().includes(query))
                );
            }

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
    },
    mounted() {
        this.loadDiscounts();
    },
    methods: {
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
        },
        openModal(diskon = null) {
            if (diskon) {
                this.isEditing = true;
                this.editId = diskon._id;
                this.form = {
                    namaDiskon: diskon.namaDiskon,
                    jenisDiskon: diskon.jenisDiskon,
                    nilaiDiskon: diskon.nilaiDiskon,
                    minimalBelanja: diskon.minimalBelanja || 0,
                    tanggalMulai: diskon.tanggalMulai,
                    tanggalBerakhir: diskon.tanggalBerakhir,
                    keterangan: diskon.keterangan || '',
                    aktif: diskon.aktif !== undefined ? diskon.aktif : true
                };
            } else {
                this.resetForm();
            }

            this.showModal = true;
            document.body.style.overflow = 'hidden';
        },
        closeModal() {
            this.showModal = false;
            document.body.style.overflow = 'auto';
            setTimeout(() => {
                this.resetForm();
            }, 300);
        },
        closeModalOverlay(e) {
            if (e.target.classList.contains('modal-overlay')) {
                this.closeModal();
            }
        },
        async submitForm() {
            if (!this.validateForm()) {
                return;
            }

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
        },
        async createDiscount() {
            const response = await fetch(this.apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(this.form)
            });

            if (response.ok) {
                this.showAlert('success', 'Diskon berhasil ditambahkan');
                await this.loadDiscounts();
            } else {
                throw new Error('Gagal menambahkan diskon');
            }
        },
        async updateDiscount() {
            const response = await fetch(`${this.apiUrl}/${this.editId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(this.form)
            });

            if (response.ok) {
                this.showAlert('success', 'Diskon berhasil diupdate');
                await this.loadDiscounts();
            } else {
                throw new Error('Gagal mengupdate diskon');
            }
        },
        editDiscount(diskon) {
            this.openModal(diskon);
        },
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
        },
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
        },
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

            if (!this.form.tanggalMulai || !this.form.tanggalBerakhir) {
                this.showAlert('error', 'Tanggal mulai dan berakhir harus diisi');
                return false;
            }

            if (this.form.tanggalBerakhir < this.form.tanggalMulai) {
                this.showAlert('error', 'Tanggal berakhir tidak boleh lebih awal dari tanggal mulai');
                return false;
            }

            return true;
        },
        sortBy(column) {
            if (this.sortColumn === column) {
                this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
            } else {
                this.sortColumn = column;
                this.sortDirection = 'asc';
            }
        },
        toggleSelectAll() {
            if (this.selectAll) {
                this.selectedItems = this.filteredDiscounts.map(d => d._id);
            } else {
                this.selectedItems = [];
            }
        },
        showAlert(type, message) {
            this.alert = {
                show: true,
                type: type,
                message: message
            };

            setTimeout(() => {
                this.alert.show = false;
            }, 5000);
        },
        formatNumber(num) {
            return new Intl.NumberFormat('id-ID').format(num);
        }
    }
}).mount('#app');
