import { describe, expect, it } from 'vitest'
import { introDesktopMs, introMobileMs, reducedSeconds, routeSeconds } from './motion'

describe('motion budgets', () => {
  it('uses the specified desktop intro and a materially shorter mobile sequence', () => {
    expect(introDesktopMs).toBeGreaterThanOrEqual(4000)
    expect(introDesktopMs).toBeLessThanOrEqual(5000)
    expect(introMobileMs).toBeLessThan(introDesktopMs)
  })
  it('uses short fades for reduced motion and bounded route transitions', () => {
    expect(reducedSeconds).toBeLessThanOrEqual(0.4)
    expect(routeSeconds).toBeGreaterThanOrEqual(0.3)
    expect(routeSeconds).toBeLessThanOrEqual(0.6)
  })
})
