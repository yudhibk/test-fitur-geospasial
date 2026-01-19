import { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import * as d3 from 'd3';

// Indonesia provinces GeoJSON (Point features with coordinates)
const indonesiaGeoData = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { name: 'Jawa Barat', value: 2850, region: 'Bandung' },
      geometry: { type: 'Point', coordinates: [106.806, -6.5971] }
    },
    {
      type: 'Feature',
      properties: { name: 'Jawa Timur', value: 3200, region: 'Surabaya' },
      geometry: { type: 'Point', coordinates: [112.7521, -7.2575] }
    },
    {
      type: 'Feature',
      properties: { name: 'DKI Jakarta', value: 4500, region: 'Jakarta' },
      geometry: { type: 'Point', coordinates: [106.8456, -6.2088] }
    },
    {
      type: 'Feature',
      properties: { name: 'Jawa Tengah', value: 2400, region: 'Semarang' },
      geometry: { type: 'Point', coordinates: [110.4167, -6.9667] }
    },
    {
      type: 'Feature',
      properties: { name: 'Yogyakarta', value: 2700, region: 'Yogyakarta' },
      geometry: { type: 'Point', coordinates: [110.3695, -7.7956] }
    },
    {
      type: 'Feature',
      properties: { name: 'Sumatera Utara', value: 1800, region: 'Medan' },
      geometry: { type: 'Point', coordinates: [98.6722, 3.1957] }
    },
    {
      type: 'Feature',
      properties: { name: 'Sumatera Selatan', value: 1500, region: 'Palembang' },
      geometry: { type: 'Point', coordinates: [104.7461, -2.9277] }
    },
    {
      type: 'Feature',
      properties: { name: 'Kalimantan Timur', value: 1000, region: 'Balikpapan' },
      geometry: { type: 'Point', coordinates: [116.8328, -1.2655] }
    },
    {
      type: 'Feature',
      properties: { name: 'Sulawesi Selatan', value: 1600, region: 'Makassar' },
      geometry: { type: 'Point', coordinates: [119.4327, -5.1477] }
    },
    {
      type: 'Feature',
      properties: { name: 'Bali', value: 1400, region: 'Denpasar' },
      geometry: { type: 'Point', coordinates: [115.2126, -8.6705] }
    }
  ]
};

