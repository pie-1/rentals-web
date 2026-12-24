import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { FiNavigation, FiMapPin } from 'react-icons/fi';
import { shopIcon, customerIcon } from './mapIcons';

function Recenter({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) map.setView(position, 13);
  }, [position, map]);
  return null;
}

function haversineKm(a, b) {
  const R = 6371;
  const dLat = ((b[0] - a[0]) * Math.PI) / 180;
  const dLng = ((b[1] - a[1]) * Math.PI) / 180;
  const lat1 = (a[0] * Math.PI) / 180;
  const lat2 = (b[0] * Math.PI) / 180;
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export default function RentalsMap({ vehicles = [], height = 420, allowLocation = true }) {
  const [userPos, setUserPos] = useState(null);
  const [locError, setLocError] = useState('');
  const [selected, setSelected] = useState(null);

  const points = vehicles.filter(
    (v) => v.pickupLocation?.lat && v.pickupLocation?.lng,
  );

  const defaultCenter = [27.7172, 85.324];
  const center =
    userPos ||
    (points[0]
      ? [points[0].pickupLocation.lat, points[0].pickupLocation.lng]
      : defaultCenter);

  const requestLocation = () => {
    if (!navigator.geolocation) return setLocError('Geolocation not supported');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserPos([pos.coords.latitude, pos.coords.longitude]);
        setLocError('');
      },
      () => setLocError('Location permission denied'),
      { enableHighAccuracy: true, timeout: 8000 },
    );
  };

  const selectedVehicle = vehicles.find((v) => v._id === selected);
  const routeTo =
    selectedVehicle && userPos && selectedVehicle.pickupLocation?.lat
      ? [
          userPos,
          [
            selectedVehicle.pickupLocation.lat,
            selectedVehicle.pickupLocation.lng,
          ],
        ]
      : null;

  const distanceKm = routeTo
    ? haversineKm(routeTo[0], routeTo[1]).toFixed(1)
    : null;

  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-ink-100"
      style={{ height }}
    >
      <MapContainer
        center={center}
        zoom={12}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Recenter position={userPos} />

        {userPos && (
          <Marker position={userPos} icon={customerIcon}>
            <Popup>You are here</Popup>
          </Marker>
        )}

        {points.map((v) => (
          <Marker
            key={v._id}
            position={[v.pickupLocation.lat, v.pickupLocation.lng]}
            icon={shopIcon}
            eventHandlers={{ click: () => setSelected(v._id) }}
          >
            <Popup>
              <div className="w-44">
                <p className="font-semibold text-sm">{v.title}</p>
                <p className="text-xs text-gray-500">{v.pickupLocation.name}</p>
                <a
                  href={`/vehicles/${v._id}`}
                  className="mt-1 inline-block text-xs font-semibold text-brand-600"
                >
                  View details →
                </a>
              </div>
            </Popup>
          </Marker>
        ))}

        {routeTo && (
          <Polyline
            positions={routeTo}
            pathOptions={{ color: '#1e5be4', weight: 4, dashArray: '6 6' }}
          />
        )}
      </MapContainer>

      <div className="absolute left-3 top-3 z-[1000] flex flex-col gap-2">
        {allowLocation && (
          <button
            type="button"
            onClick={requestLocation}
            className="btn btn-primary px-3 py-2 text-xs shadow-hover"
          >
            <FiNavigation size={14} />{' '}
            {userPos ? 'Update my location' : 'Share my location'}
          </button>
        )}

        {selectedVehicle && routeTo && (
          <div className="rounded-xl bg-white/95 px-3 py-2 text-xs shadow-card">
            <p className="flex items-center gap-1 font-semibold">
              <FiMapPin size={12} /> {selectedVehicle.title}
            </p>
            <p className="mt-0.5 text-ink-500">
              {distanceKm} km away (straight line)
            </p>
          </div>
        )}

        {locError && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-1.5 text-xs text-red-700">
            {locError}
          </div>
        )}
      </div>
    </div>
  );
}