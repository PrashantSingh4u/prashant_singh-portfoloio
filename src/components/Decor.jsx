// Small decorative shapes used across sections (all aria-hidden).

export function Cube({ className = '', size = 34 }) {
  return (
    <svg viewBox="0 0 40 44" width={size} height={size * 1.1} className={className} aria-hidden="true">
      <polygon points="20,2 38,12 20,22 2,12" fill="#ffa25e" />
      <polygon points="2,12 20,22 20,42 2,32" fill="#ff6a13" />
      <polygon points="38,12 20,22 20,42 38,32" fill="#d94d00" />
    </svg>
  )
}

export function DotGrid({ className = '', cols = 5, rows = 4 }) {
  return (
    <div
      className={`dot-grid pointer-events-none text-brand/45 ${className}`}
      style={{ width: cols * 12, height: rows * 12 }}
      aria-hidden="true"
    />
  )
}

export function Blob({ className = '', from = '#ff9a4d', to = '#ff6a13', path = 'a' }) {
  const paths = {
    a: 'M421,322Q394,394,322,435Q250,476,170,447Q90,418,62,334Q34,250,70,171Q106,92,188,62Q270,32,348,72Q426,112,437,181Q448,250,421,322Z',
    b: 'M437,316Q382,382,316,418Q250,454,168,437Q86,420,60,335Q34,250,72,174Q110,98,190,66Q270,34,341,79Q412,124,452,187Q492,250,437,316Z',
  }
  const id = `blob-${path}-${from.slice(1)}-${to.slice(1)}`
  return (
    <svg viewBox="0 0 500 500" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
      </defs>
      <path d={paths[path]} fill={`url(#${id})`} />
    </svg>
  )
}

// Soft orange swoosh used at section edges, like the reference design.
export function Swoosh({ className = '', flip = false }) {
  return (
    <svg
      viewBox="0 0 400 600"
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="swoosh" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffb27a" />
          <stop offset="100%" stopColor="#ff6a13" />
        </linearGradient>
      </defs>
      <path d="M0,40 C140,90 210,210 150,330 C100,430 160,520 0,600 Z" fill="url(#swoosh)" opacity="0.95" />
      <path d="M0,0 C190,70 280,220 210,350 C160,450 230,540 60,600 L0,600 Z" fill="#ff8a3d" opacity="0.22" />
    </svg>
  )
}
