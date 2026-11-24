# AKQA – Flight Search Automation Sample

Playwright + TypeScript sample for the AKQA Senior Quality Assurance Analyst (Automation) technical challenge.

## Prerequisites
- Node.js 20 or later recommended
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

## Scope
The sample covers:
- Flight search page availability
- Presence and editability of departure/destination inputs
- DEL (Delhi) to BOM (Mumbai) route entry
- Selecting tomorrow's date and submitting a search

## Important validation note
Booking.com serves a dynamic, localized page and may show consent dialogs, experiments, or automated-traffic verification. The supplied public page can also block non-interactive inspection. Therefore, the selectors in `pages/FlightSearchPage.ts` are intentionally centralized and must be verified against the live browser DOM before submission. If the page uses different accessible names or date-picker markup, update only the Page Object locators/actions.

Do not claim a passing execution until you have run the suite locally and reviewed the HTML report. A CAPTCHA/bot-verification response is an environment/access limitation, not a product defect.

## Framework decisions
- Page Object Model keeps UI locators separate from test intent.
- Playwright auto-waiting and web-first assertions reduce fixed sleeps.
- HTML report, screenshots, video, and trace are retained for diagnosis.
- Jenkins can execute `npm ci && npx playwright install --with-deps chromium && npm test`.

## Suggested next additions
- Date-specific assertions for today/tomorrow based on the selected date shown in the results.
- Negative tests for missing route/date and same origin/destination.
- API contract checks if a documented flight-search endpoint is available.
- Cross-browser projects for Firefox and WebKit after the core Chromium flow is stable.
