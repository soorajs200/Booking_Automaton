import { test, expect } from '@playwright/test';
import xlsx from 'xlsx';
import path from 'path';

/* =========================
   READ EXCEL
   ========================= */

const excelPath = path.join(
  process.cwd(),
  'test-data',
  'flightBookingData.xlsx'
);

const workbook = xlsx.readFile(excelPath);
const sheet = workbook.Sheets['BookingData'];

if (!sheet) {
  throw new Error('Sheet "BookingData" not found in Excel');
}

const data = xlsx.utils.sheet_to_json(sheet, {
  defval: '',
  raw: false
});

/* =========================
   DATE CONVERSION
   ========================= */
const toISODate = (value) => {
  const d = new Date(value);
  if (isNaN(d.getTime())) {
    throw new Error(`Invalid date from Excel: ${value}`);
  }
  return d.toISOString().slice(0, 10);
};

/* =========================
   TESTS (TC01, TC02…)
   ========================= */

for (const row of data) {

  test(`${row.tcId} - Flight booking (styled UI)`, async ({ page }) => {

    console.log('Running:', row.tcId);

    await page.goto('http://localhost:5173/');

    /* ---------- FROM ---------- */
    await page.getByRole('textbox', { name: 'e.g. DEL' }).click();
    await page.getByRole('textbox', { name: 'e.g. DEL' }).fill(row.fromCity);
    await page.getByText(new RegExp(row.fromCity, 'i')).first().click();

    /* ---------- TO ---------- */
    await page.getByRole('textbox', { name: 'e.g. BOM' }).click();
    await page.getByRole('textbox', { name: 'e.g. BOM' }).fill(row.toCity);
    await page.getByText(new RegExp(row.toCity, 'i')).first().click();

    /* ---------- DATES ---------- */
    await page.getByRole('textbox').nth(2).fill(toISODate(row.departDate));
    await page.getByRole('textbox').nth(3).fill(toISODate(row.returnDate));

    /* ---------- CLASS ---------- */
    await page.getByRole('combobox').selectOption(row.travelClass);

    /* ---------- SEARCH ---------- */
    await page.getByRole('button', { name: 'Search Flights' }).click();
    await page.getByRole('button', { name: 'Book' }).first().click();

    /* ---------- PASSENGER DETAILS ---------- */
    await page.getByRole('textbox', { name: 'John', exact: true }).fill(row.firstName);
    await page.getByRole('textbox', { name: 'Doe' }).fill(row.lastName);

    if (row.gender === 'Male') {
      await page.getByRole('radio', { name: 'Male', exact: true }).check();
    }

    await page.getByRole('textbox', { name: 'john@example.com' }).fill(row.email);
    await page.getByRole('textbox', { name: '+91 98765' }).fill(row.phone);

    /* ---------- CONFIRM ---------- */
    await page.getByRole('button', { name: 'Confirm Booking' }).click();

    /* ---------- ASSERT ---------- */
    await expect(page.getByText('Booking Confirmed!')).toBeVisible();
    await expect(page.getByText('Your flight')).toBeVisible();
  });

}
