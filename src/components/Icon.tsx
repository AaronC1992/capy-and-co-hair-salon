import type { CSSProperties } from 'react'

export type IconName = 'sparkles' | 'heart' | 'camera' | 'gallery' | 'undo' | 'reset' | 'sound' | 'muted' | 'close' | 'download' | 'trash' | 'arrow' | 'check' | 'brush' | 'comb' | 'snip' | 'grow' | 'curl' | 'crimp' | 'soap' | 'wash' | 'blower' | 'color' | 'help' | 'settings' | 'dress' | 'polish' | 'remover' | 'tap' | 'full'

const paths: Record<IconName, React.ReactNode> = {
  settings: <><path d="M4 6h16M4 12h16M4 18h16" /><circle cx="9" cy="6" r="2" fill="#f9f7f2" /><circle cx="16" cy="12" r="2" fill="#f9f7f2" /><circle cx="8" cy="18" r="2" fill="#f9f7f2" /></>,
  sparkles: <><path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4Z" /><path d="m20 2 .7 2.3L23 5l-2.3.7L20 8l-.7-2.3L17 5l2.3-.7Z" /></>,
  heart: <path d="M20.5 5.8c-2.6-2.6-6.4-1-8.5 1.5-2.1-2.5-5.9-4.1-8.5-1.5C-1 10.3 5 16 12 21c7-5 13-10.7 8.5-15.2Z" />,
  camera: <><path d="M3 7h4l2-3h6l2 3h4v13H3Z" /><circle cx="12" cy="13" r="4" /><path d="M18 10h.1" /></>,
  gallery: <><rect x="4" y="3" width="17" height="17" rx="3" /><path d="m4 16 5-5 4 4 3-3 5 5M1 8v14h15" /><circle cx="16" cy="8" r="1" /></>,
  undo: <><path d="m9 4-6 6 6 5M3 10h10a7 7 0 0 1 0 14" transform="translate(0 -2)" /></>,
  reset: <><path d="M20 10a8 8 0 1 0-1.5 7M20 3v7h-7" /></>,
  sound: <><path d="M3 9h4l5-5v16l-5-5H3ZM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14" /></>,
  muted: <><path d="M3 9h4l5-5v16l-5-5H3ZM17 9l5 6m0-6-5 6" /></>,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  download: <><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" /></>,
  trash: <><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7" /></>,
  arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
  check: <path d="m5 12 4 4L20 5" />,
  brush: <>
    <path fill="#95c9ad" d="M12 1.5c4.8 0 7.5 3 7.5 7.5 0 3.5-2 6.1-5 7l.7 4.5a2.2 2.2 0 0 1-2.2 2.5h-2a2.2 2.2 0 0 1-2.2-2.5l.7-4.5c-3-.9-5-3.5-5-7 0-4.5 2.7-7.5 7.5-7.5Z" />
    <ellipse cx="12" cy="9" rx="5" ry="5.2" fill="#e7f2df" strokeWidth="1.2" />
    <path d="M10 6.5h.01m4 0h.01M8.8 9h.01M12 9h.01m3.2 0h.01M10 11.5h.01m4 0h.01" />
  </>,
  comb: <>
    <path fill="#dfba73" d="M2 5Q12 2 22 5v5H2Z" />
    <path d="M3 10v7m3-7v8m3-8v9m3-9v9m3-9v9m3-9v8m3-8v7" strokeWidth="1.4" />
    <path d="M5 6.6q7-1.6 14 0" stroke="#fff0c4" strokeWidth="1.2" />
  </>,
  snip: <>
    <path fill="#d9e8eb" d="M8 15 5 3c3 0 7 6 9 8l3 4-3 3-4-6Z" />
    <path fill="#edf5f5" d="m7 15 4-5c3-4 6-7 8-7l-4 10-5 5Z" />
    <circle cx="12" cy="11.2" r=".9" fill="currentColor" stroke="none" />
    <circle cx="6.5" cy="18.4" r="3.9" fill="#ef969c" /><circle cx="17.5" cy="18.4" r="3.9" fill="#ef969c" />
    <circle cx="6.5" cy="18.4" r="1.6" fill="#fffaf0" stroke="none" /><circle cx="17.5" cy="18.4" r="1.6" fill="#fffaf0" stroke="none" />
  </>,
  grow: <>
    <path d="M9.8 6.5V3.7a2.2 2.2 0 0 1 4.4 0v2.8Z" fill="#4e6861" />
    <rect x="8" y="6" width="8" height="3.7" rx="1.1" fill="#9dcbb6" />
    <path d="M8.8 9.7c0 1.4-3.4 1.2-3.4 4v6.1a2.5 2.5 0 0 0 2.5 2.5h8.2a2.5 2.5 0 0 0 2.5-2.5v-6.1c0-2.8-3.4-2.6-3.4-4Z" fill="#dfa861" />
    <rect x="7.8" y="12.8" width="8.4" height="6.7" rx="1.2" fill="#f4f1d3" stroke="none" />
    <path d="M12 18v-3.8m-1.8 1.8 1.8-1.8 1.8 1.8" stroke="#4e7453" strokeWidth="1.4" />
  </>,
  curl: <>
    <path d="M6 4C2 3 1 8 4 9s5-2 4-4C7 2 2 3 2 7c0 4 6 4 6 7 0 2.5-4 4-5 1" stroke="#aa6573" strokeWidth="1.55" />
    <path d="m15 3 3-1 3 12-4 1-3-10a1.6 1.6 0 0 1 1-2Z" fill="#f3cf77" />
    <path d="m17 14 4-1 1.5 6a2.4 2.4 0 0 1-4.6 1.2Z" fill="#a887b9" />
    <path d="m15 5-2 2 2 8 3 1" strokeWidth="1.35" />
  </>,
  crimp: <>
    <path d="m4.4 3-2 3 2.4 2.3-3 3 3 3L2 18l2.4 2.5" stroke="#a26779" />
    <path d="m7 4 12 4q3 1 3 4.4 0 3.1-3 4.1l-12 3.6v-4.5l9-3.5-9-3.6Z" fill="#c6afe3" />
    <path d="m7 8.5 1.5 2 2-.7 1.5 2 2-.7M7 15.5l1.5-2 2 .7 1.5-2 2 .7" strokeWidth="1.2" />
    <circle cx="19" cy="12.1" r="1.1" fill="#fff4da" strokeWidth="1" />
  </>,
  soap: <>
    <rect x="2.5" y="11" width="19" height="10.5" rx="4.5" fill="#e994a6" />
    <path d="M3.5 16.7c0 1.6 1.6 3 3.6 3h9.8c2 0 3.6-1.4 3.6-3" stroke="#b5647c" strokeWidth="1.1" />
    <path d="M7 14.8h10" stroke="#ffdbe1" />
    <circle cx="7" cy="7" r="3.3" fill="#e4f5f7" strokeWidth="1.3" /><circle cx="14.4" cy="4.6" r="2.5" fill="#e4f5f7" strokeWidth="1.3" />
    <circle cx="20" cy="8" r="1.6" fill="#fffaf0" strokeWidth="1.1" />
  </>,
  wash: <>
    <path d="M6 7h7v4l2 4.4V20a2.5 2.5 0 0 1-2.5 2.5h-6A2.5 2.5 0 0 1 4 20v-4.6L6 11Z" fill="#ccecf1" />
    <path d="M6 16q2-1 3.5 0t3.5 0v3H6Z" fill="#7fc7dc" stroke="none" />
    <path d="M5 3.5h12V7h-4l-2 2H5Z" fill="#7bb6d7" /><path d="m14 7 1.3 3.5" strokeWidth="1.2" />
    <path d="m19 4 2.5-1.1M19.5 6h3m-3.5 2 2.5 1.1" stroke="#3e839e" strokeWidth="1.3" />
  </>,
  blower: <>
    <path d="m7 11 1 8h4l-.8-8Z" fill="#90c8b3" /><path d="M10 19v2l-2 1" strokeWidth="1.4" />
    <path d="M6.5 4h5l6 1v7l-6 1h-5a4.5 4.5 0 0 1 0-9Z" fill="#87c4b9" />
    <path d="M15 4.6 17.5 5v7l-2.5.4Z" fill="#577d73" />
    <circle cx="6.7" cy="8.5" r="2.4" fill="#e7f4e9" strokeWidth="1.2" />
    <path d="M20 5.2h2m-2 3.3h3m-3 3.3h2" stroke="#537380" strokeWidth="1.3" />
  </>,
  color: <>
    <path d="M17.8 11.7H21a1.5 1.5 0 0 1 0 3h-3.2Z" fill="#a99acb" />
    <path d="M2 12.6c.8 4.8 3.5 8.5 6.7 8.5h4.1c3.2 0 6-3.7 6.7-8.5Z" fill="#c8b6e5" />
    <ellipse cx="10.75" cy="12.6" rx="8.75" ry="3.1" fill="#e189a6" />
    <path d="m13.3 8.4 5.3-6.1a1.3 1.3 0 0 1 1.9 1.7L15 10Z" fill="#52675f" strokeWidth="1.25" />
    <path d="m12.5 7.2 4.1 3.7-3.6 4-4.1-3.7Z" fill="#f2dcd1" strokeWidth="1.25" />
    <path d="m10.1 9.9-1.2 1.3 4.1 3.7 1.2-1.3Z" fill="#b8557d" stroke="none" />
    <path d="m11 9.4 2.2 2m-.9-3 2.2 2" strokeWidth=".85" />
  </>,
  help: <><circle cx="12" cy="12" r="9" /><path d="M9 8a3 3 0 1 1 5 2c-2 1-2 2-2 3m0 4h.01" /></>,
  dress: <><path fill="#efb7c3" d="M8 3h2l2 3 2-3h2l1 4-2 3 5 9c-4 2-12 2-16 0l5-9-2-3Z" /><path d="M9 10h6m-5 3-2 5m6-5 2 5" /></>,
  polish: <><rect x="8" y="2" width="8" height="8" rx="2" fill="#806e79" /><rect x="5" y="10" width="14" height="12" rx="3" fill="#eea9c0" /><path d="M8 17v-3" stroke="#fffaf5" /></>,
  remover: <>
    <rect x="6" y="2" width="7" height="5" rx="1.4" fill="#aa8abe" />
    <path d="M6.3 7h6.4l2 3v9.4a2.1 2.1 0 0 1-2 2.1H6.3a2.1 2.1 0 0 1-2-2.1V10Z" fill="#ddc9ec" />
    <path d="M7 11h5m-5 2h4" stroke="#806d90" strokeWidth="1.2" />
    <ellipse cx="17.8" cy="17.8" rx="4.5" ry="3.5" fill="#fffaf0" />
    <path d="M16 17.7q1.7-1.4 3.3 0" stroke="#d8b2cc" strokeWidth="1.2" />
  </>,
  tap: <><path fill="#fff4df" d="M9 15V7a2 2 0 0 1 4 0v5l1-1a2 2 0 0 1 3 1 2 2 0 0 1 3 2v3c0 3-2 5-5 5h-2c-2 0-3-1-4-2l-4-5a2 2 0 0 1 3-2l1 1Z" /><path d="M5 7H3m4-4L5 1m10 3 2-2" /></>,
  full: <><circle cx="12" cy="12" r="9" /><path d="M8 12h8m-4-4v8M6 6l12 12" /></>,
}

export function Icon({ name, size = 22, style }: { name: IconName; size?: number; style?: CSSProperties }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={style}>{paths[name]}</svg>
}
