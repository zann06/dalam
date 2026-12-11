'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useAnimate, useReducedMotion } from 'motion/react'
import { useLayoutEffect, useRef, type ComponentProps, type ReactNode } from 'react'
import { motionEase, reducedSeconds, routeSeconds } from '@/lib/motion'

let completeNavigation: (() => void) | undefined

export function RouteLink({ href, onNavigate, ...props }: ComponentProps<typeof Link>) {
  const router = useRouter()
  const pathname = usePathname()

  return <Link {...props} href={href} onNavigate={(event) => {
    onNavigate?.(event)
    if (typeof href !== 'string' || !href.startsWith('/') || href.startsWith('//')
      || href.split(/[?#]/, 1)[0].replace(/\/$/, '') === pathname.replace(/\/$/, '')
      || !document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches
      || completeNavigation) return

    event.preventDefault()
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
      router.push(href, { scroll: props.scroll })
    }))
    const disableMarker = () => { delete root.dataset.routeTransition }
    void transition.finished.then(disableMarker, disableMarker)
  }} />
}

export function RouteMotion({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const previous = useRef(pathname)
  const [scope, animate] = useAnimate<HTMLDivElement>()
  const reduced = useReducedMotion()
  useLayoutEffect(() => {
    const changed = previous.current !== pathname
    previous.current = pathname
    completeNavigation?.()
    if (changed && document.documentElement.dataset.routeTransition !== 'native') {
      const element = scope.current
      const controls = animate(element, { opacity: [0.35, 1] }, {
        duration: reduced ? reducedSeconds : routeSeconds, ease: motionEase,
      })
      return () => { controls.stop(); element.style.opacity = '' }
    }
  }, [pathname, animate, reduced, scope])
  return <div ref={scope} className="route-stack">{children}</div>
}
