import { useState } from 'react';
import dayWide from '../assets/scene-day.webp';
import dayTall from '../assets/scene-day-tall.webp';
import nightWide from '../assets/scene-night.webp';
import nightTall from '../assets/scene-night-tall.webp';

const SCENES = { light: [dayWide, dayTall], dark: [nightWide, nightTall] };

// The same station by day and by night. The other picture is only fetched once its theme is chosen.
export default function HeroScene({ theme }) {
  const [seen, setSeen] = useState([theme]);
  if (!seen.includes(theme)) setSeen([...seen, theme]);
  return (
    <div className="hero-scene" aria-hidden="true">
      {seen.map(name => (
        <picture key={name} className={name === theme ? 'is-on' : ''}>
          <source media="(max-width: 600px)" srcSet={SCENES[name][1]} width="860" height="1600" />
          <img src={SCENES[name][0]} alt="" width="2000" height="1000" decoding="async" />
        </picture>
      ))}
    </div>
  );
}
