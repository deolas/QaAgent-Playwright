import { test, expect } from '@playwright/test';
import { addBackpackToCart, logIn, openCart } from './checkout-helpers';

test.describe('SCRUM-101 access and mobile layout', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
  });

  test('Prevent logged-out users from accessing checkout', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/checkout-step-one.html');

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
  });

  test('Prevent checkout from an empty cart', async ({ page }) => {
    test.fail(true, 'Business rule 3 requires a non-empty cart; the live application opens checkout anyway.');

    await logIn(page);
    await openCart(page);
    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toHaveCount(0);
    await page.locator('[data-test="checkout"]').click();

    await expect(page).toHaveURL(/cart\.html$/);
  });

  test('Keep checkout usable at a mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await logIn(page);
    await addBackpackToCart(page);
    await openCart(page);
    await page.locator('[data-test="checkout"]').click();

    await expect(page.locator('[data-test="firstName"]')).toBeVisible();
    await expect(page.locator('[data-test="lastName"]')).toBeVisible();
    await expect(page.locator('[data-test="postalCode"]')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Continue' })).toBeVisible();

    await page.locator('[data-test="firstName"]').fill('Test');
    await page.locator('[data-test="lastName"]').fill('Customer');
    await page.locator('[data-test="postalCode"]').fill('10001');
    await page.locator('[data-test="continue"]').click();
    await expect(page).toHaveURL(/checkout-step-two\.html$/);
    await expect(page.getByRole('button', { name: 'Finish' })).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasHorizontalOverflow).toBe(false);
  });
});
