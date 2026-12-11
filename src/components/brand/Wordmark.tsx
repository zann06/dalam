import { useId } from 'react'
import artwork from './outlines.json'

export type BrandVariant = 'bone' | 'obsidian' | 'copper'
type Props = {
  variant?: BrandVariant
  size?: number
  animated?: boolean
  className?: string
  compact?: boolean
}

const colors = { bone: '#E9E7E1', obsidian: '#101216', copper: '#E9E7E1' }

export function Wordmark({ variant = 'bone', size = 148, animated = false, className, compact = false }: Props) {
  const id = useId()
  const { path, width, height, slice } = compact ? artwork.mark : artwork.wordmark
  return (
    <svg className={className} aria-hidden="true" focusable="false" width={size} height={size * height / width}
      viewBox={`0 0 ${width} ${height}`} fill={colors[variant]} data-wordmark="">
      <defs>
        <clipPath id={`${id}-top`}><rect width={width} height={slice - 12} /></clipPath>
        <clipPath id={`${id}-bottom`}><rect width={width} y={slice + 12} height={height} /></clipPath>
      </defs>
      <g className={animated ? 'brand-top' : undefined} clipPath={`url(#${id}-top)`}>
        <path d={path} transform="translate(19 0)" />
      </g>
      <g className={animated ? 'brand-bottom' : undefined} clipPath={`url(#${id}-bottom)`}><path d={path} /></g>
      {variant === 'copper' && <path className={animated ? 'brand-slice' : undefined}
        d={`M32 ${slice}H${width - 32}`} fill="none" stroke="#D58A5B" strokeWidth="8" pathLength="1" />}
    </svg>
  )
}
