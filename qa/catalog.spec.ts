import { expect, test } from '@playwright/test'

test('static universe categories, Watch detail and themed 404', async ({ page, request }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (['warning', 'error'].includes(message.type())) errors.push(message.text())
  })
  await page.goto('/universe/')
  await expect(page.getByRole('heading', { name: 'Explore the universe.' })).toBeVisible()
  for (const category of ['human', 'technology', 'engineering', 'nature']) {
    expect((await request.get(`/universe/${category}/`)).status()).toBe(200)
  }
  await page.getByRole('link', { name: /engineering the mechanics/i }).click()
  await expect(page.getByRole('heading', { name: 'Engineering', exact: true })).toBeVisible()
  await page.getByRole('link', { name: /Mechanical Watch/ }).click()
  await expect(page.getByRole('heading', { name: 'Mechanical Watch', exact: true })).toBeVisible()
  await expect(page.getByText('Mainspring and barrel', { exact: true })).toBeVisible()
  expect(errors).toEqual([])
  const unknown = await request.get('/universe/unknown/')
  expect(unknown.status()).toBe(404)
  expect(await unknown.text()).toContain('Page not found.')
  const mismatched = await request.get('/universe/nature/watch/')
  expect(mismatched.status()).toBe(404)
})
