// Original flat illustrations (black outlines, flat fills) in the site's visual language.
const S = { stroke: "#000", strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export function PipeMachine({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 520" className={className} role="img" aria-label="Paper going into a pipe and coming out as structured data">
      <ellipse cx="280" cy="492" rx="230" ry="14" fill="#000" opacity=".12" />
      {/* machine body */}
      <rect x="40" y="250" width="300" height="230" rx="40" fill="#ffa5ec" {...S} />
      <path d="M62 300c0-24 14-38 38-38" fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round" />
      <rect x="120" y="300" width="150" height="120" rx="60" fill="#000" />
      {/* paper entering */}
      <g className="floaty">
        <rect x="150" y="150" width="96" height="124" rx="6" fill="#fff" {...S} transform="rotate(-8 198 212)" />
        <g stroke="#ddf4ff" strokeWidth="6" strokeLinecap="round" transform="rotate(-8 198 212)"><path d="M166 180h60M166 198h50M166 216h60M166 234h38" /></g>
      </g>
      {/* conveyor */}
      <rect x="120" y="440" width="440" height="30" rx="15" fill="#fec017" {...S} />
      {[150, 200, 250, 300, 350, 400, 450, 500].map((x) => <circle key={x} cx={x} cy="455" r="5" fill="#000" />)}
      {/* output cards */}
      <rect x="380" y="340" width="120" height="100" rx="4" fill="#fef95d" {...S} />
      <path d="M398 366h84M398 386h60M398 406h72" stroke="#000" strokeWidth="5" strokeLinecap="round" />
      <rect x="400" y="300" width="120" height="40" rx="4" fill="#5afda5" {...S} />
      <path d="M416 320h24" stroke="#000" strokeWidth="5" strokeLinecap="round" />
      <text x="452" y="326" fontSize="16" fontWeight="700" fontFamily="monospace">{"{ }"}</text>
      {/* pipe */}
      <path d="M270 360h70c30 0 40-20 40-20" fill="none" stroke="#000" strokeWidth="26" strokeLinecap="round" />
      <path d="M270 360h70c30 0 40-20 40-20" fill="none" stroke="#ddf4ff" strokeWidth="16" strokeLinecap="round" />
      {/* character */}
      <circle cx="500" cy="170" r="32" fill="#fff" {...S} />
      <path d="M470 160c4-28 50-28 60 0" fill="#000" />
      <path d="M475 202c-20 40-14 100-14 100h78s6-60-14-100z" fill="#5afda5" {...S} />
      <path d="M474 304v120M526 304v120" stroke="#ddf4ff" strokeWidth="18" strokeLinecap="round" />
      <path d="M474 304v120M526 304v120" stroke="#000" strokeWidth="3" fill="none" transform="translate(-9 0)" opacity="0" />
      <circle cx="440" cy="236" r="24" fill="#fef95d" {...S} />
      <path d="M432 258h16v14h-16z" fill="#fec017" {...S} />
      <path d="M470 232l-26 4" stroke="#000" strokeWidth="14" strokeLinecap="round" />
      <path d="M470 232l-26 4" stroke="#5afda5" strokeWidth="8" strokeLinecap="round" />
      {/* sparks */}
      {[[60, 200], [330, 120], [540, 80], [90, 90]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y - 14}l4 10 10 4-10 4-4 10-4-10-10-4 10-4z`} fill="#fef95d" {...S} strokeWidth={2} />
      ))}
    </svg>
  );
}

export function Hero3D({ className = "" }: { className?: string }) {
  // Abstract "document stack flowing into data blocks" used on hero edges (no document mock-ups).
  return (
    <svg viewBox="0 0 400 200" className={className} aria-hidden>
      <g {...S}>
        <rect x="10" y="40" width="70" height="90" fill="#fff" /><rect x="22" y="28" width="70" height="90" fill="#ffa5ec" />
        <path d="M92 75c40 0 40 50 80 50s40-40 80-40" fill="none" strokeWidth="14" />
        <path d="M92 75c40 0 40 50 80 50s40-40 80-40" fill="none" stroke="#fef95d" strokeWidth="7" />
        <rect x="270" y="50" width="110" height="26" fill="#ddf4ff" /><rect x="270" y="84" width="110" height="26" fill="#5afda5" /><rect x="270" y="118" width="110" height="26" fill="#fec017" />
      </g>
    </svg>
  );
}

export function Icon({ name, className = "h-7 w-7" }: { name: string; className?: string }) {
  const p: Record<string, string> = {
    parse: "M5 3h10l4 4v14H5zM15 3v4h4M8 12h8M8 16h8",
    extract: "M4 6h16M4 12h10M4 18h16M18 9l3 3-3 3",
    chat: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
    export: "M12 3v12M7 10l5 5 5-5M4 20h16",
    shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4",
    bolt: "M13 2L4 14h7l-1 8 9-12h-7z",
    table: "M3 5h18v14H3zM3 10h18M9 5v14M15 5v14",
    check: "M5 12l5 5 9-10",
    arrow: "M5 12h14M13 6l6 6-6 6",
    upload: "M12 16V4M7 9l5-5 5 5M4 20h16",
    layers: "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5",
    plug: "M9 3v5M15 3v5M6 8h12v4a6 6 0 01-12 0zM12 18v3",
    chart: "M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-8",
    users: "M9 11a3 3 0 100-6 3 3 0 000 6zM3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M17 11a3 3 0 100-6M21 20c0-3-2-5-4-5.6",
    key: "M14 10a4 4 0 11-3.5 6L4 16v-3l3-1 1-2 2.5-.5",
    doc: "M6 3h9l4 4v14H6zM9 12h7M9 16h7",
    mail: "M3 5h18v14H3zM3 6l9 7 9-7",
    book: "M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM4 19a2 2 0 012-2h13",
    cog: "M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2",
    card: "M3 6h18v12H3zM3 10h18M7 15h4",
    home: "M4 11l8-7 8 7v9H4z",
  };
  return (<svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={p[name] ?? p.doc} /></svg>);
}
