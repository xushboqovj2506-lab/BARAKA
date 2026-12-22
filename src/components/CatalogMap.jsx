import 'leaflet/dist/leaflet.css';
import { useEffect } from 'react';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import { isValidCoordinate } from '../lib/validation.js';
import { placeIcon, TERMIZ_CENTER, TILE_CREDIT, TILE_URL, userIcon } from './mapIcons.js';

function FollowCenter({ center }) {
  const map = useMap();
  const lat = center ? Number(center.lat) : null;
  const lng = center ? Number(center.lng) : null;
  useEffect(() => {
    if (lat === null || lng === null) return;
    map.flyTo([lat, lng], Math.max(map.getZoom(), 14), { animate: true, duration: 0.6 });
  }, [lat, lng, map]);
  return null;
}

export default function CatalogMap({ places, center, userLocation, onSelect }) {
  return (
    <MapContainer center={center ? [Number(center.lat), Number(center.lng)] : TERMIZ_CENTER} zoom={13} scrollWheelZoom={false}>
      <FollowCenter center={center} />
      <TileLayer attribution={TILE_CREDIT} url={TILE_URL} />
      {userLocation && (
        <Marker position={[userLocation.lat, userLocation.lng]} icon={userIcon} alt="Sizning joylashuvingiz">
          <Popup>Sizning joylashuvingiz</Popup>
        </Marker>
      )}
      {places.filter(place => isValidCoordinate(place.lat, place.lng)).map(place => (
        <Marker
          key={place.id}
          position={[Number(place.lat), Number(place.lng)]}
          icon={placeIcon(place)}
          alt={place.name}
          eventHandlers={{ click: () => onSelect(place) }}
        >
          <Popup><b>{place.name}</b><br />{place.address}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
