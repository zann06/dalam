'use client'

import { useTranslation } from '@/components/layout/Locale'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { Wordmark } from '@/components/brand/Wordmark'
import { introDesktopMs, introHandoffMs, introKey, introMobileMs } from '@/lib/motion'

const replayEvent = 'dalam:replay-intro'
let seen = false

export function ReplayIntro() {
  const t = useTranslation()
  return <button type="button" className="button secondary" onClick={() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    window.dispatchEvent(new Event(replayEvent))
  }}><RotateCcw size={15} /> {t('Replay intro')}</button>
}

export function Intro() {
  const t = useTranslation()
  const [active, setActive] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const running = useRef(false)
  const timer = useRef<number>(undefined)
  const finish = useCallback((handoff = false) => {
    if (!running.current) return
    running.current = false
    window.clearTimeout(timer.current)
    seen = true
    try { window.sessionStorage.setItem(introKey, '1') } catch {}
    const element = dialog.current
    const origin = element?.querySelector('svg[data-wordmark]')
    const destination = document.querySelector<SVGElement>('.home-logo svg')
    const target = destination?.getBoundingClientRect()
    function close() {
      element?.close()
      setActive(false)
    }
    if (handoff && element && origin && destination && target && target.width > 0 && target.top >= 0 && target.bottom <= window.innerHeight) {
      const source = origin.getBoundingClientRect()
      element.style.setProperty('--intro-handoff', `${introHandoffMs}ms`)
      element.classList.add('intro-exit')
      destination.classList.add('intro-destination')
      const flight = origin.animate([
        { transform: 'translate(0, 0) scale(1)' },
        { transform: `translate(${target.left - source.left}px, ${target.top - source.top}px) scale(${target.width / source.width})` },
      ], { duration: introHandoffMs, easing: 'cubic-bezier(.45, .03, .20, 1)', fill: 'forwards' })
      flight.onfinish = () => {
        destination.classList.remove('intro-destination')
        close()
      }
    } else {
      close()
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
    const lifespan = reduced ? 180 : narrow ? introMobileMs : introDesktopMs
    element.style.setProperty('--intro-time', `${lifespan}ms`)
    element.showModal()
    timer.current = window.setTimeout(() => finish(!matchMedia('(prefers-reduced-motion: reduce)').matches), lifespan)
  }, [active, finish])

  if (!active) return null
  return (
    <dialog ref={dialog} className="intro" aria-label={t('DALAM introduction')}
      onCancel={(event) => { event.preventDefault(); finish() }}
      onKeyDown={(event) => { if (event.key === 'Enter' && event.target === event.currentTarget) finish() }}>
      <div className="intro-surface" />
      <div className="intro-center">
        <Wordmark size={400} animated />
        <p className="intro-tagline">{t('Everything has a story inside.')}</p>
      </div>
      <button type="button" className="button secondary intro-skip" onClick={() => finish()}>{t('Skip intro')} <ArrowRight size={16} /></button>
    </dialog>
  )
}
