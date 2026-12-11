'use client'

import { Suspense, useEffect, useSyncExternalStore, type ReactNode } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { getModel } from '@/data/models'
import { Explorer } from './Explorer'

export type ExplorerMode = 'explore' | 'learn' | 'assembly' | 'challenge'
const modeEvent = 'dalam:mode'
function subscribe(listener: () => void) {
  window.addEventListener('popstate', listener)
  window.addEventListener(modeEvent, listener)
  return () => {
    window.removeEventListener('popstate', listener)
    window.removeEventListener(modeEvent, listener)
  }
}
const assemblyQuery = () => new URLSearchParams(window.location.search).get('mode') === 'assembly'
const serverQuery = () => false

function QueryNotification() {
  const query = useSearchParams()
  useEffect(() => { window.dispatchEvent(new Event(modeEvent)) }, [query])
  return null
}

export function navigateExplore(assembly: boolean) {
  const url = new URL(window.location.href)
  if (assembly) url.searchParams.set('mode', 'assembly')
  else url.searchParams.delete('mode')
  window.history.pushState(null, '', url)
  window.dispatchEvent(new Event(modeEvent))
}

export function ViewerRoute({ children }: { children: ReactNode }) {
  const [, route, slug] = usePathname().split('/')
  const assembly = useSyncExternalStore(subscribe, assemblyQuery, serverQuery)
  const model = getModel(slug)
  if (!model) return children
  const mode: ExplorerMode = route === 'learn' || route === 'challenge' ? route : assembly ? 'assembly' : 'explore'
  return <>
    <Suspense fallback={null}><QueryNotification /></Suspense>
    <Explorer key={model.id} model={model} mode={mode} navigateExplore={navigateExplore} />
  </>
}
