// أيقونات SVG مرسومة يدوياً (بدون أي مكتبة أيقونات)
const paths = {
  check: ['M5 13l4 4L19 7'],
  chevron: ['M6 9l6 6 6-6'],
  menu: ['M4 6h16M4 12h16M4 18h16'],
  close: ['M6 6l12 12M18 6L6 18'],
  clock: ['M3 12a9 9 0 1018 0 9 9 0 10-18 0', 'M12 7v5l3 2'],
  users: ['M16 11a3 3 0 100-6 3 3 0 000 6z', 'M8 11a3 3 0 100-6 3 3 0 000 6z', 'M2 20v-1a5 5 0 015-5h2a5 5 0 015 5v1', 'M16 14a5 5 0 016 5v1'],
  award: ['M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0V4z', 'M17 5h3v2a3 3 0 01-3 3M7 5H4v2a3 3 0 003 3'],
  play: ['M3 12a9 9 0 1018 0 9 9 0 10-18 0', 'M10 8.5v7l6-3.5z'],
  book: ['M4 19.5v-15A2.5 2.5 0 016.5 2H20v20H6.5a2.5 2.5 0 010-5H20'],
  target: ['M3 12a9 9 0 1018 0 9 9 0 10-18 0', 'M7 12a5 5 0 1010 0 5 5 0 10-10 0', 'M11 12a1 1 0 102 0 1 1 0 10-2 0'],
  eye: ['M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z', 'M9 12a3 3 0 106 0 3 3 0 10-6 0'],
  bolt: ['M13 2L4 14h7l-1 8 9-12h-7l1-8z'],
  bars: ['M6 20v-4M12 20V10M18 20V4'],
  arrow: ['M19 12H5M12 19l-7-7 7-7'],
  graduation: ['M22 10L12 5 2 10l10 5 10-5z', 'M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5M22 10v6'],
  code: ['M16 18l6-6-6-6M8 6l-6 6 6 6'],
  pen: ['M12 19l7-7 3 3-7 7-3-3z', 'M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z', 'M2 2l7.6 7.6'],
  trend: ['M3 17l6-6 4 4 8-8', 'M15 7h6v6'],
  level: ['M5 20v-5M12 20v-10M19 20V4'],
}

function Icon({ name, className = 'h-5 w-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

export default Icon
