'use client';

import { useState, type CSSProperties } from 'react';

// Precio de partida de cada día de la semana, de lunes a domingo. Todo es inventado.
const BASE = [96, 94, 97, 104, 128, 142, 118];
const DAYS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const CONGRESS = [15, 16, 17];

function prices(occupancy: number, congress: boolean, competitorDrops: boolean) {
  return Array.from({ length: 28 }, (_, i) => {
    const base = BASE[i % 7] + ((i * 7) % 5) - 2;
    let factor = 0.72 + 0.62 * Math.pow(occupancy / 100, 1.7);
    if (congress && CONGRESS.includes(i)) factor *= 1.42;
    if (competitorDrops) factor *= 0.93;
    factor *= 1 + (Math.floor(i / 7) - 1.5) * 0.03;
    const price = Math.round(base * factor);
    const change = Math.max(-1, Math.min(1, (price / base - 1) / 0.42));
    return { price, change };
  });
}

function color(change: number): CSSProperties {
  const a = Math.abs(change);
  const [h, s, l] = change >= 0 ? [10, 18 + 72 * a, 26 + 44 * a] : [194, 14 + 34 * a, 28 + 38 * a];
  return {
    background: `hsl(${h} ${s.toFixed(1)}% ${l.toFixed(1)}%)`,
    color: a > 0.45 ? '#260c17' : '#fbeee9',
  };
}

export default function PriceCalendar() {
  const [occupancy, setOccupancy] = useState(62);
  const [congress, setCongress] = useState(true);
  const [competitor, setCompetitor] = useState(false);

  const days = prices(occupancy, congress, competitor);
  const up = days.filter((d) => d.change > 0.05).length;
  const down = days.filter((d) => d.change < -0.05).length;

  return (
    <section className="sim" aria-label="Simulador de precios">
      <h2>Mueve la ocupación y mira qué pasa con los precios</h2>
      <div className="wk" aria-hidden="true">
        {DAYS.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <div className="cal" aria-hidden="true">
        {days.map((d, i) => (
          <div key={i} style={color(d.change)}>
            {d.price}
          </div>
        ))}
      </div>
      <div className="ctl">
        <div>
          <label htmlFor="ocupacion">
            Ocupación del hotel <output htmlFor="ocupacion">{occupancy} %</output>
          </label>
          <input
            id="ocupacion"
            type="range"
            min={20}
            max={100}
            value={occupancy}
            onChange={(e) => setOccupancy(Number(e.target.value))}
          />
        </div>
        <div className="tog">
          <button type="button" aria-pressed={congress} onClick={() => setCongress(!congress)}>
            Hay un congreso
          </button>
          <button type="button" aria-pressed={competitor} onClick={() => setCompetitor(!competitor)}>
            La competencia baja
          </button>
        </div>
        <div className="res">
          <b aria-live="polite">
            {up} días suben, {down} bajan
          </b>
          <small>Simulación con precios inventados</small>
        </div>
      </div>
    </section>
  );
}
