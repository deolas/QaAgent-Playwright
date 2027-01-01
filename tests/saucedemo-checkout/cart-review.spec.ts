import { test, expect } from '@playwright/test';
import { addBackpackToCart, logIn, openCart } from './checkout-helpers';

test.describe('SCRUM-101 cart review', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
  });

  test('Review cart item details and shopping options', async ({ page }) => {
    await logIn(page);
    await addBackpackToCart(page);
    await openCart(page);

    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
    await expect(page.getByText('$29.99', { exact: true })).toBeVisible();
    await expect(page.getByText('carry.allTheThings()', { exact: false })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Continue Shopping' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Checkout' })).toBeVisible();

    await page.getByRole('button', { name: 'Continue Shopping' }).click();
    await expect(page).toHaveURL(/inventory\.html$/);
  });

  test('Display the cart item total', async ({ page }) => {
    test.fail(true, 'AC1 requires a cart total; the live application does not display one in the cart.');

    await logIn(page);
    await addBackpackToCart(page);
    await openCart(page);

    await expect(page.getByText(/Item total: \$29\.99/)).toBeVisible();
  });
});
