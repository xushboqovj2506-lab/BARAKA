import { describe, expect, it } from 'vitest';
import {
  isValidCoordinate,
  normalizePhone,
  normalizeSearchQuery,
  toE164,
  validateAuth,
  validateBooking,
  validateHelpRequest,
  validateListing,
  validateReport,
  validateReview
} from './validation.js';

describe('phone and text helpers', () => {
  it('normalizes Uzbekistan phone numbers', () => {
    expect(normalizePhone('+998 90 123 45 67')).toBe('998901234567');
    expect(toE164('90 123 45 67')).toBe('+998901234567');
  });
  it('normalizes search terms and rejects invalid coordinates', () => {
    expect(normalizeSearchQuery('  Cobalt   moyi  ')).toBe('cobalt moyi');
    expect(isValidCoordinate(37.2,67.3)).toBe(true);
    expect(isValidCoordinate(190,67.3)).toBe(false);
  });
});

describe('registration validation', () => {
  const valid={fullName:'Ali Valiyev',phone:'+998 90 123 45 67',password:'SecurePass123',passwordConfirm:'SecurePass123',role:'consumer'};
  it('accepts valid consumer profile', () => expect(validateAuth(valid).valid).toBe(true));
  it('rejects mismatched passwords', () => expect(validateAuth({...valid,passwordConfirm:'Different123'}).valid).toBe(false));
  it('requires provider business details', () => expect(validateAuth({...valid,role:'provider'}).valid).toBe(false));
});

describe('business listing validation', () => {
  const valid={category:'parts',name:'Moy filtri',address:'Termiz, markaziy ko‘cha',phone:'+998 90 123 45 67',hours:'09:00–19:00',price:85000,priceUnit:'so‘m/dona',lat:37.22,lng:67.28};
  it('accepts a complete product listing', () => expect(validateListing(valid).valid).toBe(true));
  it('rejects empty address, zero price and invalid GPS', () => {
    expect(validateListing({...valid,address:''}).valid).toBe(false);
    expect(validateListing({...valid,price:0}).valid).toBe(false);
    expect(validateListing({...valid,lat:120}).valid).toBe(false);
  });
  it('requires secure https image URLs and accepts only known fuel types', () => {
    expect(validateListing({...valid,imageUrl:'http://example.com/image.jpg'}).valid).toBe(false);
    expect(validateListing({...valid,imageUrl:'https://example.com/image.jpg'}).valid).toBe(true);
    const fuel={...valid,category:'fuel',name:'AI-92',priceUnit:'so‘m/litr',fuel:'AI-92',availability:'available'};
    expect(validateListing(fuel).valid).toBe(true);
    expect(validateListing({...fuel,fuel:'Unknown'}).valid).toBe(false);
  });
});

describe('booking, review, roadside and report validation', () => {
  it('only accepts future bookings', () => {
    const now=Date.parse('2026-12-22T00:00:00.000Z');
    expect(validateBooking('2026-12-23T10:00',now).valid).toBe(true);
    expect(validateBooking('2026-12-21T10:00',now).valid).toBe(false);
  });
  it('rejects invalid review score and oversized review text', () => {
    expect(validateReview(5,'Yaxshi xizmat').valid).toBe(true);
    expect(validateReview(6,'Noto‘g‘ri baho').valid).toBe(false);
    expect(validateReview(5,'x'.repeat(1001)).valid).toBe(false);
  });
  it('requires a phone and address or GPS for roadside assistance', () => {
    expect(validateHelpRequest({type:'Evakuator',phone:'+998901234567',address:'Termiz'}).valid).toBe(true);
    expect(validateHelpRequest({type:'Evakuator',phone:'123',address:''}).valid).toBe(false);
    expect(validateHelpRequest({type:'Evakuator',phone:'+998901234567',lat:37.22,lng:67.28}).valid).toBe(true);
    expect(validateHelpRequest({type:'Evakuator',phone:'+998901234567',address:'Termiz',lat:37.22}).valid).toBe(false);
  });
  it('requires a report reason', () => {
    expect(validateReport('Narx noto‘g‘ri','Narx mos emas').valid).toBe(true);
    expect(validateReport('','').valid).toBe(false);
  });
});
