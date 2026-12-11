'use client'

import { Component, type ReactNode } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { asset } from '@/lib/assets'
import type { SurfaceProps, ViewerStatus } from './ViewerSurface'

const ViewerSurface = dynamic(() => import('./ViewerSurface'), { ssr: false })

class ViewerBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() { return { failed: true } }

  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

type Props = SurfaceProps & { status: ViewerStatus; progress: number | null }

export function Viewport({ status, progress, ...surface }: Props) {
  const { model } = surface
  const poster = <Image src={asset(model.thumbnail as `/${string}`)} alt={`Static illustration of ${model.title}`} fill sizes="(max-width: 760px) 100vw, 55vw" />
  const loading = progress === null ? 'Preparing 3D model…' : `Loading 3D model · ${progress}%`
  const notice = {
    loading, ready: '', unsupported: 'WebGL 2 is unavailable. Explore the component descriptions alongside the illustration.',
    lost: 'The graphics context was interrupted. The viewer will resume when the browser restores it.',
    error: 'The 3D model could not load. The illustration and component list are available.',
  }[status]
  return (
    <div className="viewport" data-status={status} style={{ viewTransitionName: `object-${model.id}` }}>
      {!model.assetUrl && <span className="prototype-badge">Prototype model</span>}
      <ViewerBoundary fallback={<div className="viewer-poster">{poster}<p role="status">The 3D viewer encountered an error.</p></div>}>
        <div className="viewer-surface" inert={status !== 'ready'}><ViewerSurface {...surface} /></div>
        <div className={`viewer-poster ${status === 'loading' ? 'viewer-loading' : ''}`} aria-hidden={status === 'ready'}>
          {poster}
          {notice && <p role="status">{notice}</p>}
        </div>
      </ViewerBoundary>
      <p id="camera-instructions" className="sr-only">Drag to orbit, right-drag to pan, or scroll to zoom. With the viewport focused, use arrows to orbit, W A S D to pan, and plus or minus to zoom.</p>
    </div>
  )
}
