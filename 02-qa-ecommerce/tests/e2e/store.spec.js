const { test, expect } = require('@playwright/test');

test('shows the sample products', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Sample Store' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Notebook' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Desk lamp' })).toBeVisible();
});

test('adds a product and updates the cart', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Add Notebook to cart' }).click();
  await expect(page.getByRole('status')).toHaveText('1 product type(s) in cart');
  await expect(page.getByRole('listitem')).toHaveText('Notebook × 1');
});
