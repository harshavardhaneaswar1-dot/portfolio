type SimulationVisualProps = {
  variant: "tata" | "deloitte";
  className?: string;
};

/**
 * Decorative mini-dashboard shown on each Forage simulation card.
 * Purely illustrative — contains no real or implied metrics, so it is hidden
 * from assistive technology and captioned "Illustrative · not real data".
 */
export function SimulationVisual({ variant, className = "" }: SimulationVisualProps) {
  if (variant === "tata") {
    return (
      <svg
        viewBox="0 0 440 140"
        className={className}
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="sim-tata-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3FD6C4" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#3FD6C4" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="sim-tata-stroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3FD6C4" />
            <stop offset="55%" stopColor="#D9A441" />
            <stop offset="100%" stopColor="#F1CD8A" />
          </linearGradient>
        </defs>

        {/* chart grid */}
        {[22, 50, 78, 106].map((y) => (
          <line
            key={y}
            x1="8"
            x2="296"
            y1={y}
            y2={y}
            stroke="#F7F2E8"
            strokeOpacity="0.08"
          />
        ))}

        {/* area + trend line (illustrative shape only) */}
        <path
          d="M10 104 L58 90 L106 97 L154 66 L202 74 L250 46 L296 54 L296 122 L10 122 Z"
          fill="url(#sim-tata-area)"
        />
        <path
          d="M10 104 L58 90 L106 97 L154 66 L202 74 L250 46 L296 54"
          stroke="url(#sim-tata-stroke)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10 112 L82 102 L154 100 L226 86 L296 78"
          stroke="#7B6CFF"
          strokeOpacity="0.7"
          strokeWidth="1.4"
          strokeDasharray="4 6"
          strokeLinecap="round"
        />
        <circle cx="250" cy="46" r="8" stroke="#D9A441" strokeOpacity="0.4" />
        <circle cx="250" cy="46" r="3.8" fill="#F1CD8A" />

        {/* side bars */}
        <line x1="312" x2="432" y1="122" y2="122" stroke="#F7F2E8" strokeOpacity="0.14" />
        {[
          { x: 318, h: 36, fill: "#D9A441", o: 0.95 },
          { x: 348, h: 62, fill: "#7B6CFF", o: 0.8 },
          { x: 378, h: 46, fill: "#3FD6C4", o: 0.85 },
          { x: 408, h: 82, fill: "#F1CD8A", o: 0.7 },
        ].map((bar) => (
          <rect
            key={bar.x}
            x={bar.x}
            y={122 - bar.h}
            width="14"
            height={bar.h}
            rx="4"
            fill={bar.fill}
            fillOpacity={bar.o}
          />
        ))}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 440 140"
      className={className}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="sim-deloitte-bar" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F1CD8A" />
          <stop offset="50%" stopColor="#D9A441" />
          <stop offset="100%" stopColor="#7B6CFF" />
        </linearGradient>
      </defs>

      {/* donut */}
      <g transform="rotate(-90 74 70)">
        <circle cx="74" cy="70" r="44" stroke="#F7F2E8" strokeOpacity="0.1" strokeWidth="14" />
        <circle
          cx="74"
          cy="70"
          r="44"
          stroke="#D9A441"
          strokeWidth="14"
          strokeDasharray="124.4 276.5"
          strokeLinecap="butt"
        />
        <circle
          cx="74"
          cy="70"
          r="44"
          stroke="#7B6CFF"
          strokeWidth="14"
          strokeDasharray="82.9 276.5"
          strokeDashoffset="-130.4"
          strokeOpacity="0.9"
          strokeLinecap="butt"
        />
        <circle
          cx="74"
          cy="70"
          r="44"
          stroke="#3FD6C4"
          strokeWidth="14"
          strokeDasharray="63.2 276.5"
          strokeDashoffset="-219.3"
          strokeOpacity="0.9"
          strokeLinecap="butt"
        />
      </g>
      <circle cx="74" cy="70" r="26" stroke="#F7F2E8" strokeOpacity="0.14" />
      <circle cx="74" cy="70" r="5" fill="#F1CD8A" />

      <line x1="140" x2="140" y1="14" y2="126" stroke="#F7F2E8" strokeOpacity="0.08" />

      {/* horizontal bars */}
      {[
        { y: 26, w: 212, o: 1 },
        { y: 54, w: 168, o: 0.82 },
        { y: 82, w: 124, o: 0.66 },
        { y: 110, w: 84, o: 0.5 },
      ].map((row) => (
        <g key={row.y}>
          <rect
            x="160"
            y={row.y}
            width="260"
            height="10"
            rx="5"
            fill="#F7F2E8"
            fillOpacity="0.07"
          />
          <rect
            x="160"
            y={row.y}
            width={row.w}
            height="10"
            rx="5"
            fill="url(#sim-deloitte-bar)"
            fillOpacity={row.o}
          />
          <circle cx={160 + row.w} cy={row.y + 5} r="6" fill="#F1CD8A" fillOpacity="0.16" />
          <circle cx={160 + row.w} cy={row.y + 5} r="2.6" fill="#F1CD8A" />
        </g>
      ))}
    </svg>
  );
}
