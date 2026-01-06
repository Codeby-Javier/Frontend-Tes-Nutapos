# Index 1 - Daftar Diskon

## Overview
Aplikasi manajemen diskon dengan UI yang compact dan minimalis. Menggunakan Material Icons dan styling yang clean.

## Struktur File
```
index1/
├── html/
│   └── index.html          # Entry point aplikasi
├── css/
│   └── styles.css          # Styling utama
├── vuejs/
│   └── app.js              # Logika Vue 3
└── material-design-3/
    └── material-design-3.css # Material Design theme
```

## Fitur Utama
- ✅ API URL dinamis (dapat diatur di UI)
- ✅ CRUD operations (Create, Read, Update, Delete)
- ✅ Search by nama diskon atau keterangan
- ✅ Sort by nama diskon atau nilai diskon
- ✅ Multi-select dengan checkbox
- ✅ Form validation
- ✅ Alert notifications (success/error)
- ✅ Responsive design (mobile, tablet, desktop)

## Form Fields
- **Nama Diskon**: Text input (required)
- **Jenis Diskon**: Select (Persentase/Nominal) (required)
- **Nilai Diskon**: Number input (required)
- **Minimal Belanja**: Number input (optional)
- **Tanggal Mulai**: Date picker (required)
- **Tanggal Berakhir**: Date picker (required)
- **Keterangan**: Textarea (optional)
- **Aktif**: Checkbox (default: true)

## Cara Menggunakan
1. Buka `html/index.html` di browser
2. Masukkan API URL CRUDCRUD (default: `https://crudcrud.com/api/ae31a605cf4d48ecac6fc9ad3e64efc1/discounts`)
3. Klik "Muat Data" atau tunggu auto-load
4. Gunakan tombol "Tambah diskon" untuk membuat diskon baru
5. Klik edit/delete untuk memodifikasi atau menghapus

## Key Features
- **API URL Section**: Field untuk memasukkan API URL secara dinamis
- **Search Box**: Real-time search dengan Material Icons
- **Filter Dropdown**: Filter placeholder (bisa dikustomisasi)
- **Table View**: Display data dalam format tabel dengan sorting
- **Modal Form**: Form untuk tambah/edit diskon
- **Alerts**: Notifikasi success/error otomatis hilang setelah 5 detik

## Styling Notes
- Color primary: Nutapos Green (#10b981)
- Font: Inter (Google Fonts)
- Icons: Material Icons
- Responsive: Mobile-first approach
- Elevation: Subtle shadows untuk depth

## Default API
```
https://crudcrud.com/api/ae31a605cf4d48ecac6fc9ad3e64efc1/discounts
```

## Development Notes
- Vue 3 dengan Options API
- CSS Grid untuk layout table
- Flexbox untuk toolbar
- Smooth animations dan transitions
- Focus management untuk accessibility
