
import { test, expect } from '@playwright/test';
import { FlightSearchPage } from '../pages/FlightSearchPage';

const tomorrow = () => {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date;
};

function today(): Date {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date;
}

test.describe('Agoda.com flight search – DEL to BOM', () => {

  test.beforeEach(async ({ page }) => {
    const flights = new FlightSearchPage(page);

    page.on('console', msg => {
      if (msg.type() === 'error') {
        console.log('BROWSER CONSOLE ERROR:', msg.text());
      }
    });

    page.on('pageerror', error => {
      console.log('PAGE ERROR:', error.message);
    });

    page.on('requestfailed', request => {
      console.log(
        'REQUEST FAILED:',
        request.url(),
        request.failure()?.errorText
      );
    });

    page.on('response', response => {
      if (response.status() >= 400) {
        console.log('HTTP ERROR:', response.status(), response.url());
      }
    });

    await flights.open();

    // Close promotional popup if it appears
    await flights.closeOfferPopup();
  });

  test('AT01 – flight search form is available', async ({ page }) => {
    const flights = new FlightSearchPage(page);
    await flights.expectSearchFormVisible();
  });

  test('AT02 – user can search flights from DEL to BOM for tomorrow', async ({ page }) => {
  const flights = new FlightSearchPage(page);
  const departureDate = tomorrow();

  await flights.selectRoute('DEL', 'BOM');
  await flights.selectDate(departureDate);
  await flights.search();

  await flights.verifySearchResults();
  await flights.verifySelectedDate(departureDate);
  });

  test('AT03 – user can search flights from DEL to BOM for today', async ({ page }) => {
  const flights = new FlightSearchPage(page);
  const departureDate = today();

  await flights.selectRoute('DEL', 'BOM');
  await flights.selectDate(departureDate);
  await flights.search();

  await flights.verifySearchResults();
  await flights.verifySelectedDate(departureDate);
});

});