import { describe, expect, it } from 'vitest';
import { LANGUAGES, translateText } from './i18n.js';

describe('BARAKA localization', () => {
  it('provides all eight supported languages', () => {
    expect(LANGUAGES.map(item => item.code)).toEqual(['uz','ru','en','kk','tg','tk','ky','ps']);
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
