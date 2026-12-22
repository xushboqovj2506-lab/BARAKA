import { describe, expect, it } from 'vitest';
import { cheapestFuel, compareDistance, comparePrices, describeAge, formatDistance, haversine, isInStock, matchesSearch } from './catalog.js';

const station = { name: 'Oltin Yo‘l AYOQSH', category: 'fuel', address: 'Termiz shahri', fuel: 'AI-95', availability: 'available', price: 11000 };
const service = { name: 'Termiz Avto Servis', type: 'Avtoservis', category: 'service', address: 'Termiz shahri' };
const parts = { name: 'Termiz Avto Do‘kon', category: 'parts', detail: 'Namuna mahsulot: avtomobil moy filtri.', stockStatus: 'out' };

describe('catalog search', () => {
  it('finds the same word with any apostrophe or none', () => {
    for (const query of ['yo‘l', "yo'l", 'yo`l', 'YOL', 'йўл']) expect(matchesSearch(station, query)).toBe(true);
  });
  it('understands Russian words', () => {
    expect(matchesSearch(service, 'автосервис')).toBe(true);
    expect(matchesSearch(station, 'заправка')).toBe(true);
    expect(matchesSearch(service, 'заправка')).toBe(false);
  });
  it('searches the description and needs every word', () => {
    expect(matchesSearch(parts, 'moy filtri')).toBe(true);
    expect(matchesSearch(parts, 'moy akkumulyator')).toBe(false);
    expect(matchesSearch(parts, '  ')).toBe(true);
  });
});

describe('sorting and stock', () => {
  it('puts places without a price last', () => {
    expect([{ price: null }, { price: 5 }, { price: 3 }].sort(comparePrices).map(item => item.price)).toEqual([3, 5, null]);
    expect(comparePrices({}, {})).toBe(0);
  });
  it('puts places without coordinates last', () => {
    const origin = { lat: 37.22, lng: 67.27 };
    const near = { lat: 37.221, lng: 67.271 };
    const far = { lat: 38, lng: 68 };
    expect([{}, far, near].sort((a, b) => compareDistance(origin, a, b))).toEqual([near, far, {}]);
    expect(haversine(origin, origin)).toBe(0);
  });
  it('knows what is in stock', () => {
    expect(isInStock(station)).toBe(true);
    expect(isInStock(parts)).toBe(false);
    expect(isInStock({ category: 'fuel' })).toBe(false);
  });
  it('formats distances', () => {
    expect(formatDistance(0.42)).toBe('420 m');
    expect(formatDistance(3.14)).toBe('3.1 km');
    expect(formatDistance(Infinity)).toBe('');
  });
});

describe('price board', () => {
  const offer = (price, more) => ({ category: 'fuel', fuel: 'AI-92', priceUnit: 'so‘m/litr', availability: 'available', price, ...more });
  it('shows the cheapest offer that is in stock and priced per litre', () => {
    const places = [offer(9000, { availability: 'out' }), offer(100, { priceUnit: 'so‘m' }), offer(11000), offer(10500, { availability: 'limited' })];
    expect(cheapestFuel(places, 'AI-92').price).toBe(10500);
    expect(cheapestFuel(places, 'AI-95')).toBe(null);
  });
});

describe('price age', () => {
  const now = Date.parse('2026-12-23T12:00:00Z');
  it('marks prices older than three days', () => {
    expect(describeAge('2026-12-23T10:00:00Z', 'uz-UZ', now)).toEqual({ text: '2 soat oldin', stale: false });
    expect(describeAge('2026-12-18T12:00:00Z', 'uz-UZ', now)).toEqual({ text: '5 kun oldin', stale: true });
  });
  it('shows nothing for a missing date', () => {
    expect(describeAge(undefined, 'uz-UZ', now)).toBe(null);
  });
});
