
##  Overview

This framework automates testing for a demo Kanban board application hosted at [https://animated-gingersnap-8cf7f2.netlify.app/](https://animated-gingersnap-8cf7f2.netlify.app/). It demonstrates enterprise-grade testing practices with clean architecture, data-driven testing, and comprehensive reporting.

##  Framework Architecture

### Design Patterns Used
- **Page Object Model (POM)**: UI interactions are encapsulated in dedicated page classes
- **Data-Driven Testing**: Test data is externalized to JSON files
- **Configuration Management**: Environment settings stored in `package.json`

### Key Features
- ✅ Clean, maintainable code structure
- ✅ Data-driven test execution
- ✅ Comprehensive error handling
- ✅ Detailed HTML reporting with screenshots
- ✅ Cross-browser testing support
- ✅ Parallel test execution

## 📁 Project Structure

```
playwright-test-suite/
├── 📄 package.json              # Project config & dependencies
├── ⚙️ playwright.config.js      # Playwright global settings
├── 📖 README.md                 # This documentation
├── tests/
│   ├── e2e/                     # Test specifications
│   │   └── 📝 boards.spec.js    # Board functionality tests
│   ├── pages/                   # Page Object classes
│   │   ├── 🔐 LoginPage.js      # Login page interactions
│   │   └── 📋 BoardPage.js      # Board page interactions
│   └── data/
│       └── 📊 tasks.json        # Test case data
├── test-results/                # Generated reports & artifacts
└── playwright-report/           # HTML test reports
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** (comes with Node.js)
- **Git** (for cloning repository)

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd playwright-test-suite
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Install Playwright browsers**:
   ```bash
   npx playwright install
   ```

### Verify Installation

Run a quick test to ensure everything is set up correctly:
```bash
npm test
```

You should see 6 tests passing if setup is successful.

## ⚙️ Configuration

### Application Settings

All environment-specific settings are configured in `package.json` under the `config` section:

```json
{
  "config": {
    "baseUrl": "https://animated-gingersnap-8cf7f2.netlify.app/",
    "testUser": {
      "username": "admin",
      "password": "password123"
    }
  }
}
```

**Configuration Parameters:**
- `baseUrl`: The URL of the application under test
- `testUser.username`: Login username for authentication
- `testUser.password`: Login password for authentication

### Playwright Settings

Global Playwright configuration is in `playwright.config.js`:
- Browser settings (Chromium, Firefox, Safari)
- Test timeouts and retries
- Screenshot and video capture settings
- Parallel execution configuration

## 📊 Test Data Management

### Test Data Structure

Test cases are defined in `tests/data/tasks.json`:

```json
[
  {
    "id": "TC1",
    "board": "Web Application",
    "column": "To Do",
    "title": "Implement user authentication",
    "tags": ["Feature", "High Priority"]
  }
]
```

**Data Fields:**
- `id`: Unique test case identifier
- `board`: Board name to navigate to
- `column`: Column name where card should be located
- `title`: Card title to verify
- `tags`: Array of tags that should be present on the card

### Adding New Test Cases

1. Add new test data to `tests/data/tasks.json`
2. Add corresponding test method in `tests/e2e/boards.spec.js`
3. Use the existing `runBoardTest()` helper function

Example:
```javascript
// In tasks.json
{
  "id": "TC7",
  "board": "New Board",
  "column": "Backlog",
  "title": "New Feature",
  "tags": ["Enhancement"]
}

// In boards.spec.js
test('TC7 - New Board - Backlog - New Feature', async ({ page }) => {
  await runBoardTest(boardPage, 'TC7');
});
```

## 🧪 Running Tests

### Available Commands

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests in headless mode |
| `npm run test:headed` | Run all tests in headed mode (visible browser) |
| `npm run report` | View HTML test report |
| `npm run codegen` | Generate test code interactively |

### Running Specific Tests

```bash
# Run specific test file
npx playwright test tests/e2e/boards.spec.js

# Run specific test by name
npx playwright test --grep "TC1"

# Run tests in specific browser
npx playwright test --project=chromium

# Run with debugging
npx playwright test --debug
```

### Test Execution Options

```bash
# Run tests with different browsers
npx playwright test --project=firefox
npx playwright test --project=webkit

# Run tests in parallel (default)
npx playwright test --workers=4

# Generate JUnit XML report
npx playwright test --reporter=junit
```

## 📋 Understanding Test Structure

### Page Object Classes

**LoginPage.js**: Handles authentication interactions
```javascript
class LoginPage {
  async login(email, password) {
    // Implementation details
  }
}
```

**BoardPage.js**: Manages board and card interactions
```javascript
class BoardPage {
  async navigateToBoard(boardName) {
    // Navigate to specific board
  }

  async verifyCardInColumnWithTags({ columnName, cardTitle, tags }) {
    // Verify card exists with correct tags
  }
}
```

### Test Specifications

Tests use Playwright's test runner with beforeEach setup:

```javascript
test.describe('Board Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Setup: login and initialize page objects
  });

  test('Test Case Name', async ({ page }) => {
    // Test logic using page objects
  });
});
```

## 📈 Reporting & Debugging

### HTML Reports

After test execution, view detailed reports:
```bash
npm run report
```

Reports include:
- ✅ Test execution timeline
- 📸 Screenshots on failures
- 🎥 Video recordings (configurable)
- 📊 Performance metrics
- 🔍 Detailed error logs

### Debugging Failed Tests

1. **Check HTML Report**: Run `npm run report` for visual debugging
2. **View Trace Files**: Use Playwright's trace viewer
   ```bash
   npx playwright show-trace test-results/trace.zip
   ```
3. **Run in Headed Mode**: Use `npm run test:headed` to see browser actions
4. **Interactive Debugging**: Use `--debug` flag for step-through debugging

### Common Issues

**❌ "Element not found" errors:**
- Check if application UI has changed
- Verify selectors in page object classes
- Update test data if card/column names changed

**❌ Authentication failures:**
- Verify credentials in `package.json` config
- Check if application login flow changed

**❌ Timeout errors:**
- Increase timeout in `playwright.config.js`
- Check network connectivity
- Verify application performance

## 🛠️ Development Workflow

### Adding New Page Objects

1. Create new file in `tests/pages/`
2. Follow existing patterns:
   ```javascript
   class NewPage {
     constructor(page) {
       this.page = page;
       // Define locators
     }

     async methodName() {
       // Implement interactions
     }
   }

   module.exports = NewPage;
   ```

### Modifying Selectors

Use Playwright's codegen to identify new selectors:
```bash
npm run codegen
```

### Best Practices

- 🔍 **Use semantic selectors** (`getByRole`, `getByLabel`) over CSS selectors
- 🏷️ **Add meaningful names** to locators and test cases
- ⚡ **Keep tests focused** - one test should verify one behavior
- 🔄 **Use page objects** for all UI interactions
- 📊 **Externalize test data** to JSON files
- 🧪 **Write descriptive assertions** with clear error messages

## 🤝 Contributing

### Code Standards
- Use ES6+ JavaScript features
- Follow consistent naming conventions
- Add comments for complex logic
- Keep functions small and focused

### Pull Request Process
1. Create feature branch from `main`
2. Make changes following established patterns
3. Add/update tests for new functionality
4. Ensure all tests pass
5. Submit pull request with clear description

## 📚 Additional Resources

- [Playwright Documentation](https://playwright.dev/)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [Page Object Model Guide](https://martinfowler.com/bliki/PageObject.html)
- [JavaScript Testing Best Practices](https://github.com/goldbergyoni/javascript-testing-best-practices)

## 📞 Support

For questions or issues:
1. Check this README for common solutions
2. Review HTML test reports for detailed error information
3. Run tests in headed mode for visual debugging
4. Check Playwright documentation for API details
