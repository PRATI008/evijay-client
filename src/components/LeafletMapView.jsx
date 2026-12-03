import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import { MapPin } from 'lucide-react';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

export default function LeafletMapView({ vehicles = [] }) {
  const tileUrl =
    import.meta.env.VITE_MAP_TILE_URL || 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

  const validVehicles = vehicles.filter(
    (v) => v.lastLocation?.latitude != null && v.lastLocation?.longitude != null
  );

  if (validVehicles.length === 0) {
    return (
      <div className="bg-slate-50 border border-[#E5EAF1] rounded-xl p-8 text-center text-sm text-[#718096] flex flex-col items-center gap-2">
        <MapPin className="w-6 h-6 text-[#16B8A6]" />
        <p>No assigned vehicles have reported GPS coordinates yet.</p>
      </div>
    );
  }

  const center = [
    validVehicles[0].lastLocation.latitude,
    validVehicles[0].lastLocation.longitude,
  ];

  return (
    <div className="w-full h-80 rounded-xl overflow-hidden border border-[#E5EAF1] z-0">
      <MapContainer center={center} zoom={12} className="w-full h-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url={tileUrl}
        />
        {validVehicles.map((v) => (
          <Marker
            key={v._id}
            position={[v.lastLocation.latitude, v.lastLocation.longitude]}
          >
            <Popup>
              <div className="text-xs leading-relaxed">
                <div className="font-bold text-[#172B42]">
                  {v.registrationNumber || v.vehicleCode}
                </div>
                <div className="text-[#718096]">
                  Last Update:{' '}
                  {v.lastLocation?.timestamp
                    ? new Date(v.lastLocation.timestamp).toLocaleString()
                    : 'Never'}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

