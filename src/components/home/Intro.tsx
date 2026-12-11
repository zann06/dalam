'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Wordmark } from '@/components/brand/Wordmark'
import { introDesktopMs, introKey, introMobileMs, motionEase, routeSeconds } from '@/lib/motion'

const replayEvent = 'dalam:replay-intro'
let seen = false

export function ReplayIntro() {
  return <button type="button" className="button secondary" onClick={() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    window.dispatchEvent(new Event(replayEvent))
  }}>Replay intro</button>
}

export function Intro() {
  const [active, setActive] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const logo = useRef<HTMLDivElement>(null)
  const running = useRef(false)
  const timer = useRef<number>(undefined)
  const finish = useCallback(() => {
    if (!running.current) return
    running.current = false
    window.clearTimeout(timer.current)
    seen = true
    try { window.sessionStorage.setItem(introKey, '1') } catch {}
    const element = dialog.current
    const origin = logo.current?.querySelector('svg')
    const destination = document.querySelector<SVGElement>('.home-logo svg')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (element && origin && destination && !reduced) {
      const source = origin.getBoundingClientRect()
      const target = destination.getBoundingClientRect()
      const duration = routeSeconds * 1000
      const ease = `cubic-bezier(${motionEase.join(',')})`
      element.classList.add('intro-exit')
      origin.animate([
        { transform: 'translate(0, 0) scale(1)' },
        { transform: `translate(${target.left - source.left}px, ${target.top - source.top}px) scale(${target.width / source.width})` },
      ], { duration, easing: ease, fill: 'forwards' })
      destination.classList.add('intro-destination')
      timer.current = window.setTimeout(() => {
        destination.classList.remove('intro-destination')
        element.close()
        setActive(false)
      }, duration)
    } else {
      element?.close()
      setActive(false)
    }
  }, [])

  useEffect(() => {
    const start = () => {
      if (running.current || dialog.current?.open) return
      running.current = true
      setActive(true)
    }
    let firstVisit = !seen
    try { firstVisit &&= window.sessionStorage.getItem(introKey) !== '1' } catch {}
    const firstFrame = firstVisit ? requestAnimationFrame(start) : undefined
    window.addEventListener(replayEvent, start)
    return () => {
      if (firstFrame !== undefined) cancelAnimationFrame(firstFrame)
      window.clearTimeout(timer.current)
      window.removeEventListener(replayEvent, start)
      document.querySelector('.intro-destination')?.classList.remove('intro-destination')
    }
  }, [])

  useEffect(() => {
    if (!active || !dialog.current) return
    const element = dialog.current
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const narrow = matchMedia('(max-width: 700px)').matches
    element.showModal()
    const lifespan = reduced ? 180 : narrow ? introMobileMs : introDesktopMs
    timer.current = window.setTimeout(finish, lifespan)
    let stop = () => {}
    if (!reduced) {
      void import('animejs').then(({ createTimeline }) => {
        if (!running.current) return
        const timeline = createTimeline({ defaults: { ease: 'out(3)' } })
        timeline.add(element.querySelector('.intro-rule')!, { scaleX: [0, 1], opacity: [0, 1], duration: lifespan * 0.2 })
          .add(logo.current!, { opacity: [0, 1], duration: lifespan * 0.28 }, lifespan * 0.13)
          .add(element.querySelector('.intro-tagline')!, { opacity: [0, 1], duration: lifespan * 0.2 }, lifespan * 0.42)
          .add(element.querySelector('.intro-surface-top')!, { clipPath: ['inset(0% 0% 0% 0%)', 'inset(0% 0% 28% 0%)'], duration: lifespan * 0.22 }, lifespan * 0.66)
          .add(element.querySelector('.intro-surface-bottom')!, { clipPath: ['inset(0% 0% 0% 0%)', 'inset(28% 0% 0% 0%)'], duration: lifespan * 0.22 }, lifespan * 0.66)
        stop = () => timeline.cancel()
      })
    }
    return () => { stop() }
  }, [active, finish])

  if (!active) return null
  return (
    <dialog ref={dialog} className="intro" aria-label="DALAM introduction"
      onCancel={(event) => { event.preventDefault(); finish() }}
      onKeyDown={(event) => { if (event.key === 'Enter' && event.target !== event.currentTarget.querySelector('button')) finish() }}>
      <div className="intro-surface intro-surface-top" /><div className="intro-surface intro-surface-bottom" />
      <div className="intro-center">
        <div className="intro-rule" />
        <div ref={logo}><Wordmark size={400} variant="copper" animated /></div>
        <p className="intro-tagline">Everything has a story inside.</p>
      </div>
      <button type="button" className="button secondary intro-skip" onClick={finish}>Skip intro <ArrowRight size={16} /></button>
    </dialog>
  )
}
