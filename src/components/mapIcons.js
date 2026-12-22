import L from 'leaflet';

// Drawn with CSS: Leaflet's default image marker is not found after a Vite build.
export const placeIcon = L.divIcon({ className: 'map-pin', html: '<span></span>', iconSize: [22, 22], iconAnchor: [11, 11] });
export const userIcon = L.divIcon({ className: 'map-pin map-pin-user', html: '<span></span>', iconSize: [22, 22], iconAnchor: [11, 11] });

export const TERMIZ_CENTER = [37.224, 67.278];
export const TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
export const TILE_CREDIT = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
