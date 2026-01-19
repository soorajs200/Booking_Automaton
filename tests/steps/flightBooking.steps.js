import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import xlsx from 'xlsx';
import path from 'path';

/* =====================================================
   LOAD EXCEL DATA (ONCE FOR ALL SCENARIOS)
   ===================================================== */

// Absolute path to Excel file
const excelPath = path.join(
  process.cwd(),
  'test-data',
  'flightBookingData.xlsx'
);

// Read workbook
const workbook = xlsx.readFile(excelPath);

// Get the required sheet
const sheet = workbook.Sheets['BookingData'];
if (!sheet) {
  throw new Error('Sheet "BookingData" not found in Excel');
}

// Convert Excel → JSON
const excelData = xlsx.utils.sheet_to_json(sheet, {
  defval: '',
  raw: false
});

// Helper: get row by Test Case ID (TC01, TC02…)
const getRowByTcId = (tcId) => {
  const row = excelData.find(r => r.tcId === tcId);
  if (!row) {
    throw new Error(`Test case ${tcId} not found in Excel`);
  }
  return row;
};

// Helper: convert Excel date → ISO (YYYY-MM-DD)
const toISODate = (value) => {
  const d = new Date(value);
  if (isNaN(d.getTime())) {
    throw new Error(`Invalid date format in Excel: ${value}`);
  }
  return d.toISOString().slice(0, 10);
};

/* =====================================================
   GHERKIN STEP DEFINITIONS
   ===================================================== */

/**
 * GIVEN STEP
 * Opens the flight booking application
 */
Given('the flight booking page is opened', async function () {
  await this.page.goto('http://localhost:5173/');
});

/**
 * WHEN STEP
 * Enters flight search details using Excel data
 */
When('the user enters flight details for {string}', async function (tcId) {
  // Fetch Excel row for the given TC ID
  const row = getRowByTcId(tcId);

  // Store row in World so other steps can use it
  this.row = row;

  // FROM city
  await this.page.getByRole('textbox', { name: 'e.g. DEL' }).fill(row.fromCity);
  await this.page.getByText(new RegExp(row.fromCity, 'i')).first().click();

  // TO city
  await this.page.getByRole('textbox', { name: 'e.g. BOM' }).fill(row.toCity);
  await this.page.getByText(new RegExp(row.toCity, 'i')).first().click();

  // Dates
  await this.page.getByRole('textbox').nth(2).fill(toISODate(row.departDate));
  await this.page.getByRole('textbox').nth(3).fill(toISODate(row.returnDate));

  // Travel class
  await this.page.getByRole('combobox').selectOption(row.travelClass);
});

/**
 * WHEN STEP
 * Searches and selects a flight
 */
When('the user searches and books a flight', async function () {
  await this.page.getByRole('button', { name: 'Search Flights' }).click();
  await this.page.getByRole('button', { name: 'Book' }).first().click();
});

/**
 * WHEN STEP
 * Enters passenger details using Excel data
 * IMPORTANT: tcId parameter MUST be present
 */
When('the user enters passenger details for {string}', async function (tcId) {
  // Use row stored earlier
  const row = this.row;

  // Passenger name
  await this.page.getByRole('textbox', { name: 'John', exact: true }).fill(row.firstName);
  await this.page.getByRole('textbox', { name: 'Doe' }).fill(row.lastName);

  // Gender
  if (row.gender === 'Male') {
    await this.page.getByRole('radio', { name: 'Male', exact: true }).check();
  }

  // Contact details
  await this.page.getByRole('textbox', { name: 'john@example.com' }).fill(row.email);
  await this.page.getByRole('textbox', { name: '+91 98765' }).fill(row.phone);
});

/**
 * THEN STEP
 * Confirms booking and validates success
 */
Then('the booking should be confirmed', async function () {
  await this.page.getByRole('button', { name: 'Confirm Booking' }).click();

  // Assertion
  await expect(this.page.getByText('Booking Confirmed!')).toBeVisible();
});
