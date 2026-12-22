import { isValidCoordinate, normalizeSearchQuery } from './validation.js';

// Words people type for each category, already in the folded form of normalizeSearchQuery.
const CATEGORY_WORDS = {
  fuel: 'ayoqsh azs benzin zapravka yoqilgi toplivo fuel petrol',
  service: 'avtoservis servis usta remont sto tamirlash service repair',
  wash: 'avtoyuvish yuvish moyka avtomoyka car wash',
  parts: 'ehtiyot qismlar zapchasti zapchast dokon magazin parts shop'
};

export function matchesSearch(place, query) {
  const words = normalizeSearchQuery(query).split(' ').filter(Boolean);
  if (!words.length) return true;
  const text = [
    place.name, place.type, place.address, place.providerName, place.productBrand, place.productGroup,
    place.productCompatibility, place.productCode, place.fuel, place.promotion, place.detail
  ].filter(Boolean).map(value => normalizeSearchQuery(value, 1000)).join(' ') + ' ' + (CATEGORY_WORDS[place.category] || '');
  return words.every(word => text.includes(word));
}

export function isInStock(place) {
  if (place.category === 'fuel') return ['available', 'limited'].includes(place.availability);
  if (place.category === 'parts') return ['available', 'limited'].includes(place.stockStatus);
  return true;
}

export function comparePrices(a, b) {
  const first = a.price ?? Infinity;
  const second = b.price ?? Infinity;
  return first === second ? 0 : first - second;
}

// The best offer for one fuel: in stock, priced per litre.
export function cheapestFuel(places, type) {
  return places
    .filter(place => place.category === 'fuel' && place.fuel === type && place.priceUnit === 'so‘m/litr' && place.price > 0 && isInStock(place))
    .sort(comparePrices)[0] || null;
}

export function haversine(a, b) {
  if (!isValidCoordinate(a?.lat, a?.lng) || !isValidCoordinate(b?.lat, b?.lng)) return Infinity;
  const rad = value => value * Math.PI / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

export function compareDistance(origin, a, b) {
  const first = haversine(origin, a);
  const second = haversine(origin, b);
  return first === second ? 0 : first - second;
}

export function formatDistance(km) {
  if (!Number.isFinite(km)) return '';
  return km < 1 ? Math.max(10, Math.round(km * 100) * 10) + ' m' : km.toFixed(1) + ' km';
}

const DAY = 24 * 60 * 60 * 1000;
export const STALE_AFTER_DAYS = 3;

export function describeAge(value, localeTag = 'uz-UZ', now = Date.now()) {
  const time = Date.parse(value || '');
  if (!Number.isFinite(time)) return null;
  const age = Math.max(0, now - time);
  const [amount, unit, uz] = age < 60 * 60 * 1000
    ? [Math.max(1, Math.round(age / 60000)), 'minute', 'daqiqa']
    : age < DAY
      ? [Math.round(age / 3600000), 'hour', 'soat']
      : [Math.round(age / DAY), 'day', 'kun'];
  const text = localeTag.startsWith('uz')
    ? amount + ' ' + uz + ' oldin'
    : new Intl.RelativeTimeFormat(localeTag, { numeric: 'always' }).format(-amount, unit);
  return { text, stale: age > STALE_AFTER_DAYS * DAY };
}
