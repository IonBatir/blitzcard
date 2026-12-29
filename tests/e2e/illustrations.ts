// Simple drawings for the README screenshots

const picture = (background: string, shapes: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240"><rect width="400" height="240" fill="${background}"/>${shapes}</svg>`,
  )}`;

export const house = picture(
  "#e0f2fe",
  `<rect y="190" width="400" height="50" fill="#86efac"/>
   <rect x="130" y="110" width="140" height="90" fill="#fde68a"/>
   <path d="M115 115 200 45 285 115Z" fill="#f87171"/>
   <rect x="182" y="145" width="36" height="55" fill="#92400e"/>
   <rect x="145" y="130" width="26" height="26" fill="#bae6fd"/>
   <rect x="229" y="130" width="26" height="26" fill="#bae6fd"/>`,
);

export const apple = picture(
  "#fef3c7",
  `<path d="M200 82c-60-30-92 18-80 66 10 40 45 62 80 46 35 16 70-6 80-46 12-48-20-96-80-66Z" fill="#ef4444"/>
   <path d="M200 84c0-20 6-34 18-44" stroke="#78350f" stroke-width="8" fill="none" stroke-linecap="round"/>
   <path d="M212 62c18-20 42-20 56-10-12 18-36 24-56 10Z" fill="#22c55e"/>`,
);

export const sun = picture(
  "#dbeafe",
  `<g stroke="#f59e0b" stroke-width="10" stroke-linecap="round"><path d="M200 30v22M200 188v22M110 120h22M268 120h22M136 56l16 16M248 168l16 16M264 56l-16 16M152 168l-16 16"/></g>
   <circle cx="200" cy="120" r="46" fill="#fbbf24"/>`,
);

export const tree = picture(
  "#ecfccb",
  `<rect y="195" width="400" height="45" fill="#a3e635"/>
   <rect x="188" y="130" width="24" height="72" fill="#92400e"/>
   <circle cx="200" cy="90" r="54" fill="#16a34a"/>
   <circle cx="158" cy="112" r="34" fill="#22c55e"/>
   <circle cx="242" cy="112" r="34" fill="#22c55e"/>`,
);

export const fish = picture(
  "#cffafe",
  `<path d="M262 120 320 78v84Z" fill="#fb923c"/>
   <ellipse cx="195" cy="120" rx="82" ry="48" fill="#f97316"/>
   <circle cx="148" cy="108" r="9" fill="#fff"/><circle cx="146" cy="108" r="4" fill="#0f172a"/>
   <g fill="none" stroke="#fff" stroke-width="5"><circle cx="92" cy="80" r="8"/><circle cx="74" cy="52" r="5"/></g>`,
);

export const book = picture(
  "#ede9fe",
  `<path d="M200 72c-30-18-66-20-96-12v116c30-8 66-6 96 12 30-18 66-20 96-12V60c-30-8-66-6-96 12Z" fill="#fff" stroke="#6366f1" stroke-width="7"/>
   <path d="M200 72v116M126 88c18-3 36-1 52 6M126 114c18-3 36-1 52 6M222 94c16-7 34-9 52-6M222 120c16-7 34-9 52-6" stroke="#a5b4fc" stroke-width="6" fill="none"/>`,
);
