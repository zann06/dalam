import artwork from './outlines.json'

type Props = {
  size?: number
  animated?: boolean
  className?: string
  compact?: boolean
}

export function Wordmark({ size = 148, animated = false, className, compact = false }: Props) {
  const { width, height } = compact ? artwork.mark : artwork
  const { figure } = artwork
  return (
    <svg className={className} aria-hidden="true" focusable="false" width={size} height={size * height / width}
      viewBox={`0 0 ${width} ${height}`} fill="currentColor" data-wordmark="" data-animated={animated || undefined}>
      {compact ? <>
        <path d={artwork.mark.hinge} />
        <path d={artwork.mark.leaf} fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
        <path d={artwork.mark.handle} fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      </> : <>
        <path className="brand-letters" d={artwork.left} fillRule="evenodd" />
        <path className="brand-letters" d={artwork.right} fillRule="evenodd" />
        <path className="brand-threshold" d={artwork.threshold} opacity=".08" />
        <g className="brand-leaf">
          <path d={artwork.leaf} fill="var(--logo-paper, #f8f8f7)" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <path d={artwork.handle} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </g>
        <path d={artwork.hinge} />
      </>}
      <g transform={compact ? 'translate(76 43)' : 'translate(290 84)'}>
        <g className="brand-person" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path className="brand-leg-back" d={figure.legBack} strokeWidth="3.8" />
          <path className="brand-arm-back" d={figure.armBack} strokeWidth="3.5" />
          <path d={figure.torso} strokeWidth="8" />
          <circle cy="1" r="5.6" fill="currentColor" stroke="none" />
          <path className="brand-leg-front" d={figure.legFront} strokeWidth="4.3" />
          <path className="brand-arm-front" d={figure.armFront} strokeWidth="3.5" />
          {animated && <path className="brand-reach" d={figure.reach} strokeWidth="3.5" />}
        </g>
      </g>
    </svg>
  )
}
