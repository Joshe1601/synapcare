const s = (p) => ({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.65, strokeLinecap: "round", strokeLinejoin: "round", ...p });

export const Mark = (p) => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" {...p}>
    <circle cx="8"  cy="8"  r="3"   fill="currentColor"/>
    <circle cx="24" cy="24" r="3"   fill="currentColor"/>
    <circle cx="22" cy="9"  r="2"   fill="currentColor" opacity=".55"/>
    <circle cx="10" cy="23" r="2"   fill="currentColor" opacity=".55"/>
    <path d="M10.5 9.5L20.5 21.5"  stroke="currentColor" strokeWidth="1.4"/>
    <path d="M11.6 9L20.5 9.5"     stroke="currentColor" strokeWidth="1.2" opacity=".5"/>
    <path d="M10.5 23L22 23"       stroke="currentColor" strokeWidth="1.2" opacity=".5"/>
  </svg>
);

export const Users = (p) => (
  <svg {...s(p)}>
    <circle cx="9" cy="8" r="3.1"/><path d="M3.5 19c.6-3.1 3-5 5.5-5s4.9 1.9 5.5 5"/>
    <circle cx="17.2" cy="8.8" r="2.3"/><path d="M15.5 19c0-2 1.4-3.7 3.5-4.2"/>
  </svg>
);
export const Sparkle = (p) => (
  <svg {...s(p)}>
    <path d="M12 3l1.6 4.2L18 9l-4.4 1.8L12 15l-1.6-4.2L6 9l4.4-1.8L12 3z"/>
    <path d="M19 16l.7 1.8L21.5 18.5l-1.8.7L19 21l-.7-1.8L16.5 18.5l1.8-.7L19 16z"/>
  </svg>
);
export const Match = (p) => (
  <svg {...s(p)}>
    <circle cx="6"  cy="6"  r="2.5"/><circle cx="18" cy="6"  r="2.5"/>
    <circle cx="6"  cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/>
    <path d="M8.5 6h7M6 8.5v7M18 8.5v7M8.5 18h7"/>
  </svg>
);
export const Video = (p) => (
  <svg {...s(p)}>
    <rect x="3" y="6.5" width="13" height="11" rx="2"/>
    <path d="M16 10.5L21 8v8l-5-2.5z"/>
  </svg>
);
export const History = (p) => (
  <svg {...s(p)}>
    <path d="M3.5 12a8.5 8.5 0 1 0 2.5-6"/><path d="M3.5 4v4h4"/>
    <path d="M12 7v5l3 2"/>
  </svg>
);
export const Send = (p) => (
  <svg {...s(p)}><path d="M4 12l16-8-5 17-4-7-7-2z"/></svg>
);
export const Mic = (p) => (
  <svg {...s(p)}>
    <rect x="9" y="3" width="6" height="11" rx="3"/>
    <path d="M6 12a6 6 0 0 0 12 0"/><path d="M12 18v3"/>
  </svg>
);
export const Phone = (p) => (
  <svg {...s(p)}>
    <path d="M21 16.5v3a1.5 1.5 0 0 1-1.6 1.5 18 18 0 0 1-15.4-15.4A1.5 1.5 0 0 1 5.5 4h3a1.5 1.5 0 0 1 1.5 1.3l.5 3a1.5 1.5 0 0 1-.4 1.4L8.6 11a14 14 0 0 0 4.4 4.4l1.3-1.5a1.5 1.5 0 0 1 1.4-.4l3 .5a1.5 1.5 0 0 1 1.3 1.5z" transform="rotate(135 12 12)"/>
  </svg>
);
export const Patient = (p) => (
  <svg {...s(p)}>
    <circle cx="12" cy="8" r="3.4"/>
    <path d="M5 20c.7-3.5 3.3-5.5 7-5.5s6.3 2 7 5.5"/>
  </svg>
);
export const Pro = (p) => (
  <svg {...s(p)}>
    <path d="M6 21V10l6-4 6 4v11"/>
    <path d="M10 21v-6h4v6"/>
    <path d="M9.5 8.5h5M9.5 11.5h5M9.5 14.5h5"/>
  </svg>
);
export const Eye = (p) => (
  <svg {...s(p)}>
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);
export const EyeOff = (p) => (
  <svg {...s(p)}>
    <path d="M3 3l18 18"/>
    <path d="M10.6 6.2A10 10 0 0 1 12 6c6.5 0 10 6 10 6a16 16 0 0 1-3 3.7"/>
    <path d="M6 7.5A16 16 0 0 0 2 12s3.5 6 10 6a10 10 0 0 0 4-.9"/>
    <path d="M9.5 9.5a3 3 0 0 0 4 4"/>
  </svg>
);
export const Lock = (p) => (
  <svg {...s(p)}>
    <rect x="5" y="11" width="14" height="9" rx="2"/>
    <path d="M8 11V8a4 4 0 0 1 8 0v3"/>
  </svg>
);
export const AI = (p) => (
  <svg {...s(p)}>
    <path d="M12 3l1.6 4.2L18 9l-4.4 1.8L12 15l-1.6-4.2L6 9l4.4-1.8L12 3z"/>
  </svg>
);
export const Arrow = (p) => (
  <svg {...s(p)}><path d="M5 12h14M13 6l6 6-6 6"/></svg>
);
export const Back = (p) => (
  <svg {...s(p)}><path d="M19 12H5M11 18l-6-6 6-6"/></svg>
);
export const Check = (p) => (
  <svg {...s({ ...p, strokeWidth: 2.4 })}><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
);
export const Upload = (p) => (
  <svg {...s(p)}>
    <path d="M12 16V4M7 9l5-5 5 5"/>
    <path d="M5 20h14"/>
  </svg>
);
export const Doc = (p) => (
  <svg {...s(p)}>
    <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/>
    <path d="M14 3v5h5"/>
  </svg>
);
export const Plus = (p) => (
  <svg {...s({ ...p, strokeWidth: 2 })}><path d="M12 5v14M5 12h14"/></svg>
);
export const Star = (p) => (
  <svg {...s({ ...p, fill: "currentColor" })}>
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
);
export const Bell = (p) => (
  <svg {...s(p)}>
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
  </svg>
);
export const Settings = (p) => (
  <svg {...s(p)}>
    <circle cx="12" cy="12" r="3"/>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
  </svg>
);
export const Search = (p) => (
  <svg {...s(p)}>
    <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
  </svg>
);
export const LogOut = (p) => (
  <svg {...s(p)}>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
    <polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
  </svg>
);
export const Filter = (p) => (
  <svg {...s(p)}><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
);
export const ChevronRight = (p) => (
  <svg {...s({ ...p, strokeWidth: 2 })}><polyline points="9 18 15 12 9 6"/></svg>
);
export const MoreH = (p) => (
  <svg {...s(p)}>
    <circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>
  </svg>
);
export const Refresh = (p) => (
  <svg {...s(p)}>
    <polyline points="23 4 23 10 17 10"/>
    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
  </svg>
);
export const Screen = (p) => (
  <svg {...s(p)}>
    <rect x="2" y="4" width="20" height="14" rx="2"/>
    <path d="M8 20h8M12 18v2"/>
  </svg>
);
export const Download = (p) => (
  <svg {...s(p)}>
    <path d="M12 4v12M7 11l5 5 5-5"/>
    <path d="M5 20h14"/>
  </svg>
);
export const Shield = (p) => (
  <svg {...s(p)}>
    <path d="M12 2L4 6v6c0 5.25 3.5 10.15 8 11.2C16.5 22.15 20 17.25 20 12V6l-8-4z"/>
  </svg>
);
export const MicOff = (p) => (
  <svg {...s(p)}>
    <line x1="1" y1="1" x2="23" y2="23"/>
    <path d="M9 9v3a3 3 0 0 0 5.12 2.12"/>
    <path d="M15 9.34V4a3 3 0 0 0-5.94-.6"/>
    <path d="M17 16.95A7 7 0 0 1 5 12v-2"/>
    <path d="M19 12a7 7 0 0 1-.11 1.23"/>
    <path d="M12 19v3M8 23h8"/>
  </svg>
);
export const X = (p) => (
  <svg {...s({ ...p, strokeWidth: 2 })}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
);
export const ChevronDown = (p) => (
  <svg {...s({ ...p, strokeWidth: 2 })}><polyline points="6 9 12 15 18 9"/></svg>
);
