import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const BASECAMP_COORDS: [number, number] = [-7.5459772, 110.8217266];
const COVERAGE_RADIUS_METERS = 15000;

/**
 * Interactive OpenStreetMap showing the therapist's basecamp in Solo
 * and the ±15 km home-service coverage radius.
 */
export default function ServiceAreaMap() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const map = L.map(el, {
      center: BASECAMP_COORDS,
      zoom: 11,
      scrollWheelZoom: false
    });

    L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: 'Tiles &copy; Esri',
        maxZoom: 19
      }
    ).addTo(map);

    const coverageCircle = L.circle(BASECAMP_COORDS, {
      radius: COVERAGE_RADIUS_METERS,
      color: '#B8733B',
      weight: 2,
      fillColor: '#B8733B',
      fillOpacity: 0.14
    }).addTo(map);

    L.circleMarker(BASECAMP_COORDS, {
      radius: 7,
      color: '#FDFBF7',
      weight: 2,
      fillColor: '#1B3324',
      fillOpacity: 1
    })
      .addTo(map)
      .bindPopup('<strong>Swastika Pijat Solo</strong><br/>Titik keberangkatan (Radius ± 15 km)');

    map.fitBounds(coverageCircle.getBounds(), { padding: [12, 12] });

    return () => {
      map.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-60 rounded-xl overflow-hidden border border-[#F7F4EE]/15 bg-[#1B3324] relative z-0"
      aria-label="Peta area jangkauan layanan radius 15 km di Kota Solo"
    />
  );
}
