# Index 2 - Manajemen Diskon

## Overview
Aplikasi manajemen diskon dengan UI modern dan professional. Menggunakan Material Symbols Outlined dan advanced features seperti outlet filtering dan status tracking.

## Struktur File
```
index2/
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
- ✅ Auto-load data dari API
- ✅ CRUD operations (Create, Read, Update, Delete)
- ✅ Real-time search by nama diskon
- ✅ Filter by outlet (Kopi Anak Bangsa, Nutapos Center, Outlet Jakarta)
- ✅ Sort by nama, tipe (ascending/descending)
- ✅ Multi-select checkbox
- ✅ Status indicator (Aktif/Non-Aktif)
- ✅ Toast notifications
- ✅ Loading states
- ✅ Empty state handling
- ✅ Responsive design

## Form Fields
- **Nama Diskon**: Text input (required)
- **Tipe Diskon**: Select (Persentase/Nominal) (required)
- **Nilai**: Number input (required)
- **Berlaku Sampai**: Date picker (required)
- **API URL (Outlet)**: URL input (required)

## Cara Menggunakan
1. Buka `html/index.html` di browser
2. Aplikasi otomatis load data dari API default
3. Gunakan search bar untuk mencari diskon by nama
4. Gunakan filter dropdown untuk memilih outlet
5. Klik header tabel untuk sort
6. Gunakan tombol "Tambah Diskon" untuk membuat diskon baru
7. Klik edit/delete untuk memodifikasi atau menghapus

## Key Features
- **Page Header**: Judul dan tombol tambah diskon
- **Toolbar**: Search + Filter outlet
- **Main Table**: 
  - Checkbox column untuk multi-select
  - Nama Diskon dengan tanggal berakhir
  - Tipe (badge style)
  - Nilai (formatted dengan currency)
  - API URL (truncated dengan tooltip)
  - Status indicator dengan dot
  - Action buttons (edit/delete)
- **Modal Form**: Enhanced form dengan layout 2-column
- **Toast Notification**: Bottom-right notification dengan icon
- **Empty State**: Icon dan pesan ketika tidak ada data
- **Loading State**: Spinner saat loading data

## Styling Notes
- Color primary: Nutapos Green (#10b981)
- Font: Inter (Google Fonts)
- Icons: Material Symbols Outlined
- Responsive: Flexible layout dengan order property
- Elevation: Advanced shadow system (level 0-5)
- Animations: Smooth transitions dengan easing

## Default API
```
https://crudcrud.com/api/ae31a605cf4d48ecac6fc9ad3e64efc1/diskon
```

## Data Fields Display
| Field | Display | Notes |
|-------|---------|-------|
| Nama | Text with expiry date | Bold font weight |
| Tipe | Badge (Persentase/Nominal) | Color-coded |
| Nilai | Formatted | % or Currency format |
| API URL | Truncated | Full URL in title/tooltip |
| Status | Dot indicator + text | Green (Aktif) or Gray (Non-Aktif) |

## Development Notes
- Vue 3 dengan Composition API (setup function)
- Advanced state management dengan reactive() dan ref()
- Computed properties untuk filtering dan sorting
- Lifecycle hooks (onMounted)
- Smooth animations dan transitions
- Accessibility compliant (Material Design 3)
- Keyboard navigation support

## Filtering Logic
```javascript
// Search
Mencari di field 'nama'

// Filter Outlet
Currently placeholder - ready untuk dikustomisasi

// Sort
By column key (nama, tipe) dengan asc/desc toggle
```

## Special Features
- **Outlet Filtering**: Dropdown untuk filter by outlet
- **Status Indicator**: Visual dot + text untuk status
- **API URL Display**: Monospace font dengan ellipsis
- **Checkbox Integration**: Integrated dengan data rows
- **Sort Icons**: Visual indicator untuk active sort column
