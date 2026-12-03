// Small inline SVG icons. They use currentColor, so CSS decides the colour.
// Owner: Person 2. For now this file only has the icons the login screen and header need;
// Person 2 adds the quiz icons (star, flame, clock, speaker, check, cross, ...).

function Svg({ size = 20, children, ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  )
}

export function CrownIcon({ size }) {
  return (
    <Svg size={size}>
      <path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5L3 8z" />
    </Svg>
  )
}

export function BackIcon({ size }) {
  return (
    <Svg size={size}>
      <path d="M15 18l-6-6 6-6" />
    </Svg>
  )
}

export function LogOutIcon({ size }) {
  return (
    <Svg size={size}>
      <path d="M10 4H5a1 1 0 00-1 1v14a1 1 0 001 1h5M15 16l4-4-4-4M19 12H9" />
    </Svg>
  )
}

export function AlertIcon({ size }) {
  return (
    <Svg size={size}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v5.5M12 16.5v.01" />
    </Svg>
  )
}
