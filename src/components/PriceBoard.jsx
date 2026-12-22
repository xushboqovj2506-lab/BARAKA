import { cheapestFuel } from '../lib/catalog.js';

const BOARD_TYPES = ['AI-80', 'AI-92', 'AI-95', 'Dizel'];

// The price sign every driver knows from the roadside, filled from the catalog.
export default function PriceBoard({ places, sample, formatPrice, onPick }) {
  return (
    <section className="price-board" aria-label="Eng arzon yoqilg‘i narxlari">
      <header><b>Eng arzon narx</b><span>so‘m/litr</span></header>
      <ul>
        {BOARD_TYPES.map(type => {
          const place = cheapestFuel(places, type);
          return (
            <li key={type}>
              <button type="button" className={place ? '' : 'is-empty'} onClick={() => onPick(type, place)}>
                <span className="board-type">{type}</span>
                <span className="board-place">{place ? place.name : 'Ma’lumot yo‘q'}</span>
                <strong>{place ? formatPrice(place.price) : '— —'}</strong>
              </button>
            </li>
          );
        })}
      </ul>
      <footer>{sample ? 'Namunaviy narxlar' : 'Narxni bosing, joyini ko‘rsatamiz'}</footer>
    </section>
  );
}
