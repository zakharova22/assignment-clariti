# Sauce Demo E2E Tests

Automated end-to-end tests for the Sauce Demo website using Playwright.

## Setup

1. Prerequisites:
   - Node.js 14+
   - npm
   - Java (for Allure reports)

2. Install dependencies:
   ```bash
   npm install && npm run update-browsers
   ```
3. Configure environment:
   ```bash
   cp .env.example .env
   ```

4. Run tests:
   ```bash
   npm run test        # Run all tests
   npm run test:ui     # Run with UI mode
   npm run test:headed # Run in headed mode
   ```

## Features

✅ Modern Test Architecture:
- Page Object Model for maintainability
- Test data fixtures and utils
- AAA pattern (Arrange, Act, Assert)

📊 Advanced Reporting:
- HTML and Allure reports
- Automatic screenshots on failure
- Video recording for failed tests

⚡️ CI/CD Ready:
- Parallel test execution
- Flaky test retries
- Cross-browser testing
- Multiple reporting formats

## Project Structure
```
src/
├── page-objects/    # Page Object Models
├── fixtures/        # Test data and fixtures
└── utils/          # Utility functions
tests/              # Test specs
```

## Available Scripts

Test Execution:
- `test` - Run all tests
- `test:parallel` - Run in parallel
- `test:smoke` - Run smoke tests
- `test:ui` - Open UI mode
- `test:headed` - Run in browser
- `test:debug` - Debug mode

Reporting:
- `report` - Open HTML report
- `report:allure` - View Allure report
