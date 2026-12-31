/**
 * Lightweight, dignified architectural SVG & CSS backdrop for the JP Law Chamber hero.
 * Evokes neoclassical courthouse arches, fluted colonnade rhythm, and a subtly
 * balanced Scales of Justice crest — zero WebGL, zero JS animation loop, crisp at
 * every DPR, and fully static under prefers-reduced-motion.
 */
export function ChamberBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Warm candlelit ambient lighting (GPU-composited opacity breathe) */}
      <div
        className="chamber-glow absolute -right-24 top-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full hidden lg:block"
        style={{
          background:
            'radial-gradient(circle, rgba(234,208,160,0.18) 0%, rgba(201,158,92,0.08) 42%, transparent 72%)',
        }}
      />
      <div
        className="chamber-glow absolute left-1/2 -translate-x-1/2 top-4 w-[400px] h-[300px] rounded-full lg:hidden"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(234,208,160,0.16) 0%, rgba(201,158,92,0.05) 50%, transparent 76%)',
        }}
      />

      {/* Mobile: subtle classical Roman arch haloing the portrait card ONLY (clear of text below) */}
      <svg
        viewBox="0 0 390 310"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="lg:hidden absolute top-0 left-1/2 -translate-x-1/2 w-[min(100vw,440px)] h-auto opacity-85"
      >
        <path
          d="M32 300V148C32 67.1573 105.187 12 195 12C284.813 12 358 67.1573 358 148V300"
          stroke="rgba(201,158,92,0.24)"
          strokeWidth="1"
          className="chamber-arch-draw"
        />
        <path
          d="M50 300V152C50 81.0984 115.128 28 195 28C274.872 28 340 81.0984 340 152V300"
          stroke="rgba(234,208,160,0.14)"
          strokeWidth="0.75"
          strokeDasharray="4 6"
        />
        <line
          x1="195"
          y1="2"
          x2="195"
          y2="24"
          stroke="rgba(234,208,160,0.38)"
          strokeWidth="1"
        />
        <polygon points="195,8 199,12 195,16 191,12" fill="rgba(234,208,160,0.42)" />
      </svg>

      {/* Desktop: Classical colonnade arch & delicately balanced Scales crest framing the right column */}
      <svg
        viewBox="0 0 620 720"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hidden lg:block absolute right-[2%] xl:right-[max(2%,calc((100vw-1400px)/2+0.5rem))] top-0 h-full w-auto max-w-[46vw] opacity-95"
      >
        <defs>
          <linearGradient id="archBrass" x1="310" y1="24" x2="310" y2="700" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EAD0A0" stopOpacity="0.56" />
            <stop offset="52%" stopColor="#C99E5C" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#C99E5C" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="fluteGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EAD0A0" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#EAD0A0" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Outer coffered classical arch vaults */}
        <path
          d="M68 708V308C68 153.36 176.35 28 310 28C443.65 28 552 153.36 552 308V708"
          stroke="url(#archBrass)"
          strokeWidth="1.25"
          className="chamber-arch-draw"
        />
        <path
          d="M96 708V314C96 176.48 191.81 65 310 65C428.19 65 524 176.48 524 314V708"
          stroke="rgba(201,158,92,0.24)"
          strokeWidth="0.9"
          className="chamber-arch-draw chamber-arch-delay"
        />
        <path
          d="M124 708V320C124 200.15 207.28 103 310 103C412.72 103 496 200.15 496 320V708"
          stroke="rgba(234,208,160,0.16)"
          strokeWidth="0.8"
          strokeDasharray="3 7"
        />

        {/* Keystone radial ticks along the upper arch crest */}
        {[
          { x1: 310, y1: 6, x2: 310, y2: 28 },
          { x1: 230, y1: 19, x2: 237, y2: 39 },
          { x1: 390, y1: 19, x2: 383, y2: 39 },
          { x1: 158, y1: 58, x2: 171, y2: 74 },
          { x1: 462, y1: 58, x2: 449, y2: 74 },
        ].map((tick, i) => (
          <line
            key={i}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            stroke="rgba(234,208,160,0.36)"
            strokeWidth={i === 0 ? '1.3' : '0.9'}
          />
        ))}

        {/* Fluted architectural pilaster lines left & right */}
        {[74, 86, 98, 522, 534, 546].map((x) => (
          <line
            key={x}
            x1={x}
            y1="316"
            x2={x}
            y2="700"
            stroke="url(#fluteGrad)"
            strokeWidth="0.8"
          />
        ))}

        {/* Fine horizon datum rule */}
        <line
          x1="34"
          y1="308"
          x2="586"
          y2="308"
          stroke="rgba(201,158,92,0.16)"
          strokeWidth="0.75"
        />

        {/* Unobstructed geometric Scales of Justice crest poised in the arch crown above the portrait */}
        <g transform="translate(310, 50) scale(0.94)">
          <line x1="0" y1="-22" x2="0" y2="28" stroke="rgba(234,208,160,0.58)" strokeWidth="1.2" />
          <polygon points="0,-29 5,-22 0,-15 -5,-22" stroke="rgba(234,208,160,0.68)" strokeWidth="1" fill="rgba(201,158,92,0.2)" />
          <path d="M-16 28 H16" stroke="rgba(234,208,160,0.46)" strokeWidth="1" />

          {/* Gently swaying equilibrium balance beam */}
          <g className="chamber-balance-sway" style={{ transformOrigin: '0px -6px' }}>
            <line x1="-58" y1="-6" x2="58" y2="-6" stroke="rgba(234,208,160,0.68)" strokeWidth="1.2" />
            <circle cx="0" cy="-6" r="3" fill="#EAD0A0" fillOpacity="0.82" />

            {/* Left scale pan */}
            <line x1="-52" y1="-6" x2="-63" y2="17" stroke="rgba(234,208,160,0.44)" strokeWidth="0.8" />
            <line x1="-52" y1="-6" x2="-41" y2="17" stroke="rgba(234,208,160,0.44)" strokeWidth="0.8" />
            <path d="M-67 17 Q-52 29 -37 17" stroke="rgba(234,208,160,0.62)" strokeWidth="1.1" fill="rgba(201,158,92,0.12)" />

            {/* Right scale pan */}
            <line x1="52" y1="-6" x2="41" y2="17" stroke="rgba(234,208,160,0.44)" strokeWidth="0.8" />
            <line x1="52" y1="-6" x2="63" y2="17" stroke="rgba(234,208,160,0.44)" strokeWidth="0.8" />
            <path d="M37 17 Q52 29 67 17" stroke="rgba(234,208,160,0.62)" strokeWidth="1.1" fill="rgba(201,158,92,0.12)" />
          </g>
        </g>

        {/* Quiet corner registration brackets (editorial folio detail) */}
        <path d="M568 28 H592 V52" stroke="rgba(234,208,160,0.32)" strokeWidth="0.9" />
        <path d="M568 692 H592 V668" stroke="rgba(234,208,160,0.32)" strokeWidth="0.9" />
      </svg>
    </div>
  );
}
