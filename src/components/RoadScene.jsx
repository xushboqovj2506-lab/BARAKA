import { useState } from 'react';

// Decoration only: hills, a dome and a white Damas that drives in. Tap it and it goes round again.
export default function RoadScene() {
  const [lap, setLap] = useState(0);
  return (
    <div className="road-scene" aria-hidden="true">
      <svg className="road-hills" viewBox="0 0 1440 170" preserveAspectRatio="xMidYMax slice">
        <path className="hill-far" d="M0 170V96c120-46 230-52 340-18s210 26 320-14 230-40 350 2 250 40 430-12v116z" />
        <g className="hill-dome">
          <path d="M640 170v-62h34v-14c0-26 20-42 42-50v-12h4v12c22 8 42 24 42 50v14h34v62z" />
          <path className="dome-arch" d="M700 170v-34c0-12 8-20 18-24 10 4 18 12 18 24v34zM652 170v-26c0-7 4-11 8-13 4 2 8 6 8 13v26zM768 170v-26c0-7 4-11 8-13 4 2 8 6 8 13v26z" />
        </g>
        <path className="hill-near" d="M0 170v-30c180-34 330-22 500 0s330 16 500-8 300-20 440 8v30z" />
      </svg>
      <div className="road-surface" />
      <svg key={lap} className="damas" viewBox="0 0 210 116" onClick={() => setLap(lap + 1)}>
        <ellipse className="damas-shadow" cx="104" cy="108" rx="92" ry="6" />
        <g className="damas-body">
          <path className="damas-paint" d="M12 90V34c0-10 7-17 17-17h112c9 0 15 4 20 12l18 30 15 7c5 2 8 7 8 12v12c0 4-3 7-7 7H19c-4 0-7-3-7-7z" />
          <path className="damas-stripe" d="M12 66h190c1 2 2 4 2 6v5H12z" />
          <path className="damas-glass" d="M24 30h34v26H24zM65 30h34v26H65zM106 30h32c5 0 8 2 11 6l13 20h-56z" />
          <path className="damas-line" d="M61.500 26v68M102.500 26v68M112 70h10" />
          <circle className="damas-lamp" cx="193" cy="74" r="5" />
          <path className="damas-bumper" d="M8 88h198v8H8z" />
        </g>
        {[50, 158].map(x => (
          <g key={x} transform={'translate(' + x + ' 95)'}>
            <circle className="wheel" r="15" />
            <g className="wheel-spin"><circle className="wheel-rim" r="8" /><path className="wheel-spoke" d="M0-7V7M-7 0H7" /></g>
          </g>
        ))}
      </svg>
    </div>
  );
}
