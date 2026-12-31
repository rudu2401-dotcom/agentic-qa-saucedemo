# Agentic QA - SauceDemo

A Playwright-based QA automation project for practicing and demonstrating UI automation, API testing, and authentication checks. The current repository contains conventional automated tests; AI-agent capabilities can be added as a later development phase.

## Project objectives

- Automate key UI flows for the SauceDemo application.
- Organize UI tests using a Page Object Model.
- Practice API validation with Playwright's API request support.
- Verify authentication-related behavior and environment-variable configuration.
- Run tests locally and publish the automation code through GitHub.

## Tech stack

- JavaScript
- Node.js and npm
- Playwright Test
- dotenv for environment-variable loading
- Git and GitHub

## Project structure

```text
agentic-qa-saucedemo/
├── .github/
│   └── workflows/
├── tests/
│   ├── Pages/
│   │   └── LoginPages.js
│   ├── test-data/
│   │   └── loginData.json
│   ├── api.spec.js
│   ├── auth.spec.js
│   ├── login.spec.js
│   └── mytest.spec.js
├── .env                 # Local secrets; do not commit
├── .gitignore
├── package.json
├── package-lock.json
└── playwright.config.ts
```

The exact test files and folders may evolve as the project grows.

## Prerequisites

- Node.js (LTS recommended)
- npm
- Git

Check that Node.js and npm are installed:

```bash
node --version
npm --version
```

## Setup

Clone the repository:

```bash
git clone https://github.com/rudu2401-dotcom/agentic-qa-saucedemo.git
cd agentic-qa-saucedemo
```

Install dependencies:

```bash
npm install
```

Install the Playwright browsers:

```bash
npx playwright install
```

## Environment configuration

Some API tests read the ReqRes API key from an environment variable named `REQRES_API_KEY`.

1. Create a `.env` file in the project root (the same folder as `package.json`).
2. Add your own valid key:

```env
REQRES_API_KEY=your_api_key_here
```

3. Ensure `.env` is listed in `.gitignore`.

Never paste real API keys into source files, screenshots, issue reports, or Git commits. If a key has been exposed, revoke or rotate it in the provider dashboard and update your local `.env` file.

The project uses `dotenv` to load environment variables. Ensure the dotenv configuration is loaded before a test reads `process.env.REQRES_API_KEY`.

## Running tests

Run the full Playwright test suite:

```bash
npx playwright test
```

Run an individual test file:

```bash
npx playwright test tests/login.spec.js
npx playwright test tests/auth.spec.js
npx playwright test tests/api.spec.js
```

Open the HTML report after a test run:

```bash
npx playwright show-report
```

If your local `playwright.config.ts` uses a custom test directory or file pattern, adjust the commands to match that configuration.

## Current coverage

The repository currently includes test work for:

- UI login automation.
- API requests, including GET, POST, PUT, and DELETE.
- API-key authentication checks.
- Authentication behavior, including missing-token handling.
- Reusable login page methods and test data.

Test results depend on the current application and API availability. Run the suite to get the latest pass/fail count.

## Security notes

- Keep `.env` out of Git.
- Do not commit credentials, access tokens, or personal test data.
- Use test credentials and API keys intended for automation.
- Review `git status` before committing changes.

## Roadmap

Potential next steps for evolving this into an agentic QA project:

1. Add an AI-assisted test-case generation workflow.
2. Add failure analysis that summarizes Playwright traces, screenshots, and logs.
3. Explore resilient locator suggestions with human review before applying changes.
4. Generate structured bug reports from reproducible test failures.
5. Add an agent orchestration layer with clear permissions and execution limits.

These are roadmap items, not features currently claimed as implemented.

## Repository

[GitHub: rudu2401-dotcom/agentic-qa-saucedemo](https://github.com/rudu2401-dotcom/agentic-qa-saucedemo)
