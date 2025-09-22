# Elevatus Cypress Automation Suite

## Overview
This Cypress automation suite provides end-to-end testing for the Elevatus platform, including candidate registration, job application, and Jed Portal verification.

## Features
- **Complete Candidate Registration Flow**: Automated registration with email confirmation
- **Job Application Process**: Automated job application for Material Coordinator position
- **Jed Portal Integration**: Automated login and navigation to verify candidate applications
- **Robust Error Handling**: Multiple selector strategies and fallback mechanisms
- **Comprehensive Screenshots**: Visual documentation of each step
- **Video Recording**: Complete test execution videos

## Prerequisites

### System Requirements
- Node.js (v16 or higher)
- Chrome browser
- Windows/macOS/Linux

### Dependencies
- Cypress (v12.17.2)
- Mailosaur (for email testing)

## Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd elevatus-cypress-automation
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Cypress (if not already installed)**
   ```bash
   npm install cypress --save-dev
   ```

## Configuration

### Mailosaur Setup
1. Sign up for a Mailosaur account at https://mailosaur.com
2. Get your API key from the dashboard
3. Update the API key in `cypress.config.js`:
   ```javascript
   const client = new Mailosaur("YOUR_MAILOSAUR_API_KEY_HERE");
   ```

### Test Data Configuration
Update test data in the respective files:

**demo-spec.cy.js:**
```javascript
const testData = {
  jobUrl: 'https://automationszaid.elevatus.io/jobs/material-coordinator-1758443998',
  firstName: 'Demo Candidate',
  lastName: 'Test',
  email: 'demo-test-' + Date.now() + '@p0qknaf6.mailosaur.net',
  password: 'Demo123456%%',
  phone: '3030283542',
  mailosaurServerId: 'p0qknaf6'
};
```

**JedPortal.cy.js:**
```javascript
// Update credentials as needed
cy.get('#SharedInputControlRef--0---0-0-email')
  .type('your-email@elevatus.io')
cy.get('#SharedInputControlRef--0---0-0-password')
  .type('your-password')
```

## Running the Tests

### Method 1: Cypress GUI (Recommended for Development)
```bash
npx cypress open
```
- Click on the test file you want to run
- Watch the test execute in real-time
- Debug and inspect elements

### Method 2: Command Line (Headless)
```bash
# Run demo-spec.cy.js (Complete candidate flow)
npx cypress run --spec "cypress/e2e/demo-spec.cy.js" --headed --browser chrome

# Run JedPortal.cy.js (Jed Portal verification)
npx cypress run --spec "cypress/e2e/JedPortal.cy.js" --headed --browser chrome
```

### Method 3: Run All Tests
```bash
npx cypress run --headed --browser chrome
```

## Test Files Description

### 1. demo-spec.cy.js
**Purpose**: Complete end-to-end candidate registration and job application flow

**What it does**:
1. Visits the Material Coordinator job page
2. Registers a new candidate with unique email
3. Handles email confirmation via Mailosaur
4. Logs into the candidate portal
5. Selects "New Candidate" category
6. Chooses "Fill in manually" profile option
7. Submits profile and applies for the job
8. Verifies successful application

**Duration**: ~4-5 minutes
**Screenshots**: 12+ screenshots documenting each step
**Video**: Complete MP4 recording

### 2. JedPortal.cy.js
**Purpose**: Jed Portal login and navigation verification

**What it does**:
1. Logs into Jed Portal with provided credentials
2. Navigates to recruiter overview
3. Accesses job board navigation
4. Reaches Active Jobs section
5. Takes screenshots for verification

**Duration**: ~1-2 minutes
**Screenshots**: 8+ screenshots documenting navigation
**Video**: Complete MP4 recording

## Output Files

### Screenshots
Location: `cypress/screenshots/`
- Each test step is captured with descriptive filenames
- Organized by test file and test case
- High-resolution PNG format

### Videos
Location: `cypress/videos/`
- Complete test execution recordings
- MP4 format with compression
- Useful for debugging and client demonstration

### Reports
- Cypress generates detailed test reports
- Includes pass/fail status, duration, and error details
- Available in terminal output and Cypress dashboard

## Troubleshooting

### Common Issues

1. **Email Confirmation Timeout**
   - Ensure Mailosaur API key is correct
   - Check internet connection
   - Verify email server ID matches Mailosaur setup

2. **Element Not Found Errors**
   - The scripts use multiple selector strategies
   - If elements change, update selectors in the respective files
   - Check browser console for additional error details

3. **Login Failures**
   - Verify credentials are correct
   - Check if account is active
   - Ensure website is accessible

4. **Chrome Browser Issues**
   - Update Chrome to latest version
   - Try running with different browser: `--browser firefox`
   - Check Chrome permissions

### Debug Mode
Run tests with debug information:
```bash
DEBUG=cypress:* npx cypress run --spec "cypress/e2e/demo-spec.cy.js"
```

## Customization

### Adding New Tests
1. Create new `.cy.js` file in `cypress/e2e/` directory
2. Follow existing test structure
3. Use descriptive test names and step comments
4. Add screenshots at key points

### Modifying Selectors
If website elements change:
1. Update selectors in the respective test files
2. Use multiple fallback selectors for robustness
3. Test changes thoroughly before deployment

### Changing Test Data
- Update `testData` object in demo-spec.cy.js
- Modify credentials in JedPortal.cy.js
- Ensure email addresses are unique for each test run

## Best Practices

1. **Always run tests in headed mode first** to verify functionality
2. **Check screenshots** after each test run for visual verification
3. **Keep test data unique** to avoid conflicts
4. **Update selectors** if website UI changes
5. **Monitor test duration** and optimize if needed

## Support

For technical support or questions:
1. Check the troubleshooting section above
2. Review Cypress documentation: https://docs.cypress.io
3. Check test screenshots and videos for visual debugging
4. Contact the development team with specific error messages

## File Structure
```
elevatus-cypress-automation/
├── cypress/
│   ├── e2e/
│   │   ├── demo-spec.cy.js          # Main candidate flow test
│   │   ├── JedPortal.cy.js          # Jed Portal verification test
│   │   └── other test files...
│   ├── fixtures/
│   ├── screenshots/                 # Test execution screenshots
│   ├── videos/                      # Test execution videos
│   └── support/
├── cypress.config.js                # Cypress configuration
├── package.json                     # Dependencies
└── README.md                        # This file
```

## Version Information
- Cypress Version: 12.17.2
- Node Version: v20.5.0
- Chrome Version: 140
- Last Updated: September 2024

---

**Note**: This automation suite is designed for the Elevatus platform and may require updates if the website UI changes. Always test thoroughly before deploying to production environments.
