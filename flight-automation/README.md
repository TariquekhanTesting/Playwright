# Playwright TypeScript Automation Framework

An end-to-end test automation framework built with **Playwright and TypeScript**. It currently automates the flight search flow of a live travel site and is structured so that more applications and domains can be added.

It began as a technical assessment and is now my personal automation framework, where I focus on maintainable page objects and real business workflows.

## Tech Stack
- Playwright Test
- TypeScript
- Node.js
- Page Object Model (POM)
- Playwright HTML Reporter

## Current Coverage
**Travel: flight search (Agoda)**
- AT01: the flight search form is available
- AT02: search flights from DEL (Delhi) to BOM (Mumbai) for tomorrow
- AT03: search flights from DEL to BOM for today
- Each search verifies the results page and the selected date

## Framework Highlights
- Page Object Model keeps locators separate from test intent (`pages/FlightSearchPage.ts`).
- Route test data is held in JSON (`test-data/flights.json`).
- Playwright auto-waiting and web-first assertions are used instead of fixed sleeps.
- Trace, screenshot and video are retained on failure, with an HTML report for every run.
- Browser console errors, failed requests and HTTP errors are logged during each test.
- Failed tests are retried once.

## Project Structure
```
flight-automation/
  pages/         Page objects
  tests/         Test specs
  test-data/     JSON test data
  playwright.config.ts
```

## Prerequisites
- Node.js 20 or later
- npm
- Internet access

## Setup
```bash
npm install
npx playwright install chromium
```

## Run
```bash
npm test
```

Run with a visible browser:
```bash
npm run test:headed
```

Open the HTML report:
```bash
npm run report
```

## Known Limitation
The tests run against a live public site, which can show promotional popups or bot-verification checks. The framework closes the offer popup when it appears; a bot-verification page is an environment limitation, not a product defect.

## Roadmap
- E-commerce coverage: product search, product details, cart and checkout
- Negative tests: missing route or date, same origin and destination
- API automation
- Cross-browser execution (Firefox, WebKit)
- Jenkins CI/CD pipeline
