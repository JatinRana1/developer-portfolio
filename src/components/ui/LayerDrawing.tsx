// Decorative exploded view. The same oblique projection aligns all three plates.
export function LayerDrawing() {
  return (
    <div className="drawing" aria-hidden="true">
      <svg viewBox="0 0 500 440" fill="none" stroke="currentColor" strokeLinejoin="round">
        <defs>
          <pattern id="mesh" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M0 20V0H20" opacity=".45" />
          </pattern>
          <g id="plate">
            <path d="M-160 0v9L0 89l160-80V0L0 80Z" fill="var(--surface)" />
            <g transform="matrix(.8 .4 -.8 .4 0 -80)">
              <rect width="200" height="200" fill="var(--plate)" />
              <rect width="200" height="200" fill="url(#mesh)" />
              <path d="M10 10H190V190H10Z" opacity=".45" />
              {[20, 180].flatMap((x) => [20, 180].map((y) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="currentColor" />
              )))}
            </g>
          </g>
        </defs>
        <g opacity=".48" strokeDasharray="3 5">
          <path d="M90 65V355M410 65V355M250 0V440M20 75L480 305M20 305L480 75M20 155L480 385M20 385L480 155" />
        </g>
        <path d="M45 99h10m-5-5v10m395-5h10m-5-5v10M45 339h10m-5-5v10m395-5h10m-5-5v10" />
        <use href="#plate" x="250" y="304" />
        <g className="text-accent">
          <use href="#plate" x="250" y="216" />
          <path d="M122 216v88m256-88v88m-128-24v88" strokeDasharray="3 4" />
          <circle cx="250" cy="368" r="3" fill="currentColor" />
        </g>
        <use href="#plate" x="250" y="128" />
        <g transform="matrix(.8 .4 -.8 .4 250 48)" strokeWidth="8" className="text-accent">
          <path d="M73 76 49 100l24 24m54-48 24 24-24 24M110 64l-20 72" />
        </g>
        <path d="M122 128v88m256-88v88m-128-24v88" strokeDasharray="3 4" />
      </svg>
    </div>
  );
}
