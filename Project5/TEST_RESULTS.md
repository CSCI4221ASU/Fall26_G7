# CampusConnect - Test Results

Course: CSCI 4221 - Software Engineering
Group: 7
Tester: Jordan Rashawn Flowers
Test Date: December 5, 2026

## Testing Environment

- Operating System: macOS
- Framework: React Native
- Development Platform: Expo SDK 58
- Development Server: Metro Bundler
- Browser: Google Chrome
- Node.js: v26.13.1
- npm: 11.20.0
- Application URL: http://localhost:8081

## Functional Test Results

| Test ID | Feature | Observed Result | Status |
|---|---|---|---|
| TC01 | Application startup | Application loaded successfully | PASS |
| TC02 | Student login | Dashboard displayed after sign-in | PASS |
| TC03 | Dashboard | Academic demonstration data displayed | PASS |
| TC04 | Assignment management | Assignment list and controls displayed | PASS |
| TC05 | Assignment completion | Assignment status changed to completed | PASS |
| TC06 | Dashboard update | Upcoming assignments decreased to zero | PASS |
| TC07 | Course schedule | Five courses displayed | PASS |
| TC08 | GPA calculator | Semester GPA displayed as 3.60 | PASS |
| TC09 | Projected cumulative GPA | Result displayed as 3.66 | DISPLAY VERIFIED |
| TC10 | Graduation progress | 94 of 120 credits displayed as 78% | PASS |
| TC11 | Remaining credits | Correctly displayed 26 credits | PASS |
| TC12 | Student account | Account information displayed | PASS |
| TC13 | Logout | Returned to login screen | PASS |
| TC14 | Login after logout | Returned to dashboard | PASS |

## Graduation Calculation Verification

Completed credits: 94
Required credits: 120
Remaining credits: 120 - 94 = 26
Completion percentage: (94 / 120) x 100 = 78.33%
Displayed rounded percentage: 78%

## Development Environment Verification

Expo Doctor reported 20 out of 20 checks passed
during initial project setup.

The development server successfully bundled and
displayed the application in Google Chrome.

## Known Limitations

- Authentication is for demonstration purposes.
- Account registration has not been verified.
- Persistent database storage has not been verified.
- Native iOS and Android testing remains pending.
- Three moderate npm dependency vulnerabilities
  require further review.

## Conclusion

CampusConnect successfully demonstrated its core
academic management interfaces in a web browser.
The observed results support the functionality
documented in this report.

