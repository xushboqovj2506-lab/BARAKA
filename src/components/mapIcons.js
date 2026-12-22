import L from 'leaflet';

// Drawn with CSS: Leaflet's default image marker is not found after a Vite build.
// Fuel pins carry the price. Only a number goes into the HTML, never text typed by a business.
export function placeIcon(place) {
  const price = place?.category === 'fuel' ? Number(place.price) : 0;
  const kind = ['fuel', 'service', 'wash', 'parts'].includes(place?.category) ? place.category : 'fuel';
  const html = price > 0 ? '<span>' + price.toLocaleString('ru-RU') + '</span>' : '<span class="pin-dot"></span>';
  return L.divIcon({ className: 'map-pin map-pin-' + kind, html, iconSize: [30, 30], iconAnchor: [15, 30] });
}
export const userIcon = L.divIcon({ className: 'map-pin map-pin-user', html: '<span class="pin-dot"></span>', iconSize: [26, 26], iconAnchor: [13, 13] });

export const TERMIZ_CENTER = [37.224, 67.278];
export const TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
export const TILE_CREDIT = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
