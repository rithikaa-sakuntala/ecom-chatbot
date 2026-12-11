import { expect, test } from 'playwright/test'

const baseURL = process.env.BASE_URL ?? 'http://localhost:3000'
const shippingReply = 'For this demo, orders ship in 1–2 business days and delivery usually takes 3–5 business days. Add your store’s actual shipping times before launch.'

test('AC-1 TC-STORE-001: storefront and support panel are visible', async ({ page }) => {
  await page.goto(baseURL)

  await expect(page).toHaveTitle('Morrow House — A softer kind of everyday')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Make room for')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('good things.')

  const supportPanel = page.getByRole('complementary', { name: 'Morrow House customer support' })
  await expect(supportPanel).toBeVisible()
  await expect(supportPanel.getByText(
    'Hi there! I’m June, here to make your day a little easier. What can I help with?',
    { exact: true },
  )).toBeVisible()
})

test('AC-2/AC-3 TC-STORE-002: shipping prompt returns the matching support answer', async ({ page }) => {
  await page.goto(baseURL)

  const reply = page.waitForResponse((response) =>
    response.url().includes('/api/chat') && response.request().method() === 'POST',
  )
  await page.getByRole('button', { name: 'Tell me about shipping' }).click()
  expect((await reply).status()).toBe(200)

  await expect(page.getByText('Tell me about shipping', { exact: true })).toBeVisible()
  await expect(page.getByText(shippingReply, { exact: true })).toBeVisible()
})
