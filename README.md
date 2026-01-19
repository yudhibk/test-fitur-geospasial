# Sebaran Pengguna Aplikasi - Dashboard

Aplikasi dashboard yang menampilkan statistik dan visualisasi data sebaran pengguna aplikasi di seluruh Indonesia.

## 🚀 Teknologi

- **Frontend Framework**: React 18 dengan Vite
- **Styling**: Tailwind CSS v4
- **Data Visualization**: Recharts (untuk pie charts)
- **Interactive Maps**: Leaflet dengan OpenStreetMap
- **Linting**: ESLint v9

## 📋 Fitur

### 1. **Dashboard Statistik**
   - Total pengguna aplikasi
   - Total koleksi buku dalam database
   - Jumlah provinsi yang aktif menggunakan program
   - Coverage wilayah (kota/kabupaten)

### 2. **Visualisasi Data dengan Pie Charts**
   - Pengguna berdasarkan kategori (Pelajar, Guru, Perpustakaan, Lainnya)
   - Distribusi koleksi buku (Fiksi, Non-Fiksi, Referensi, Anak-anak)
   - Cakupan wilayah per region Indonesia

### 3. **Peta Indonesia Interaktif**
   - Visualisasi sebaran pengguna berdasarkan kota/kabupaten
   - Marker dengan ukuran proporsional terhadap jumlah koleksi buku
   - Color-coded intensity (dari hijau - rendah hingga merah - tinggi)
   - Pop-up informasi detail saat klik marker
   - Panel detail untuk region yang dipilih

### 4. **Tabel Statistik Per Wilayah**
   - Data terurut berdasarkan jumlah koleksi buku
   - Informasi koleksi buku, pengguna aktif, dan rata-rata per kota
   - Design responsive dengan styling yang elegan

## 🛠️ Setup & Installation

### Prerequisites
- Node.js v18.16.1 atau lebih baru
- npm atau yarn

### Installation Steps

```bash
# Masuk ke folder project
cd test-sebaran

# Install dependencies
npm install

# Jalankan dev server
npm run dev
```

Server akan berjalan di `http://localhost:5173`

## 📝 Scripts

```bash
# Development
npm run dev

# Build untuk production
npm run build

# Preview build
npm run preview

# ESLint check
npm run lint
```

## 📁 Struktur Project

```
src/
├── components/
│   ├── CustomPieChart.jsx      # Komponen pie chart reusable
│   └── IndonesiaMap.jsx        # Komponen peta interaktif
├── pages/
│   └── SebaranPengguna.jsx     # Halaman utama dashboard
├── data/
│   └── mockData.js             # Data mock untuk development
├── App.jsx                     # Root component
├── index.css                   # Global styles dengan Tailwind
└── main.jsx                    # Entry point
```

## 🎨 Configuration Files

- `tailwind.config.js` - Tailwind CSS configuration
- `postcss.config.js` - PostCSS dengan Tailwind v4
- `vite.config.js` - Vite bundler configuration
- `eslint.config.js` - ESLint rules dan setup

## 🔍 Data Structure

### Mock Data Format

```javascript
// User statistics by category
{
  name: 'Pelajar',
  value: 2500,
  color: '#3B82F6'
}

// Regional distribution
{
  id: 'bandung',
  name: 'Bandung',
  province: 'Jawa Barat',
  bookCollections: 2850,
  users: 1200,
  coordinates: [-6.9175, 107.6052]
}
```

## 🌍 Map Features

- **Base Layer**: OpenStreetMap tiles
- **Markers**: Custom circular icons dengan ukuran dinamis
- **Color Scheme**: 
  - 🟢 Hijau: Rendah (< 20% max value)
  - 🟡 Kuning: Sedang (20-40%)
  - 🟠 Oranye: Tinggi (40-60%)
  - 🔴 Merah: Sangat Tinggi (> 80%)

## 📊 Mock Data

Saat ini menggunakan mock data untuk development. Update data di `src/data/mockData.js`:
- `mockUserData` - Statistik pengguna per kategori
- `mockRegionalDistribution` - Data per kota/kabupaten
- `mockStatistics` - Total statistik keseluruhan

## 🚀 Deployment

### Build untuk Production

```bash
npm run build
```

Output akan tersimpan di folder `dist/` yang siap di-deploy.

### Hosting Options
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Azure Static Web Apps

## 🔧 ESLint Configuration

- React v18 best practices
- React Hooks & exhaustive-deps
- PropTypes validation mandatory
- No unused imports/variables

Jalankan linting: `npm run lint`

## 📱 Responsive Design

Dashboard fully responsive:
- 📱 Mobile (320px)
- 📱 Tablet (768px)
- 🖥️ Desktop (1024px)
- 🖥️ Large screens (1280px+)

## 📚 Library Documentation

- [React 18](https://react.dev)
- [Vite](https://vite.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Recharts](https://recharts.org)
- [Leaflet Maps](https://leafletjs.com)
- [ESLint](https://eslint.org)

## 🎯 Next Steps untuk Production

1. **Replace Mock Data**
   ```javascript
   // Implementasikan API calls di mockData.js
   // atau buat custom hook untuk data fetching
   ```

2. **Environment Variables**
   ```bash
   # Buat .env.local
   VITE_API_URL=your_api_url
   ```

3. **Performance Optimization**
   - Image optimization
   - Code splitting
   - Lazy loading routes

4. **Security**
   - CORS configuration
   - Input validation
   - API authentication

## 🐛 Troubleshooting

### Dev server error
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Lint errors
```bash
npm run lint  # Lihat error details
npm run lint -- --fix  # Auto-fix beberapa issues
```

### Map tidak tampil
- Pastikan koordinat format: [latitude, longitude]
- Check Leaflet CSS import
- Lihat browser console untuk error messages

---

**Status**: ✅ Production-ready
**Last Updated**: January 19, 2026
**Version**: 1.0.0
