import CustomPieChart from '../components/CustomPieChart';
import IndonesiaMap from '../components/IndonesiaMap';
import { 
  mockUserData, 
  mockRegionalDistribution, 
  mockStatistics 
} from '../data/mockData';

const SebaranPengguna = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-10 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Sebaran Pengguna Aplikasi
          </h1>
          <p className="text-lg text-gray-600">
            Dashboard statistik dan visualisasi data pengguna di seluruh Indonesia
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-blue-500">
            <p className="text-sm font-semibold text-gray-600 uppercase">Total Pengguna</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">
              {mockStatistics.totalUsers.toLocaleString()}
            </p>
            <p className="text-xs text-gray-500 mt-2">Aktif di seluruh Indonesia</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500">
            <p className="text-sm font-semibold text-gray-600 uppercase">Koleksi Buku</p>
            <p className="text-3xl font-bold text-green-600 mt-2">
              {mockStatistics.totalBookCollections.toLocaleString()}
            </p>
            <p className="text-xs text-gray-500 mt-2">Total dalam database</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-purple-500">
            <p className="text-sm font-semibold text-gray-600 uppercase">Provinsi Aktif</p>
            <p className="text-3xl font-bold text-purple-600 mt-2">
              {mockStatistics.activeProvinces}
            </p>
            <p className="text-xs text-gray-500 mt-2">Di seluruh Indonesia</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-orange-500">
            <p className="text-sm font-semibold text-gray-600 uppercase">Wilayah Coverage</p>
            <p className="text-3xl font-bold text-orange-600 mt-2">
              {mockStatistics.totalRegions}
            </p>
            <p className="text-xs text-gray-500 mt-2">Kota/Kabupaten</p>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          <CustomPieChart 
            title="Pengguna Berdasarkan Kategori"
            data={mockUserData.usersByCategory}
          />
          <CustomPieChart 
            title="Distribusi Koleksi Buku"
            data={mockUserData.bookCollections}
          />
          <CustomPieChart 
            title="Cakupan Wilayah"
            data={mockUserData.regionCoverage}
          />
        </div>

        {/* Map Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Visualisasi Peta Interaktif</h2>
          <IndonesiaMap regionData={mockRegionalDistribution} />
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-xl font-bold text-gray-800">Statistik per Kota/Kabupaten</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Kota/Kabupaten</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Provinsi</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">Koleksi Buku</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">Pengguna</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">Rata-rata</th>
                </tr>
              </thead>
              <tbody>
                {mockRegionalDistribution
                  .sort((a, b) => b.bookCollections - a.bookCollections)
                  .map((region, index) => (
                    <tr 
                      key={region.id}
                      className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                    >
                      <td className="px-6 py-3 text-sm font-medium text-gray-900">{region.name}</td>
                      <td className="px-6 py-3 text-sm text-gray-700">{region.province}</td>
                      <td className="px-6 py-3 text-sm text-right text-blue-600 font-semibold">
                        {region.bookCollections.toLocaleString()}
                      </td>
                      <td className="px-6 py-3 text-sm text-right text-green-600 font-semibold">
                        {region.users.toLocaleString()}
                      </td>
                      <td className="px-6 py-3 text-sm text-right text-purple-600 font-semibold">
                        {(region.bookCollections / region.users).toFixed(2)}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SebaranPengguna;