const IndonesiaChoropleth = ({ regionData }) => {
  const svgRef = useRef();
  const containerRef = useRef();

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    // Get container dimensions
    const containerWidth = containerRef.current.clientWidth || 800;
    const containerHeight = 400;

    // Create value map dari regionData - map province names to book collections
    const valueMap = {};
    const provinceMap = {
      'DKI Jakarta': 4500,
      'Jawa Barat': 2850,
      'Jawa Timur': 3200,
      'Jawa Tengah': 2400,
      'Yogyakarta': 2700,
      'Sumatera Utara': 1800,
      'Sumatera Selatan': 1500,
      'Kalimantan Timur': 1000,
      'Sulawesi Selatan': 1600,
      'Bali': 1400
    };

    regionData.forEach(region => {
      // Map regionData to matching province names
      const provinceName = region.province || region.name;
      valueMap[provinceName] = region.bookCollections;
    });

    // Merge with defaults for unmapped provinces
    Object.assign(valueMap, provinceMap);

    // Calculate bounds for all features to auto-fit
    const coordinates = indonesiaGeoData.features.map(f => f.geometry.coordinates);
    const minLng = Math.min(...coordinates.map(c => c[0]));
    const maxLng = Math.max(...coordinates.map(c => c[0]));
    const minLat = Math.min(...coordinates.map(c => c[1]));
    const maxLat = Math.max(...coordinates.map(c => c[1]));
    const centerLng = (minLng + maxLng) / 2;
    const centerLat = (minLat + maxLat) / 2;

    // Calculate appropriate scale based on bounds
    const latDiff = maxLat - minLat;
    const lngDiff = maxLng - minLng;
    const scale = Math.min(
      (containerWidth * 0.8) / (lngDiff * Math.cos((centerLat * Math.PI) / 180)),
      (containerHeight * 0.8) / latDiff
    ) * 111000; // Approximate pixels per degree

    // D3 projection untuk Indonesia dengan auto-fit
    const projection = d3.geoMercator()
      .center([centerLng, centerLat])
      .scale(scale)
      .translate([containerWidth / 2, containerHeight / 2]);

    // Clear previous content
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    // Setup SVG with proper sizing
    svg
      .attr('width', containerWidth)
      .attr('height', containerHeight)
      .attr('viewBox', `0 0 ${containerWidth} ${containerHeight}`)
      .style('background-color', '#f0f9ff');

    // Add grid lines
    const g = svg.append('g').attr('class', 'grid');
    
    // Add horizontal grid lines
    for (let lat = Math.ceil(minLat); lat <= Math.floor(maxLat); lat += 2) {
      const point1 = projection([minLng, lat]);
      const point2 = projection([maxLng, lat]);
      if (point1 && point2) {
        g.append('line')
          .attr('x1', point1[0])
          .attr('y1', point1[1])
          .attr('x2', point2[0])
          .attr('y2', point2[1])
          .style('stroke', '#e5e7eb')
          .style('stroke-dasharray', '2,2')
          .style('stroke-width', 1);
      }
    }

    // Add vertical grid lines
    for (let lng = Math.ceil(minLng); lng <= Math.floor(maxLng); lng += 2) {
      const point1 = projection([lng, minLat]);
      const point2 = projection([lng, maxLat]);
      if (point1 && point2) {
        g.append('line')
          .attr('x1', point1[0])
          .attr('y1', point1[1])
          .attr('x2', point2[0])
          .attr('y2', point2[1])
          .style('stroke', '#e5e7eb')
          .style('stroke-dasharray', '2,2')
          .style('stroke-width', 1);
      }
    }

    const circlesGroup = svg.append('g').attr('class', 'circles');

    // Color scale
    const maxValue = Math.max(...Object.values(valueMap).filter(v => v > 0));
    const colorScale = d3.scaleLinear()
      .domain([0, maxValue])
      .range(['#d1fae5', '#dc2626']);

    // Add circles for each province
    circlesGroup.selectAll('circle')
      .data(indonesiaGeoData.features)
      .enter()
      .append('circle')
      .attr('cx', d => {
        const coords = d.geometry.coordinates;
        const projected = projection(coords);
        return projected ? projected[0] : 0;
      })
      .attr('cy', d => {
        const coords = d.geometry.coordinates;
        const projected = projection(coords);
        return projected ? projected[1] : 0;
      })
      .attr('r', d => {
        const value = valueMap[d.properties.name] || 0;
        return Math.max(8, Math.sqrt(value / Math.PI) * 1.5);
      })
      .attr('fill', d => {
        const value = valueMap[d.properties.name] || 0;
        return colorScale(value);
      })
      .attr('opacity', 0.85)
      .attr('stroke', 'white')
      .attr('stroke-width', 2.5)
      .style('cursor', 'pointer')
      .on('mouseover', function(event) {
        d3.select(this)
          .attr('opacity', 1)
          .attr('stroke-width', 3.5);
        
        const data = d3.select(this).datum();
        const value = valueMap[data.properties.name] || 0;
        
        // Show tooltip
        tooltip.style('opacity', 1)
          .html(`
            <strong>${data.properties.name}</strong><br/>
            Koleksi: ${value.toLocaleString()}<br/>
            Kota: ${data.properties.region}
          `)
          .style('left', event.pageX + 10 + 'px')
          .style('top', event.pageY - 28 + 'px');
      })
      .on('mouseout', function() {
        d3.select(this)
          .attr('opacity', 0.85)
          .attr('stroke-width', 2.5);
        
        tooltip.style('opacity', 0);
      });

    // Add labels for each province
    svg.selectAll('text')
      .data(indonesiaGeoData.features)
      .enter()
      .append('text')
      .attr('x', d => {
        const coords = d.geometry.coordinates;
        const projected = projection(coords);
        return projected ? projected[0] : 0;
      })
      .attr('y', d => {
        const coords = d.geometry.coordinates;
        const projected = projection(coords);
        return projected ? projected[1] + 25 : 0;
      })
      .attr('text-anchor', 'middle')
      .style('font-size', '11px')
      .style('font-weight', '600')
      .style('fill', '#374151')
      .style('pointer-events', 'none')
      .text(d => d.properties.region);

    // Add tooltip
    const tooltip = d3.select('body')
      .append('div')
      .style('position', 'absolute')
      .style('background-color', '#1f2937')
      .style('color', 'white')
      .style('padding', '8px 12px')
      .style('border-radius', '4px')
      .style('font-size', '12px')
      .style('opacity', 0)
      .style('pointer-events', 'none')
      .style('z-index', '1000')
      .style('transition', 'opacity 0.2s');

    return () => {
      tooltip.remove();
    };
  }, [regionData]);

  return (
    <div ref={containerRef} className="w-full bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">
        Choropleth: Sebaran Koleksi Buku per Provinsi
      </h3>
      <div style={{ width: '100%', height: '400px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <svg 
          ref={svgRef} 
          style={{ 
            width: '100%', 
            height: '100%',
            maxWidth: '100%',
            border: '1px solid #e5e7eb',
            borderRadius: '8px'
          }}
        ></svg>
      </div>
      
      <div className="mt-6 p-4 bg-gray-50 rounded">
        <h4 className="font-semibold text-gray-800 mb-3">Keterangan Warna</h4>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full" style={{backgroundColor: '#d1fae5'}}></div>
            <span className="text-sm text-gray-700">Rendah</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full" style={{backgroundColor: '#f59e0b'}}></div>
            <span className="text-sm text-gray-700">Sedang</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full" style={{backgroundColor: '#dc2626'}}></div>
            <span className="text-sm text-gray-700">Tinggi</span>
          </div>
        </div>
      </div>
    </div>
  );
};

IndonesiaChoropleth.propTypes = {
  regionData: PropTypes.arrayOf(
    PropTypes.shape({
      province: PropTypes.string,
      bookCollections: PropTypes.number,
      region: PropTypes.string,
    })
  ).isRequired,
};

export default IndonesiaChoropleth;
