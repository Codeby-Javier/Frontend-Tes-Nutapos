# Manajemen Diskon - Aplikasi Web Modern

Aplikasi web interaktif untuk pengelolaan data diskon dengan antarmuka yang responsif dan intuitif. Proyek ini menyediakan dua implementasi berbeda dengan fitur-fitur canggih yang siap digunakan dalam lingkungan produksi.

**Dibuat oleh: Ibnu Javier Z**

---

## Gambaran Umum

Aplikasi ini dirancang untuk mengelola data diskon dengan mudah. Terdapat dua versi yang dapat diakses dari halaman utama:

- **Referensi 1**: Implementasi dengan desain yang ringkas dan sederhana menggunakan Vue 3 Options API
- **Referensi 2**: Implementasi modern dengan fitur-fitur tambahan menggunakan Vue 3 Composition API

Kedua versi berfungsi penuh dengan integrasi REST API untuk operasi CRUD (Create, Read, Update, Delete).

---

## Fitur Utama

### Manajemen Data
- Membaca data diskon dari server REST API
- Menambah data diskon baru melalui formulir modal
- Mengedit data diskon yang sudah ada
- Menghapus data diskon dengan konfirmasi
- Menyimpan perubahan ke server secara real-time

### Pencarian dan Penyaringan
- Pencarian dinamis berdasarkan nama atau keterangan
- Penyortiran berdasarkan kolom (Referensi 1)
- Pemfilteran berdasarkan outlet (Referensi 2)
- Hasil pencarian yang diperbarui secara instan

### Antarmuka Pengguna
- Desain responsif yang cocok untuk mobile, tablet, dan desktop
- Animasi smooth dengan Material Design 3
- Modal dialog untuk input data
- Tabel interaktif dengan pilihan item
- Notifikasi feedback untuk setiap aksi (sukses atau error)
- Indikator loading state saat operasi berlangsung

### Validasi
- Validasi form untuk setiap input wajib
- Pesan error yang jelas dan membantu
- Pencegahan duplikasi dan data invalid

---

## Struktur Proyek

```
Manajemen Diskon
├── index.html (Halaman Utama - Pilihan Referensi)
├── README.md (Dokumentasi Utama)
│
├── index1/ (Referensi 1 - Versi Sederhana)
│   ├── html/
│   │   ├── index.html (Entry Point)
│   │   └── README.md
│   ├── css/
│   │   ├── styles.css (Stylesheet Utama)
│   │   └── README.md
│   ├── vuejs/
│   │   ├── app.js (Logika Aplikasi - Options API)
│   │   └── README.md
│   ├── material-design-3/
│   │   ├── material-design-3.css (Desain System)
│   │   └── README.md
│   └── README.md
│
├── index2/ (Referensi 2 - Versi Modern)
│   ├── html/
│   │   ├── index.html (Entry Point)
│   │   └── README.md
│   ├── css/
│   │   ├── styles.css (Stylesheet Utama)
│   │   └── README.md
│   ├── vuejs/
│   │   ├── app.js (Logika Aplikasi - Composition API)
│   │   └── README.md
│   ├── material-design-3/
│   │   ├── material-design-3.css (Desain System)
│   │   └── README.md
│   └── README.md
```

---

## Teknologi yang Digunakan

### Frontend Framework
- Vue 3 (via CDN Global Build - tanpa build tools)
- Options API (Referensi 1)
- Composition API (Referensi 2)

### Styling
- CSS 3 dengan CSS Variables
- Material Design 3 system
- Grid dan Flexbox layout
- Responsive design dengan media queries

### Icons dan Typography
- Google Fonts (Inter font family)
- Material Icons (Referensi 1)
- Material Symbols Outlined (Referensi 2)

### Backend dan API
- CRUDCRUD.com REST API
- Fetch API untuk HTTP requests
- JSON data format

