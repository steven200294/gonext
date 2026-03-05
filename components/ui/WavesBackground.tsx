interface WavesBackgroundProps {
  stroke?: string
  opacity?: number
  gap?: number
  className?: string
}

export default function WavesBackground({
  stroke = '#C7CCD8',
  opacity = 0.5,
  gap = 36,
  className = '',
}: WavesBackgroundProps) {
  const radii = Array.from({ length: 40 }, (_, i) => 100 + i * gap)

  return (
    <svg
      className={`pointer-events-none absolute inset-0 dark:opacity-25 ${className}`}
      width="100%"
      height="100%"
      viewBox="0 0 1600 900"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ zIndex: 1 }}
    >
      <g
        fill="none"
        stroke={stroke}
        strokeOpacity={opacity}
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      >
        <g transform="translate(-250,-250)">
          {radii.map((r) => (
            <circle key={`tl-${r}`} cx="0" cy="0" r={r} />
          ))}
        </g>
        <g transform="translate(-250,1150)">
          {radii.map((r) => (
            <circle key={`bl-${r}`} cx="0" cy="0" r={r} />
          ))}
        </g>
      </g>
    </svg>
  )
}
