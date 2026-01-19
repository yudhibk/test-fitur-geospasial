import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet marker icons
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

L.Marker.prototype.setIcon(DefaultIcon);

const IndonesiaMap = ({ regionData }) => {
  // const [selectedRegion, setSelectedRegion] = useState(null);
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    // Indonesia coordinates (center)
    const indonesiaCenter = [-2.5489, 113.9213];

    if (!mapRef.current) return;

    // Destroy previous map if exists
    if (mapInstanceRef.current) {
      try {
        mapInstanceRef.current.remove();
      } catch (e) {
        console.warn('Error removing map:', e);
      }
    }

    // Wait a tick to ensure DOM is ready
    const timeoutId = setTimeout(() => {
      try {
        // Create map
        const map = L.map(mapRef.current, { 
          preferCanvas: false,
          zoomControl: true,
          attributionControl: true
        }).setView(indonesiaCenter, 4);
        
        mapInstanceRef.current = map;

        // Add tile layer from OpenStreetMap
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap contributors',
          maxZoom: 19,
          minZoom: 4
        }).addTo(map);

        // Function to determine color based on book collections
        const getColor = (value) => {
          const maxValue = Math.max(...regionData.map(r => r.bookCollections));
          const intensity = value / maxValue;
          
          if (intensity > 0.8) return '#dc2626'; // red
          if (intensity > 0.6) return '#f59e0b'; // amber
          if (intensity > 0.4) return '#eab308'; // yellow
          if (intensity > 0.2) return '#84cc16'; // lime
          return '#22c55e'; // green
        };

        // Add markers for each region
        regionData.forEach((region) => {
          const color = getColor(region.bookCollections);
          const size = Math.sqrt(region.bookCollections) * 0.3;

          // Create custom icon
          const iconHtml = `
            <div style="
              background-color: ${color} !important;
              width: ${Math.max(20, size)}px !important;
              height: ${Math.max(20, size)}px !important;
              border-radius: 50% !important;
              border: 3px solid white !important;
              box-shadow: 0 2px 8px rgba(0,0,0,0.3) !important;
              display: flex !important;
              align-items: center !important;
              justify-content: center !important;
              font-size: 10px !important;
              font-weight: bold !important;
              color: white !important;
            ">
            </div>
          `;

          const icon = L.divIcon({
            html: iconHtml,
            className: '',
            iconSize: [Math.max(20, size), Math.max(20, size)],
            iconAnchor: [Math.max(10, size / 2), Math.max(10, size / 2)],
            popupAnchor: [0, -Math.max(10, size / 2)]
          });

          const marker = L.marker(region.coordinates, { icon }).addTo(map);

          // Popup on click
          marker.bindPopup(`
            <div style="font-family: Arial, sans-serif; width: 200px;">
              <h4 style="margin: 0 0 8px 0; font-size: 14px; font-weight: bold;">${region.name}</h4>
              <p style="margin: 4px 0; font-size: 12px;"><strong>Provinsi:</strong> ${region.province}</p>
              <p style="margin: 4px 0; font-size: 12px;"><strong>Koleksi Buku:</strong> ${region.bookCollections.toLocaleString()}</p>
              <p style="margin: 4px 0; font-size: 12px;"><strong>Pengguna:</strong> ${region.users.toLocaleString()}</p>
            </div>
          `);

          // marker.on('click', () => setSelectedRegion(region));
        });
      } catch (error) {
        console.error('Error initializing map:', error);
      }
    }, 100);

    // Cleanup function
    return () => {
      clearTimeout(timeoutId);
      if (mapInstanceRef.current) {
        try {
          mapInstanceRef.current.remove();
          mapInstanceRef.current = null;
        } catch (e) {
          console.warn('Error cleaning up map:', e);
        }
      }
    };
  }, [regionData]);

  return (
    <div className="w-full bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-xl font-bold text-gray-800">Peta Sebaran Pengguna di Indonesia</h3>
        <p className="text-sm text-gray-600 mt-2">Ukuran lingkaran menunjukkan jumlah koleksi buku. Klik untuk detail lebih lanjut.</p>
      </div>
      
      <div className="flex gap-6 p-6" style={{minHeight: '500px'}}>
        <div ref={mapRef} style={{flex: 1, minHeight: '500px', borderRadius: '8px', border: '1px solid #e5e7eb', overflow: 'hidden'}} />
        
        {/* {selectedRegion && (
          <div className="w-64 bg-gray-50 p-4 rounded-lg border border-gray-200">
            <h4 className="text-lg font-bold text-gray-800 mb-4">{selectedRegion.name}</h4>
            <div className="space-y-3">
              <div className="p-3 bg-white rounded border border-gray-200">
                <p className="text-xs text-gray-600">Provinsi</p>
                <p className="text-sm font-semibold text-gray-800">{selectedRegion.province}</p>
              </div>
              <div className="p-3 bg-white rounded border border-gray-200">
                <p className="text-xs text-gray-600">Koleksi Buku</p>
                <p className="text-2xl font-bold text-blue-600">{selectedRegion.bookCollections.toLocaleString()}</p>
              </div>
              <div className="p-3 bg-white rounded border border-gray-200">
                <p className="text-xs text-gray-600">Pengguna Aktif</p>
                <p className="text-2xl font-bold text-green-600">{selectedRegion.users.toLocaleString()}</p>
              </div>
              <div className="p-3 bg-white rounded border border-gray-200">
                <p className="text-xs text-gray-600">Rata-rata Koleksi/Pengguna</p>
                <p className="text-lg font-semibold text-purple-600">
                  {(selectedRegion.bookCollections / selectedRegion.users).toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        )} */}
      </div>

      {/* Legend */}
      <div className="p-6 border-t border-gray-200 bg-gray-50">
        <h4 className="font-semibold text-gray-800 mb-3">Keterangan Warna Marker</h4>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-5">
            <div 
              className="w-[20px] h-[20px] rounded-full border-2 border-white" 
              style={{backgroundColor: '#dc2626', boxShadow: '0 2px 4px rgba(0,0,0,0.2)'}}
            ></div>
            <div className="text-sm text-gray-700">Sangat Tinggi {'>80%'}</div>
          </div>
          <div className="flex items-center gap-5">
            <div 
              className="w-[20px] h-[20px] rounded-full border-2 border-white" 
              style={{backgroundColor: '#f59e0b', boxShadow: '0 2px 4px rgba(0,0,0,0.2)'}}
            ></div>
            <div className="text-sm text-gray-700">Tinggi 60-80%</div>
          </div>
          <div className="flex items-center gap-5">
            <div 
              className="w-[20px] h-[20px] rounded-full border-2 border-white" 
              style={{backgroundColor: '#eab308', boxShadow: '0 2px 4px rgba(0,0,0,0.2)'}}
            ></div>
            <div className="text-sm text-gray-700">Sedang 40-60%</div>
          </div>
          <div className="flex items-center gap-5">
            <div 
              className="w-[20px] h-[20px] rounded-full border-2 border-white" 
              style={{backgroundColor: '#22c55e', boxShadow: '0 2px 4px rgba(0,0,0,0.2)'}}
            ></div>
            <div className="text-sm text-gray-700">Rendah {'<40%'}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

IndonesiaMap.propTypes = {
  regionData: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      name: PropTypes.string,
      province: PropTypes.string,
      bookCollections: PropTypes.number,
      users: PropTypes.number,
      coordinates: PropTypes.arrayOf(PropTypes.number),
    })
  ).isRequired,
};

export default IndonesiaMap;
