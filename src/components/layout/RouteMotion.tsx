'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from 'motion/react'
import { useLayoutEffect, type ComponentProps, type ReactNode } from 'react'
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

function Frame({ children }: { children: ReactNode }) {
  const present = useIsPresent()
  const reduced = useReducedMotion()
  const native = typeof window !== 'undefined' && document.documentElement.dataset.routeTransition === 'native'
  return (
    <motion.div className={present ? 'route-frame' : 'route-frame route-leaving'}
      aria-hidden={present ? undefined : true} inert={!present}
      initial={{ opacity: native ? 1 : 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: native ? 0 : reduced ? reducedSeconds : routeSeconds, ease: motionEase }}>
      {children}
    </motion.div>
  )
}

export function RouteMotion({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  useLayoutEffect(() => { completeNavigation?.() }, [pathname])
  return <div className="route-stack"><AnimatePresence initial={false}><Frame key={pathname}>{children}</Frame></AnimatePresence></div>
}
