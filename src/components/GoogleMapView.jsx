import { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';

let googleMapsPromise = null;
function loadGoogleMaps(apiKey) {
  if (window.google?.maps) return Promise.resolve(window.google.maps);
  if (googleMapsPromise) return googleMapsPromise;
  googleMapsPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}`;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve(window.google.maps);
    script.onerror = () => reject(new Error('Failed to load Google Maps JavaScript API'));
    document.head.appendChild(script);
  });
  return googleMapsPromise;
}

export default function GoogleMapView({ vehicles = [], selectedVehicleId = '' }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);
  const [mapError, setMapError] = useState('');
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  const validVehicles = vehicles.filter(
    (v) => v.lastLocation?.latitude != null && v.lastLocation?.longitude != null
  );

  useEffect(() => {
    if (!apiKey || !mapRef.current) return;
    let cancelled = false;

    loadGoogleMaps(apiKey)
      .then((maps) => {
        if (cancelled || !mapRef.current) return;
        const center = validVehicles.length > 0
          ? { lat: validVehicles[0].lastLocation.latitude, lng: validVehicles[0].lastLocation.longitude }
          : { lat: 26.8467, lng: 80.9462 };

        if (!mapInstanceRef.current) {
          mapInstanceRef.current = new maps.Map(mapRef.current, {
            center,
            zoom: 12,
            mapTypeControl: false,
            streetViewControl: false,
          });
        }

        markersRef.current.forEach((m) => m.setMap(null));
        markersRef.current = [];

        const infoWindow = new maps.InfoWindow();
        validVehicles.forEach((v) => {
          const pos = { lat: v.lastLocation.latitude, lng: v.lastLocation.longitude };
          const marker = new maps.Marker({
            position: pos,
            map: mapInstanceRef.current,
            title: v.vehicleCode,
          });
          marker.addListener('click', () => {
            const lastUpdated = v.lastLocation?.timestamp
              ? new Date(v.lastLocation.timestamp).toLocaleString()
              : 'Never';
            infoWindow.setContent(`
              <div style="font-family:Inter,sans-serif;font-size:12px;line-height:1.5;">
                <strong>${v.vehicleCode}</strong><br/>
                Last Update: ${lastUpdated}
              </div>
            `);
            infoWindow.open(mapInstanceRef.current, marker);
          });
          if (selectedVehicleId && v._id === selectedVehicleId) {
            mapInstanceRef.current.panTo(pos);
            mapInstanceRef.current.setZoom(15);
          }
          markersRef.current.push(marker);
        });
      })
      .catch((err) => {
        if (!cancelled) setMapError(err.message);
      });

    return () => { cancelled = true; };
  }, [apiKey, vehicles, selectedVehicleId]);

  if (!apiKey) {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-sm text-amber-900 flex items-start gap-3">
        <MapPin className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <strong>Google Maps API Key Not Configured:</strong> Set <code>VITE_GOOGLE_MAPS_API_KEY</code> in <code>client/.env</code> to render the live Google Map.
        </div>
      </div>
    );
  }

  if (mapError) {
    return <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-[#E05252]">{mapError}</div>;
  }

  return <div ref={mapRef} className="w-full h-80 rounded-xl border border-[#E5EAF1] bg-slate-100" />;
}

