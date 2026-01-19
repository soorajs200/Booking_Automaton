import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await page.getByRole('textbox', { name: 'New Delhi' }).click();
  await page.getByRole('textbox', { name: 'New Delhi' }).fill('trivandrum');
  await page.getByRole('textbox', { name: 'Mumbai' }).click();
  await page.getByRole('textbox', { name: 'Mumbai' }).fill('bombay');
  await page.getByRole('textbox').nth(2).fill('2026-07-01');
  await page.getByRole('textbox').nth(3).fill('2026-10-26');
  await page.getByRole('combobox').selectOption('Economy');
  await page.getByRole('button', { name: 'Search Flights' }).click();
  await page.getByRole('button', { name: 'Book Now' }).first().click();
  await page.getByRole('textbox', { name: 'First Name' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill('sooraj');
  await page.getByRole('textbox', { name: 'Surname' }).click();
  await page.getByRole('textbox', { name: 'Surname' }).fill('suresh');
  await page.locator('label').filter({ hasText: /^Male$/ }).click();
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('soorajsuresh200@gmail.com');
  await page.getByRole('textbox', { name: 'Phone Number' }).click();
  await page.getByRole('textbox', { name: 'Phone Number' }).fill('8848706738');
  await page.getByRole('button', { name: 'Confirm Booking' }).click();
  await expect(page.locator('#root')).toContainText('Booking Confirmed!');
});