// Mock data untuk statistik pengguna aplikasi
export const mockUserData = {
  usersByCategory: [
    { name: 'Pelajar', value: 2500, color: '#3B82F6' },
    { name: 'Guru', value: 1800, color: '#10B981' },
    { name: 'Perpustakaan', value: 950, color: '#F59E0B' },
    { name: 'Lainnya', value: 750, color: '#8B5CF6' }
  ],
  bookCollections: [
    { name: 'Fiksi', value: 15000, color: '#EC4899' },
    { name: 'Non-Fiksi', value: 12000, color: '#06B6D4' },
    { name: 'Referensi', value: 8500, color: '#14B8A6' },
    { name: 'Anak-anak', value: 6000, color: '#F97316' }
  ],
  regionCoverage: [
    { name: 'Jawa', value: 42, color: '#3B82F6' },
    { name: 'Sumatera', value: 18, color: '#10B981' },
    { name: 'Kalimantan', value: 12, color: '#F59E0B' },
    { name: 'Sulawesi', value: 15, color: '#8B5CF6' },
    { name: 'Nusa Tenggara', value: 8, color: '#EC4899' },
    { name: 'Papua', value: 5, color: '#06B6D4' }
  ]
};

// Mock data untuk distribusi per kota/provinsi di Indonesia
export const mockRegionalDistribution = [
  // Jawa Barat
  { id: 'bandung', name: 'Bandung', province: 'Jawa Barat', bookCollections: 2850, users: 1200, coordinates: [-6.9175, 107.6052] },
  { id: 'bogor', name: 'Bogor', province: 'Jawa Barat', bookCollections: 1950, users: 850, coordinates: [-6.5971, 106.806] },
  
  // Jawa Timur
  { id: 'surabaya', name: 'Surabaya', province: 'Jawa Timur', bookCollections: 3200, users: 1500, coordinates: [-7.2575, 112.7521] },
  { id: 'malang', name: 'Malang', province: 'Jawa Timur', bookCollections: 2100, users: 950, coordinates: [-7.9797, 112.6304] },
  
  // Jakarta
  { id: 'jakarta', name: 'Jakarta', province: 'DKI Jakarta', bookCollections: 4500, users: 2000, coordinates: [-6.2088, 106.8456] },
  
  // Jawa Tengah
  { id: 'semarang', name: 'Semarang', province: 'Jawa Tengah', bookCollections: 2400, users: 1100, coordinates: [-6.9667, 110.4167] },
  { id: 'yogyakarta', name: 'Yogyakarta', province: 'Yogyakarta', bookCollections: 2700, users: 1300, coordinates: [-7.7956, 110.3695] },
  
  // Sumatera Utara
  { id: 'medan', name: 'Medan', province: 'Sumatera Utara', bookCollections: 1800, users: 800, coordinates: [3.1957, 98.6722] },
  
  // Sumatera Selatan
  { id: 'palembang', name: 'Palembang', province: 'Sumatera Selatan', bookCollections: 1500, users: 650, coordinates: [-2.9277, 104.7461] },
  
  // Riau
  { id: 'pekanbaru', name: 'Pekanbaru', province: 'Riau', bookCollections: 1200, users: 500, coordinates: [0.5431, 101.4472] },
  
  // Kalimantan Timur
  { id: 'balikpapan', name: 'Balikpapan', province: 'Kalimantan Timur', bookCollections: 900, users: 400, coordinates: [-1.2655, 116.8328] },
  { id: 'samarinda', name: 'Samarinda', province: 'Kalimantan Timur', bookCollections: 1100, users: 500, coordinates: [-0.4917, 117.1431] },
  
  // Sulawesi Utara
  { id: 'manado', name: 'Manado', province: 'Sulawesi Utara', bookCollections: 950, users: 450, coordinates: [1.4871, 124.8625] },
  
  // Sulawesi Selatan
  { id: 'makassar', name: 'Makassar', province: 'Sulawesi Selatan', bookCollections: 1600, users: 750, coordinates: [-5.1477, 119.4327] },
  
  // Bali
  { id: 'denpasar', name: 'Denpasar', province: 'Bali', bookCollections: 1400, users: 650, coordinates: [-8.6705, 115.2126] },
  
  // Nusa Tenggara Timur
  { id: 'kupang', name: 'Kupang', province: 'Nusa Tenggara Timur', bookCollections: 650, users: 300, coordinates: [-10.1772, 123.5862] },
  
  // Papua
  { id: 'jayapura', name: 'Jayapura', province: 'Papua', bookCollections: 500, users: 250, coordinates: [-2.5915, 140.6678] }
];

// Statistik total
export const mockStatistics = {
  totalUsers: 6000,
  totalBookCollections: 41500,
  totalRegions: 95,
  activeProvinces: 34
};
