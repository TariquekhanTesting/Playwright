# Playwright TypeScript – Multi-Domain Automation Framework

A reusable end-to-end test automation framework built using **Playwright and TypeScript**, designed to automate web applications across multiple business domains.

Originally created as a technical assessment project, it has evolved into my personal automation framework, focusing on reusability, maintainability, and real-world business workflows.

## Tech Stack
- Playwright
- TypeScript
- Node.js
- Page Object Model (POM)
- Playwright HTML Reporter

## Automation Coverage
- **Travel & Airline:** Flight search, route validation, date selection, and search results.
- **E-commerce:** Product search, product details, cart, and checkout workflows.
- **Multiple Domains:** Designed to support additional applications and business workflows.

## Framework Highlights
- Page Object Model (POM).
- Reusable page methods and utilities.
- Playwright auto-waiting and web-first assertions.
- Screenshots, videos, and traces for debugging.
- HTML execution reports.
- Scalable multi-domain architecture.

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

## Roadmap
- Expand automation coverage across multiple domains.
- Add API automation.
- Implement data-driven testing.
- Add cross-browser execution.
- Integrate Jenkins CI/CD.
- Explore AI-assisted test automation.

## About
This is my personal QA automation framework, built to demonstrate practical experience in designing and maintaining reusable, scalable automation solutions.

**Focus:** Playwright | TypeScript | JavaScript | Automation Testing | API Testing | CI/CD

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