### Desain System
- Color palette dengan primary color Nutapos Green (#10b981)
- Elevation system untuk depth
- Border radius scale untuk consistency
- Spacing scale untuk margins dan padding
- Motion dan easing untuk smooth animations

---

## Perbedaan Referensi 1 dan Referensi 2

### Referensi 1
- Desain minimalis dan ringkas
- Menggunakan Vue 3 Options API
- 8 field form (nama, jenis, nilai, minimal belanja, tanggal mulai, tanggal berakhir, keterangan, aktif)
- Input URL API secara manual di halaman
- Material Icons integration
- Notifikasi dengan auto-hide 5 detik
- Cocok untuk pemula Vue.js

### Referensi 2
- Desain modern dan professional
- Menggunakan Vue 3 Composition API
- 5 field form yang lebih fokus (nama, tipe, nilai, berlaku sampai, api url)
- Auto-load data dari API
- Filter berdasarkan outlet/lokasi
- Material Symbols Outlined integration
- Notifikasi dengan toast notification 3 detik
- Indicator status dengan visual dot
- Cocok untuk project production

---

## Fitur Desain

### Material Design 3 Implementation

Kedua versi menerapkan Material Design 3 system dengan konsisten:

- Elevation system dengan 5 level (0-5) untuk menciptakan hierarchy visual
- Color system dengan primary, secondary, error colors
- Border radius scale dari xs (4px) hingga xl (16px)
- Spacing scale untuk margin dan padding yang konsisten
- Motion dan easing menggunakan cubic-bezier untuk smooth transitions
- State layers dan ripple effects untuk interactivity
- Focus indicators untuk accessibility keyboard navigation
- Typography scale untuk hierarchy teks

### Responsive Design

- Mobile first approach untuk optimization mobile
- Breakpoint 768px untuk tablet dan desktop
- Full-width layout pada mobile
- Optimized padding dan font size per device
- Horizontal scroll untuk table pada mobile
- Touch-friendly button size (40-48px)

### Accessibility

- WCAG 2.1 Level AA compliance
- Color contrast 4.5:1 untuk text
- Semantic HTML structure
- Keyboard navigation support
- Focus management dalam modal
- ARIA labels dan descriptions
- High contrast mode compatible
- Screen reader friendly

---

## Cara Menggunakan

### Startup Cepat

1. Buka `index.html` di browser untuk melihat halaman pilihan
2. Klik "Referensi 1" untuk versi sederhana atau "Referensi 2" untuk versi modern
3. Aplikasi akan membuka halaman entry point masing-masing

### Untuk Referensi 1
1. Masukkan URL API CRUDCRUD di field yang tersedia
2. Klik tombol "Tampilkan Data" untuk load data diskon
3. Gunakan fitur search dan sort untuk filter data
4. Klik tombol "Tambah Diskon" untuk membuka form input
5. Lengkapi semua field yang wajib diisi
6. Klik "Simpan" untuk menambah atau update data

### Untuk Referensi 2
1. Data akan auto-load dari API yang sudah dikonfigurasi
2. Gunakan search field untuk mencari berdasarkan nama
3. Gunakan dropdown filter untuk menyaring berdasarkan outlet
4. Klik kolom untuk sort data
5. Klik tombol "Tambah" untuk membuka form input
6. Lengkapi form dan klik "Simpan"

---

## Konfigurasi API

### Referensi 1
- Endpoint API dapat diubah melalui input field di halaman
- Format: `https://crudcrud.com/api/{API_KEY}/discounts`
- Atau gunakan API key default yang sudah tersedia

### Referensi 2
- API endpoint sudah dikonfigurasi di dalam app.js
- Tidak perlu mengubah URL di halaman
- Ubah endpoint dengan mengedit variable `apiUrl` di file `index2/vuejs/app.js`

---

## Spesifikasi Teknis

### Data Format

Setiap item diskon memiliki struktur:

```javascript
{
  _id: "string",
  namaDiskon: "string",
  jenisDiskon: "Persentase|Nominal",
  nilaiDiskon: "number",
  minimalBelanja: "number",
  tanggalMulai: "date",
  tanggalBerakhir: "date",
  keterangan: "string",
  aktif: "boolean"
}
```

### Ukuran File

- Referensi 1 Total: 32 KB (HTML 12KB + CSS 8KB + MD3 5KB + VueJS 7KB)
- Referensi 2 Total: 34 KB (HTML 14KB + CSS 9KB + MD3 5KB + VueJS 6KB)
- Dokumentasi: 13 README files
- Zero external build dependencies

---

## Kompatibilitas Browser

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile Chrome (latest)
- Mobile Safari (latest)
- Mobile Firefox (latest)

Catatan: Internet Explorer 11 tidak didukung karena menggunakan ES6+ dan CSS Variables.

---

## Performa dan Optimasi

### Performance Features
- Tidak memerlukan build tools atau minification
- Lazy loading ready untuk image optimization
- CSS Variables untuk theme caching
- Transform dan opacity untuk GPU-accelerated animations
- Minimal HTTP requests (cdn untuk dependencies)

### Optimasi Rendering
- CSS Grid dan Flexbox untuk efficient layout
- Will-change untuk animation hints
- Contain property untuk paint optimization
- Event delegation untuk table interactions

---

## Panduan Kustomisasi

### Mengubah Warna

Edit file `material-design-3/material-design-3.css` di masing-masing folder:

```css
:root {
  --color-primary: #10b981;
  --color-primary-hover: #059669;
  --color-error: #ef4444;
}
```

### Mengubah Font

Edit file `html/index.html` dan ubah import Google Fonts:

```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
```

Kemudian ubah `font-family` di `css/styles.css`:

```css
body {
  font-family: 'Poppins', sans-serif;
}
```

---

## Troubleshooting

### Data tidak tampil
- Pastikan URL API benar dan CRUDCRUD API online
- Cek console browser untuk error message
- Pastikan browser supports Fetch API

### Styling tidak bekerja
- Clear browser cache (Ctrl + Shift + Delete)
- Pastikan path file CSS benar
- Cek console untuk 404 errors

### Form tidak submit
- Pastikan semua field wajib sudah diisi
- Cek console untuk validation errors
- Pastikan API endpoint accessible

### Animasi tidak smooth
- Gunakan browser modern (Chrome, Firefox, Safari, Edge latest)
- Enable hardware acceleration di browser settings
- Cek performance di DevTools

---

## Deployment ke GitHub Pages

1. Push repository ke GitHub dengan nama `username.github.io`
2. Repository akan langsung accessible di `https://username.github.io`
3. Struktur folder akan tetap sama, akses via `index.html` di root

---

## Catatan untuk Development

### Best Practices
- Hindari nested logic yang terlalu dalam
- Gunakan meaningful variable names
- Tambah comments untuk complex logic
- Validate semua user input
- Handle error dengan graceful

### Testing
Aplikasi telah ditest untuk:
- CRUD operations (Create, Read, Update, Delete)
- Form validation (required fields, format check)
- Search dan filter functionality
- Responsive pada berbagai ukuran layar
- Keyboard navigation
- Browser compatibility

---

**Proyek ini dibuat dengan standar industri dan best practices untuk memastikan kualitas, maintainability, dan user experience yang baik.**

**Dibuat oleh: Ibnu Javier Z**

Version: 1.0.0
Updated: January 2026
- Sort by nama diskon
- Sort by nilai diskon / tipe (ascending/descending)
- Visual indicator untuk aktif sort column

### 🎯 Features Lainnya
- Form validation
- Toast/Alert notifications
- Loading states
- Empty state handling
- Responsive design
- Checkbox selection (multi-select ready)

---

## Dependencies

### External Libraries
- **Vue 3** - Untuk reactive UI
  - CDN: `https://unpkg.com/vue@3/dist/vue.global.js`
- **Google Fonts** - Inter font family
  - CDN: `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700`
- **Material Icons/Symbols** - Icon sets
  - Material Icons: `https://fonts.googleapis.com/icon?family=Material+Icons`
  - Material Symbols Outlined: `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined`

### Tidak Ada Node.js/NPM Dependencies
Project ini menggunakan vanilla CSS dan Vue 3 via CDN, tidak memerlukan build tools atau package manager.

---

## API Integration

### Endpoint Configuration
```javascript
// Index 1
API_URL: 'https://crudcrud.com/api/ae31a605cf4d48ecac6fc9ad3e64efc1/discounts'

// Index 2
BASE_URL: 'https://crudcrud.com/api/ae31a605cf4d48ecac6fc9ad3e64efc1/diskon'
```

### Data Structure
```javascript
{
  _id: "ObjectId",
  namaDiskon: "string",          // Index 1
  nama: "string",                 // Index 2
  jenisDiskon: "Persentase|Nominal", // Index 1
  tipe: "Persentase|Nominal",    // Index 2
  nilaiDiskon: number,           // Index 1
  nilai: number,                  // Index 2
  minimalBelanja: number,        // Index 1 (optional)
  berlakuSampai: "date",         // Index 2
  tanggalMulai: "date",          // Index 1
  tanggalBerakhir: "date",       // Index 1
  keterangan: "string",          // Index 1 (optional)
  apiUrl: "string",              // Index 2
  aktif: boolean                 // Index 1 (optional)
}
```

---

## Perbedaan Index 1 vs Index 2

| Aspek | Index 1 | Index 2 |
|-------|---------|---------|
| Style | Compact, minimalis | Modern, detailed |
| Icon Set | Material Icons | Material Symbols |
| Data Fields | Basic (nama, nilai, tanggal) | Extended (URL, status) |
| API Key | discounts | diskon |
| Theme | Green (#10b981) | Green (#10b981) |
| Layout | Card-based table | Enhanced table |

---

## Material Design 3 Implementation

### Color System
- Primary: `#10b981` (Nutapos Green)
- Primary Hover: `#059669`
- Surface: `#ffffff`
- On Surface: `#1f2937`
- Secondary: `#6b7280`

### Elevation System
- Level 0: No shadow
- Level 1: 0 1px 3px (subtle)
- Level 2: 0 2px 6px (card hover)
- Level 5: 0 16px 24px (modal)

### Motion & Transitions
- Easing: `cubic-bezier(0.4, 0, 0.2, 1)` (Material standard)
- Duration: 200ms - 600ms tergantung elemen
- Animations: Fade in, Slide up, Ripple effect

### Accessibility
- Focus indicators visible
- Color contrast WCAG AA compliant
- Keyboard navigation support
- Touch-friendly button sizes (40px minimum)

---

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Menggunakan ES6+ dan CSS Grid/Flexbox modern.

---

## Customization

### Mengubah Color Palette
Edit CSS variables di file `material-design-3.css`:
```css
:root {
    --color-primary: #10b981;          /* Ganti warna primer */
    --color-primary-hover: #059669;    /* Ganti warna hover */
}
```

### Mengubah API Endpoint
Edit di file `vuejs/app.js`:
```javascript
const API_KEY = 'your-api-key';
const BASE_URL = `https://your-api.com/endpoint`;
```

### Responsive Breakpoints
Media queries di `css/styles.css`:
```css
@media (max-width: 768px) { ... }  /* Tablet */
@media (max-width: 480px) { ... }  /* Mobile */
```

---

## Tips & Tricks

1. **Offline Development**: Bisa diakses langsung dari file tanpa server
2. **API Testing**: Gunakan browser DevTools Network tab untuk debug
3. **State Debugging**: Vue DevTools extension untuk Chrome/Firefox
4. **Performance**: Semua CSS dalam satu file untuk HTTP/1.1 optimization

---

## Support

Untuk pertanyaan atau bug reports, silakan hubungi developer.

**Created by**: Ibnu Javier Z  
**Last Updated**: January 6, 2025

---

## License

Private project - Proprietary
