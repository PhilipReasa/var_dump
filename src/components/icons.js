import { html } from "lit";

export const iconBrandMark = () => html`
  <svg
    class="brand-mark"
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="vm-frame-g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f2d98b" />
        <stop offset="48%" stop-color="#c08d34" />
        <stop offset="100%" stop-color="#704a10" />
      </linearGradient>
      <radialGradient id="vm-canvas-g" cx="45%" cy="40%" r="72%">
        <stop offset="0%" stop-color="#fffdf9" />
        <stop offset="100%" stop-color="#ece3d2" />
      </radialGradient>
    </defs>
    <path
      d="M18,21 L32,8 L46,21"
      fill="none"
      stroke="#8a775f"
      stroke-width="2.1"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <circle
      cx="32"
      cy="8"
      r="3.1"
      fill="#c89a3d"
      stroke="#5e3e0c"
      stroke-width="1.2"
    />
    <circle cx="31.2" cy="7.2" r="0.9" fill="#fff0bd" fill-opacity="0.8" />
    <rect
      x="8.5"
      y="21"
      width="48"
      height="39"
      rx="3"
      fill="#1c1917"
      fill-opacity="0.18"
    />
    <rect
      x="6.5"
      y="19"
      width="51"
      height="39"
      rx="3"
      fill="url(#vm-frame-g)"
      stroke="#5c3d0c"
      stroke-width="1.4"
    />
    <polygon
      points="6.5,19 57.5,19 50.5,25 13.5,25"
      fill="#fff0bd"
      fill-opacity="0.45"
    />
    <polygon
      points="6.5,58 57.5,58 50.5,52 13.5,52"
      fill="#4f3309"
      fill-opacity="0.38"
    />
    <polygon
      points="6.5,19 13.5,25 13.5,52 6.5,58"
      fill="#f7dfa0"
      fill-opacity="0.22"
    />
    <polygon
      points="57.5,19 50.5,25 50.5,52 57.5,58"
      fill="#4a3008"
      fill-opacity="0.26"
    />
    <rect x="12.5" y="25" width="39" height="27" fill="#5c3d10" />
    <rect x="13.5" y="26" width="37" height="25" fill="url(#vm-canvas-g)" />
    <path
      d="M15,44 Q28,40 49,45 L49,50 L15,50 Z"
      fill="#e6dac4"
      fill-opacity="0.6"
    />
    <g transform="translate(8,12) scale(0.75)">
      <polygon points="22,23 42,23 48,31 32,47 16,31" fill="#b91c1c" />
      <polygon points="22,23 42,23 38,31 26,31" fill="#ef4444" />
      <path
        d="M23,24.5 L40.5,24.5"
        stroke="#ff968a"
        stroke-width="2.6"
        stroke-linecap="round"
        opacity="0.8"
      />
      <polygon points="16,31 22,23 26,31" fill="#f05252" />
      <polygon points="42,23 48,31 38,31" fill="#991b1b" />
      <polygon points="16,31 26,31 32,47" fill="#c82828" />
      <polygon points="26,31 38,31 32,47" fill="#dc2626" />
      <polygon points="38,31 48,31 32,47" fill="#7f1d1d" />
      <path
        d="M19,32.5 L30.5,44"
        stroke="#f87171"
        stroke-width="1.6"
        stroke-linecap="round"
        opacity="0.45"
      />
      <path
        d="M35.5,32.5 L32.5,43"
        stroke="#fca5a5"
        stroke-width="1.3"
        stroke-linecap="round"
        opacity="0.5"
      />
      <path
        d="M23.5,26.2 L28.5,25.5"
        stroke="#fff5f2"
        stroke-width="2.5"
        stroke-linecap="round"
      />
    </g>
  </svg>
`;

export const iconChevronRight = () => html`
  <svg
    class="icon"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M6.25 4.25l3.75 3.75-3.75 3.75" />
  </svg>
`;

export const iconExpandAll = () => html`
  <svg
    class="icon"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.4"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M5 6.25L8 3.25l3 3" />
    <path d="M5 9.75L8 12.75l3-3" />
  </svg>
`;

export const iconCollapseAll = () => html`
  <svg
    class="icon"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.4"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M5 2.75L8 5.75l3-3" />
    <path d="M5 13.25L8 10.25l3 3" />
    <path d="M3.5 8h9" stroke-opacity="0.45" />
  </svg>
`;

export const iconMaximize = () => html`
  <svg
    class="icon"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.4"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M9.5 2.75h3.75V6.5" />
    <path d="M6.5 13.25H2.75V9.5" />
    <path d="M13.25 2.75L9.25 6.75" />
    <path d="M2.75 13.25l4-4" />
  </svg>
`;

export const iconMinimize = () => html`
  <svg
    class="icon"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.4"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M13.25 6.5H9.5V2.75" />
    <path d="M2.75 9.5H6.5v3.75" />
    <path d="M9.5 6.5l3.75-3.75" />
    <path d="M6.5 9.5l-3.75 3.75" />
  </svg>
`;

export const iconSettings = () => html`
  <svg
    class="icon"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.35"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <circle cx="8" cy="8" r="2.1" />
    <path
      d="M13.1 9.6a1.1 1.1 0 0 0 .22 1.21l.04.04a1.33 1.33 0 1 1-1.88 1.88l-.04-.04a1.1 1.1 0 0 0-1.21-.22 1.1 1.1 0 0 0-.67 1.01v.11a1.33 1.33 0 1 1-2.67 0v-.06a1.1 1.1 0 0 0-.72-1.01 1.1 1.1 0 0 0-1.21.22l-.04.04a1.33 1.33 0 1 1-1.88-1.88l.04-.04a1.1 1.1 0 0 0 .22-1.21 1.1 1.1 0 0 0-1.01-.67H2.5a1.33 1.33 0 1 1 0-2.67h.06a1.1 1.1 0 0 0 1.01-.72 1.1 1.1 0 0 0-.22-1.21l-.04-.04a1.33 1.33 0 1 1 1.88-1.88l.04.04a1.1 1.1 0 0 0 1.21.22h.05a1.1 1.1 0 0 0 .67-1.01V2.5a1.33 1.33 0 1 1 2.67 0v.06a1.1 1.1 0 0 0 .67 1.01 1.1 1.1 0 0 0 1.21-.22l.04-.04a1.33 1.33 0 1 1 1.88 1.88l-.04.04a1.1 1.1 0 0 0-.22 1.21v.05a1.1 1.1 0 0 0 1.01.67h.11a1.33 1.33 0 1 1 0 2.67h-.06a1.1 1.1 0 0 0-1.01.67z"
    />
  </svg>
`;

export const iconClose = () => html`
  <svg
    class="icon"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M4.25 4.25l7.5 7.5" />
    <path d="M11.75 4.25l-7.5 7.5" />
  </svg>
`;
