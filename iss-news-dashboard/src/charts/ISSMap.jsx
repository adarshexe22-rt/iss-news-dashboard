import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix leafet default icon issue
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl,
  iconUrl,
  shadowUrl,
});

// Custom ISS Icon
const issIcon = new L.Icon({
  iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/International_Space_Station.svg',
  iconSize: [50, 30],
  iconAnchor: [25, 15],
  popupAnchor: [0, -15],
});

const MapUpdater = ({ position }) => {
  const map = useMap();
  useEffect(() => {
    if (position && position.latitude && position.longitude) {
      map.setView([position.latitude, position.longitude], map.getZoom());
    }
  }, [position, map]);
  return null;
};

const ISSMap = ({ position, history }) => {
  if (!position) {
    return <div className="h-full w-full bg-slate-100 dark:bg-zinc-800 animate-pulse rounded-xl flex items-center justify-center text-sm text-slate-500">Loading Map...</div>;
  }

  const polylinePositions = history.map(p => [p.latitude, p.longitude]);

  return (
    <div className="h-full w-full rounded-xl overflow-hidden relative border border-slate-200 dark:border-zinc-800">
      <MapContainer 
        center={[position.latitude, position.longitude]} 
        zoom={3} 
        style={{ height: '100%', width: '100%', zIndex: 0 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {polylinePositions.length > 1 && (
          <Polyline positions={polylinePositions} color="red" weight={2} dashArray="5, 10" />
        )}
        
        <Marker position={[position.latitude, position.longitude]} icon={issIcon}>
          <Popup className="text-xs">
            <div className="font-semibold text-sm mb-1">ISS Location</div>
            <div>Lat: {position.latitude.toFixed(4)}</div>
            <div>Lon: {position.longitude.toFixed(4)}</div>
            <div>Speed: {position.speed ? position.speed.toFixed(2) : 0} km/h</div>
          </Popup>
        </Marker>

        <MapUpdater position={position} />
      </MapContainer>
    </div>
  );
};

export default ISSMap;
