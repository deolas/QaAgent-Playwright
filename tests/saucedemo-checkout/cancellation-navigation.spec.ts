import { test, expect } from '@playwright/test';
import {
  addBackpackToCart,
  fillCheckoutInformation,
  logIn,
  openCheckout,
} from './checkout-helpers';

test.describe('SCRUM-101 cancellation and navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
  });

  test('Cancel checkout information and retain the cart item', async ({ page }) => {
    await logIn(page);
    await addBackpackToCart(page);
    await openCheckout(page);

    await page.locator('[data-test="cancel"]').click();
    await expect(page).toHaveURL(/cart\.html$/);
    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
  });

  test('Cancel order overview and retain the cart item', async ({ page }) => {
    await logIn(page);
    await addBackpackToCart(page);
    await openCheckout(page);
    await fillCheckoutInformation(page);

    await page.locator('[data-test="cancel"]').click();
    await expect(page).toHaveURL(/(?:inventory|cart)\.html$/);
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();
    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
  });

  test('Use browser Back to return to the cart', async ({ page }) => {
    await logIn(page);
    await addBackpackToCart(page);
    await openCheckout(page);

    await page.goBack();
    await expect(page).toHaveURL(/cart\.html$/);
    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
  });
});
