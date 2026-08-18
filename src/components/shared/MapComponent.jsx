import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default Leaflet icon paths in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Component to dynamically recenter map
function MapUpdater({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center && center.length === 2 && !isNaN(center[0]) && !isNaN(center[1])) {
      map.setView(center, map.getZoom());
      map.invalidateSize();
    }
  }, [center, map]);
  return null;
}

export default function MapComponent({ places = [], defaultCenter = [20.5937, 78.9629], height = '200px' }) {
  // Try to find the first valid coordinate to center the map
  const centerPlace = places.find(p => p.latitude && p.longitude);
  const mapCenter = centerPlace ? [centerPlace.latitude, centerPlace.longitude] : defaultCenter;

  if (!places || places.length === 0) {
    return (
      <div className="bg-gray-100 flex items-center justify-center text-gray-400 font-medium rounded-lg" style={{ height }}>
        Map Data Unavailable
      </div>
    );
  }

  return (
    <div style={{ height, width: '100%', borderRadius: '0.5rem', overflow: 'hidden', position: 'relative', zIndex: 0 }}>
      <MapContainer 
        center={mapCenter} 
        zoom={12} 
        scrollWheelZoom={false} 
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {places.map((place, idx) => (
          place.latitude && place.longitude && !isNaN(place.latitude) && !isNaN(place.longitude) ? (
            <Marker key={place.id || idx} position={[place.latitude, place.longitude]}>
              <Popup>
                <strong>{place.name}</strong>
              </Popup>
            </Marker>
          ) : null
        ))}
        <MapUpdater center={mapCenter} />
      </MapContainer>
    </div>
  );
}
