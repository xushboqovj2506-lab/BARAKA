// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';

// These tests always use demo mode, even when CI has real Supabase settings.
vi.mock('./lib/supabase.js', () => ({
  isSupabaseConfigured: false,
  supabase: null,
  turnstileSiteKey: '',
  requireSupabase() { throw new Error('Demo mode'); }
}));

import App from './App.jsx';

const openHelp = () => fireEvent.click(screen.getByRole('button', { name: 'Yo‘lda yordam kerakmi?' }));

describe('BARAKA in demo mode', () => {
  beforeEach(() => localStorage.clear());
  afterEach(cleanup);

  it('opens the roadside help window without crashing and closes it with Escape', () => {
    render(<App />);
    openHelp();
    expect(screen.getByRole('dialog', { name: 'Yo‘l yordami' })).toBeTruthy();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBe(null);
  });

  it('keeps the help form open while a guest signs in', () => {
    render(<App />);
    openHelp();
    const dialog = screen.getByRole('dialog', { name: 'Yo‘l yordami' });
    fireEvent.submit(dialog.querySelector('form'));
    expect(screen.getByRole('dialog', { name: 'Kirish yoki ro‘yxatdan o‘tish' })).toBeTruthy();
    expect(screen.getByRole('dialog', { name: 'Yo‘l yordami' })).toBeTruthy();
  });

  it('finds a place typed with a plain apostrophe', () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText('Xizmat, mahsulot yoki manzil qidiring'), { target: { value: "oltin yo'l" } });
    expect(screen.getByRole('heading', { name: 'Oltin Yo‘l AYOQSH' })).toBeTruthy();
    expect(screen.queryByRole('heading', { name: 'Surxon Petrol' })).toBe(null);
  });
});
