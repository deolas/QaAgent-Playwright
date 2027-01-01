import { test, expect } from '@playwright/test';
import {
  addBackpackToCart,
  fillCheckoutInformation,
  logIn,
  openCheckout,
} from './checkout-helpers';

test.describe('SCRUM-101 order overview', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
  });

  test('Review order information and calculated totals', async ({ page }) => {
    await logIn(page);
    await addBackpackToCart(page);
    await openCheckout(page);
    await fillCheckoutInformation(page);

    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
    await expect(page.getByText('Payment Information:')).toBeVisible();
    await expect(page.getByText('SauceCard #31337')).toBeVisible();
    await expect(page.getByText('Shipping Information:')).toBeVisible();
    await expect(page.getByText('Free Pony Express Delivery!')).toBeVisible();
    await expect(page.getByText('Item total: $29.99')).toBeVisible();
    await expect(page.getByText('Tax: $2.40')).toBeVisible();
    await expect(page.getByText('Total: $32.39')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cancel' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Finish' })).toBeVisible();
  });
});
