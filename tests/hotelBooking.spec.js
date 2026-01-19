import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
//navigating to hotel booking page and filling the search criteria as per excel input  
    await page.goto('http://localhost:5173/');
  await page.getByRole('link', { name: 'Stays' }).click();
  await page.getByTestId('city-input').click();
  await page.getByTestId('city-input').fill('trivandrum');
  await page.getByRole('textbox').nth(1).fill('2026-07-01');
  await page.getByRole('textbox').nth(2).fill('2026-07-02');
  await page.getByRole('button', { name: 'Adults, 0 Child, 1 Room' }).click();
  await page.getByRole('button', { name: '-' }).first().click();
  await page.getByTestId('book-now-btn').click();

//searching for the hotel name(we have to fetch from excel now it is not like that) in each page and clicking on view deal button
  await expect(page.getByRole('main')).toContainText('O by Tamara');
  await expect(page.getByRole('main')).toContainText('Ocean Pearl Hotel');
  await expect(page.getByRole('main')).toContainText('Capital Residency');
  await expect(page.getByRole('main')).toContainText('Skyline Suites');
  await expect(page.getByRole('main')).toContainText('Heritage Haven');
  await page.getByRole('button', { name: 'View Deal' }).first().click();

//as per the excel input selecting the room type by searching the room type on each 
  await expect(page.getByRole('main')).toContainText('Standard Room');
  await expect(page.getByRole('main')).toContainText('Deluxe Room');
  await expect(page.getByRole('main')).toContainText('Luxury Suite');
  await page.getByRole('button', { name: 'Select' }).nth(2).click();

  //filling the guest details as per excel input
  await page.getByRole('textbox', { name: 'Enter your full name' }).click();
  await page.getByRole('textbox', { name: 'Enter your full name' }).fill('sooraj S');
  await page.getByRole('textbox', { name: 'name@example.com' }).click();
  await page.getByRole('textbox', { name: 'name@example.com' }).fill('soorajsuresh2@gmail.com');
  await page.getByRole('textbox', { name: 'Mobile number' }).click();
  await page.getByRole('textbox', { name: 'Mobile number' }).fill('8848706482');
  await page.getByRole('button', { name: 'Confirm Booking' }).click();
  await expect(page.getByRole('heading')).toContainText('Booking Confirmed!');
});