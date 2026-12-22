import { describe, expect, it } from 'vitest';
import { EXTRA_ROWS } from './i18n.extra.js';
import { LANGUAGES, translateText } from './i18n.js';

describe('BARAKA localization', () => {
  it('offers only the finished languages', () => {
    expect(LANGUAGES.map(item => item.code)).toEqual(['uz','ru','en']);
  });

  it('has Russian and English for every added text, with no repeats', () => {
    for (const row of EXTRA_ROWS) expect(row.length === 3 && row.every(Boolean), row[0]).toBe(true);
    expect(new Set(EXTRA_ROWS.map(row => row[0])).size).toBe(EXTRA_ROWS.length);
  });

  it('falls back to Uzbek when a language has no translation yet', () => {
    expect(translateText('Yoqilg‘i bormi?','ru')).toBe('Есть ли топливо?');
    expect(translateText('Yoqilg‘i bormi?','kk')).toBe('Yoqilg‘i bormi?');
  });

  it('translates common interface labels', () => {
    expect(translateText('Katalog','ru')).toBe('Каталог');
    expect(translateText('Katalog','en')).toBe('Catalog');
    expect(translateText('Xarita','kk')).toBe('Карта');
    expect(translateText('Kirish','tg')).toBe('Ворид шудан');
    expect(translateText('Saqlash','tk')).toBe('Ýatda saklamak');
    expect(translateText('Yordam so‘rash','ky')).toBe('Жардам суроо');
    expect(translateText('Yordam so‘rash','ps')).toBe('د مرستې غوښتنه');
  });

  it('keeps Uzbek source and unknown dynamic content unchanged', () => {
    expect(translateText('Katalog','uz')).toBe('Katalog');
    expect(translateText('User-entered business name','ru')).toBe('User-entered business name');
  });
});
