## 🗺️ Dashboard Maps - Quick Visual Guide

Sekarang dashboard Anda memiliki **2 jenis interactive maps**:

### Layout di Halaman:

```
┌─────────────────────────────────────────────────────────────────┐
│                      SEBARAN PENGGUNA APLIKASI                  │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│ [Statistics Cards]  [Statistics Cards]  [Statistics Cards]      │
├─────────────────────────────────────────────────────────────────┤
│ [Pie Chart 1]       [Pie Chart 2]       [Pie Chart 3]          │
├─────────────────────────────────────────────────────────────────┤
│                   VISUALISASI PETA INTERAKTIF                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│       D3 CHOROPLETH MAP (Bubble Chart Style)                   │
│       ┌─────────────────────────────────────────────────┐       │
│       │  Color-coded bubbles menunjukkan intensitas    │       │
│       │  - Hover untuk tooltip                         │       │
│       │  - Ukuran bubble = jumlah koleksi buku         │       │
│       │  - Warna = intensity (hijau ke merah)          │       │
│       └─────────────────────────────────────────────────┘       │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  LEAFLET INTERACTIVE MAP        │  DETAIL PANEL                │
│  ┌──────────────────────────┐   │  ┌──────────────────┐        │
│  │ [Drag untuk pan]         │   │  │ Kota: Jakarta    │        │
│  │ [Scroll untuk zoom]      │   │  │ Provinsi: DKI    │        │
│  │ [Click marker untuk info]│   │  │ Koleksi: 4,500   │        │
│  │                          │   │  │ Users: 2,000     │        │
│  │ Marker color-coded:      │   │  │ Avg: 2.25        │        │
│  │ 🟢🟡🟠🔴 (intensity)     │   │  └──────────────────┘        │
│  └──────────────────────────┘   │                             │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│ [Data Table - All Cities Sorted by Collections]                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🎨 Map 1: D3 Choropleth (Top)

### Tampilannya:
```
┌─────────────────────────────────────────────────────────┐
│  Choropleth: Sebaran Koleksi Buku per Provinsi        │
│                                                         │
│        ●  ●  ●    ●       ●    (bubbles = provinsi)   │
│    ●           ●              ●                        │
│        ●                  ●                            │
│                                                         │
│    Keterangan Warna:                                    │
│    [🟢] Rendah  [🟠] Sedang  [🔴] Tinggi             │
└─────────────────────────────────────────────────────────┘
```

### Interaksi:
- **Hover bubble** → Membesar + Tooltip muncul
- **Tooltip show** → "Jawa Barat - Koleksi: 2850 - Bandung"
- **Leave** → Bubble kembali normal

---

## 🗺️ Map 2: Leaflet Interactive (Bottom)

### Tampilannya:
```
┌─────────────────────────────┐  ┌──────────────────────┐
│  [🗺️ Peta OpenStreetMap]   │  │ ⬜ DETAIL PANEL      │
│  [−] [+] Zoom buttons       │  │ ─────────────────    │
│                             │  │ Kota: [dipilih]      │
│  🟢🟡🟠🔴 markers          │  │ Provinsi: [...]      │
│  (draggable & clickable)   │  │ Koleksi: [count]     │
│  [Klik marker untuk select] │  │ Users: [count]       │
│  [Drag map untuk pan]       │  │ Rata-rata: [calc]    │
│                             │  │                      │
│  Legend:                    │  │                      │
│  🟢 Rendah                 │  │ (Update saat klik)   │
│  🟡 Sedang                 │  │                      │
│  🟠 Tinggi                 │  │                      │
│  🔴 Sangat Tinggi          │  │                      │
└─────────────────────────────┘  └──────────────────────┘
```

### Interaksi:
1. **Hover marker** → Membesar, popup info muncul
2. **Click marker** → Detail di panel kanan
3. **Drag map** → Pan ke area lain
4. **Scroll/Zoom** → Zoom in/out
5. **Legend check** → Understand color coding

---

## 📊 Data Representation

### Choropleth (D3):
```
Provinsi dengan bubble:
• Jakarta (DKI)        🔴 ●●● (4,500 koleksi)
• Surabaya (Jatim)     🔴 ●●● (3,200 koleksi)
• Bandung (Jabar)      🟠 ●●  (2,850 koleksi)
• Yogyakarta (DIY)     🟠 ●●  (2,700 koleksi)
• Semarang (Jateng)    🟠 ●●  (2,400 koleksi)
• Medan (Sumut)        🟡 ●   (1,800 koleksi)
• Palembang (Sumsel)   🟡 ●   (1,500 koleksi)
• Kupang (NTT)         🟢 ●   (650 koleksi)
```

### Leaflet Map:
```
Marker di lokasi real (lat, lng):
Jakarta         [-6.2088, 106.8456]  🔴
Bandung         [-6.9175, 107.6052]  🔴
Surabaya        [-7.2575, 112.7521]  🔴
Yogyakarta      [-7.7956, 110.3695]  🟠
Semarang        [-6.9667, 110.4167]  🟠
... dan 10 kota lagi ...
```

---

## 🎯 Use Cases

### Saat Anda Ingin:

**Quick Overview?**
→ Lihat **D3 Choropleth** (top)
→ Hover untuk rapid tooltips
→ See color intensity immediately

**Detailed Exploration?**
→ Gunakan **Leaflet Map** (bottom)
→ Click untuk detail panel
→ Drag & zoom untuk navigate

**Compare Cities?**
→ Lihat **Data Table** (paling bawah)
→ Terurut by koleksi buku
→ All metrics in one table

---

## 🔧 Customization

### Untuk Menambah Kota Baru:
```javascript
// Edit di src/data/mockData.js
{
  id: 'kota-id',
  name: 'Nama Kota',
  province: 'Nama Provinsi',
  bookCollections: 2500,
  users: 1000,
  coordinates: [-6.2088, 106.8456]  // [lat, lng]
}
```

### Maps akan automatically update! ✨

---

## ⚡ Performance Notes

- **D3 Choropleth** → SVG rendering, smooth animations
- **Leaflet Map** → Canvas-enabled, handles many markers
- **Both** → Optimized untuk Indonesia (scale 3500)
- **Responsive** → Auto-resize dengan container

---

## 🎓 Learning Path

1. **First visit** → See overall with Choropleth
2. **Interested in detail?** → Click Leaflet markers
3. **Want exact numbers?** → Check Data Table
4. **Compare cities?** → Sort table by columns

---

**🎉 Two powerful map visualizations, integrated seamlessly!**

Untuk dokumentasi lengkap, lihat: `MAPS_DOCUMENTATION.md`
