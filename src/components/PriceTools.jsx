import { useState } from 'react';
import { Check, Clock3 } from 'lucide-react';
import { describeAge } from '../lib/catalog.js';

// How old the price is. An old price is worse than no price, so it is marked.
export function PriceAge({ value, localeTag }) {
  const age = describeAge(value, localeTag);
  if (!age) return null;
  return (
    <span className={'price-age' + (age.stale ? ' stale' : '')}>
      <Clock3 size={12} /><span>{age.stale ? 'Narx eskirgan bo‘lishi mumkin' : 'Yangilangan'}</span> <span>{age.text}</span>
    </span>
  );
}

// Lets a business confirm today's price in seconds, without opening the full form.
export function QuickPrice({ item, onSave }) {
  const [busy, setBusy] = useState(false);
  const hasStock = item.category === 'fuel' || item.category === 'parts';
  const submit = async event => {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    setBusy(true);
    try {
      await onSave(item, {
        price: Number(form.get('price')),
        status: hasStock ? String(form.get('status')) : null,
        queueMinutes: Number(form.get('queueMinutes') || 0)
      });
    } finally {
      setBusy(false);
    }
  };
  return (
    <form className="quick-price" onSubmit={submit}>
      <label>Narxi<input name="price" type="number" min="1" step="1" inputMode="numeric" defaultValue={item.price} required /></label>
      {hasStock && (
        <label>Mavjudlik
          <select name="status" defaultValue={(item.category === 'fuel' ? item.availability : item.stockStatus) || 'available'}>
            <option value="available">Mavjud</option>
            <option value="limited">Kam qoldi</option>
            <option value="out">Mavjud emas</option>
          </select>
        </label>
      )}
      <label>Navbat (daq.)<input name="queueMinutes" type="number" min="0" max="600" inputMode="numeric" defaultValue={item.queueMinutes || 0} /></label>
      <button type="submit" className="add-place-btn" disabled={busy}><Check size={15} /> Yangilash</button>
    </form>
  );
}
