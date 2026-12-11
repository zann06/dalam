'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { animate } from 'motion/mini'
import { useLayoutEffect, useRef, type ComponentProps, type ReactNode } from 'react'
import { motionEase, reducedSeconds, routeSeconds } from '@/lib/motion'

let completeNavigation: (() => void) | undefined

type RouteLinkProps = ComponentProps<typeof Link> & { beforeNavigate?: () => void | Promise<void> }

export function RouteLink({ href, onNavigate, beforeNavigate, prefetch = false, onPointerEnter, ...props }: RouteLinkProps) {
  const router = useRouter()

  return <Link {...props} href={href} prefetch={prefetch} onPointerEnter={(event) => {
    onPointerEnter?.(event)
    if (prefetch === false && typeof href === 'string' && href.startsWith('/') && !href.includes('#') && !href.startsWith('//')) {
      router.prefetch(href)
    }
  }} onNavigate={(event) => {
    onNavigate?.(event)
    const pathname = window.location.pathname.slice((process.env.NEXT_PUBLIC_BASE_PATH ?? '').length)
    if (typeof href !== 'string' || !href.startsWith('/') || href.startsWith('//')
      || href.split(/[?#]/, 1)[0].replace(/\/$/, '') === pathname.replace(/\/$/, '')) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || (!document.startViewTransition && !beforeNavigate) || completeNavigation) return

    event.preventDefault()
    const currentUrl = window.location.href
    const push = () => router.push(href, { scroll: props.scroll })
    const navigate = () => {
      if (window.location.href !== currentUrl) return
      if (!document.startViewTransition || completeNavigation) { push(); return }
      const root = document.documentElement
      root.dataset.routeTransition = 'native'
      const transition = document.startViewTransition(() => new Promise<void>((resolve) => {
        const fallback = window.setTimeout(finish, 1200)
        function finish() {
          window.clearTimeout(fallback)
          completeNavigation = undefined
          resolve()
        }
        completeNavigation = finish
        push()
      }))
      const disableMarker = () => { delete root.dataset.routeTransition }
      void transition.finished.then(disableMarker, disableMarker)
    }
    if (beforeNavigate) void Promise.resolve().then(beforeNavigate).then(navigate, navigate)
    else navigate()
  }} />
}

export function RouteMotion({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const previous = useRef(pathname)
  const frame = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const changed = previous.current !== pathname
    previous.current = pathname
    completeNavigation?.()
    if (changed && document.documentElement.dataset.routeTransition !== 'native') {
      const element = frame.current
      if (!element) return
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
      const controls = animate(element, { opacity: [0.35, 1] }, {
        duration: reduced ? reducedSeconds : routeSeconds, ease: motionEase,
      })
      return () => { controls.stop(); element.style.opacity = '' }
    }
  }, [pathname])
  return <div ref={frame} className="route-stack">{children}</div>
}
