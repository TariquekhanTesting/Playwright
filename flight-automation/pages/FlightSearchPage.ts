import { expect, Locator, Page } from '@playwright/test';

export class FlightSearchPage {
  readonly page: Page;
  readonly departureField: Locator;
  readonly destinationField: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.departureField = page.locator(
      'input[data-selenium="flight-origin-search-input"]'
    );

    this.destinationField = page.locator(
      'input[data-selenium="flight-destination-search-input"]'
    );

    this.searchButton = page.locator(
      'button[data-element-name="flight-search"]'
    );
  }

async closeOfferPopup() {
  // Check the main page and all its frames
  for (const frame of this.page.frames()) {
    const closeButton = frame.locator(
      'button.agd-close[aria-label="Close"]'
    );

    try {
      await closeButton.waitFor({
        state: 'visible',
        timeout: 1000,
      });

      await closeButton.click();
      console.log('Agoda promotional popup closed');
      return;
    } catch {
      // Continue checking other frames
    }
  }

  console.log('Promotional popup not found');
}

async open() {
  await this.page.goto('https://www.agoda.com/en-in/?utm_source=chatgpt.com#flights', {
    waitUntil: 'domcontentloaded',
  });

  await this.page.waitForLoadState('networkidle').catch(() => {});
}

async expectSearchFormVisible() {
    await expect(this.departureField).toBeVisible();
    await expect(this.destinationField).toBeVisible();
}

async verifySearchResults() {
  const resultTitle = this.page.locator(
    'h2[data-testid="title"][data-component="mob-flight-result-title"]'
  );

  await expect(resultTitle).toBeVisible({
    timeout: 15000,
  });

  await expect(resultTitle).toHaveText(
    'Flights from New Delhi to Mumbai'
  );
}
  
async chooseAirport(field: Locator, airportCode: string) {
  // Click the airport input
  await expect(field).toBeVisible();
  await field.click();

  // Enter airport code
  await field.fill(airportCode);

  // Locate the matching Agoda autocomplete suggestion
  const suggestion = this.page.locator(
    `li[data-testid="autosuggest-item"][data-element-object-id="${airportCode}"]`
  );

  // Wait until suggestion appears
  await expect(suggestion).toBeVisible({
    timeout: 10000,
  });

  // Select the airport
  await suggestion.dblclick();

  console.log(`Selected airport: ${airportCode}`);
}

async selectRoute(from: string, to: string) {
    await this.chooseAirport(this.departureField, from);
    await this.chooseAirport(this.destinationField, to);
}
  
async selectDate(date: Date) {
  const dateControl = this.page.locator('#flight-departure');

  await expect(dateControl).toBeVisible();
  await dateControl.click();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  const dateString = `${year}-${month}-${day}`;

  const dayButton = this.page.locator(
    `td[data-day="${dateString}"]:not([data-disabled="true"]) button`
  );

  await expect(dayButton).toBeVisible({ timeout: 10000 });
  await expect(dayButton).toBeEnabled();

  await dayButton.click();

  console.log(`Selected departure date: ${dateString}`);
}

async search() {
    await expect(this.searchButton).toBeVisible();
    await this.searchButton.click();
}

async verifySelectedDate(date: Date) {
  const expectedDate = date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
  });

  const dateLocator = this.page.locator(
    `button[role="radio"][data-id="${expectedDate}"]`
  );

  await expect(dateLocator).toBeVisible();

  await expect(dateLocator).toHaveAttribute(
    'aria-checked',
    'true'
  );

  console.log(`Verified tomorrow's date is selected: ${expectedDate}`);
}

}
