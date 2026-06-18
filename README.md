# Email and Phone Validator

An advanced web-based validation tool for email addresses and Israeli phone numbers.

## Features

- **Email Validation**: Validates email format and extracts domain names
- **Phone Validation**: Validates Israeli phone numbers (mobile and landline)
- **Batch Processing**: Validate multiple emails at once with detailed results
- **User-Friendly Interface**: Interactive web interface with real-time feedback
- **Detailed Error Messages**: Clear feedback on validation failures

## Project Structure

```
email-validator/
├── index.html           # Main HTML interface
├── package.json         # Project metadata and dependencies
├── src/
│   ├── app.js          # Main application logic
│   └── utils/
│       └── validators.js # Email and phone validation functions
└── tests/
    └── validators.test.js # Unit tests
```

## Installation

1. Clone or download the project
2. Install dependencies:
```bash
npm install
```

## Usage

### In Browser
Open `index.html` in your web browser to use the interactive validator.

### In JavaScript
```javascript
// Import validators
const { validateEmail, validatePhone, extractDomain } = require('./src/utils/validators');

// Validate email
const emailResult = validateEmail('user@example.com');
console.log(emailResult); // { isValid: true, error: null }

// Extract domain
const domain = extractDomain('user@example.com');
console.log(domain); // 'example.com'

// Validate Israeli phone
const isPhoneValid = validatePhone('050-1234567');
console.log(isPhoneValid); // true/false
```

## API Reference

### validateEmail(email)
Validates email format and returns detailed validation result.

**Parameters:**
- `email` (string): Email address to validate

**Returns:**
- `{ isValid: boolean, error: string|null }`

### extractDomain(email)
Extracts domain name from a valid email address.

**Parameters:**
- `email` (string): Email address

**Returns:**
- `string|null`: Domain name if valid, null otherwise

### validatePhone(phone)
Validates Israeli phone number format.

**Parameters:**
- `phone` (string): Phone number to validate

**Returns:**
- `boolean`: True if valid, false otherwise

## Testing

Run the test suite:
```bash
npm test
```

## Requirements

- Node.js (for running tests)
- Modern web browser (for using the interface)

## Supported Phone Formats

- 050-XXXXXXX (mobile)
- 02-XXXXXXX (landline)
- +972-50-XXXXXXX (international format)
- Without hyphens

## License

MIT
# מאמת אימייל וטלפון

כלי אימות מתקדם המבוסס על אינטרנט לכתובות אימייל ומספרי טלפון ישראליים.

## תכונות

- **אימות אימייל**: אימות פורמט אימייל וחילוץ שם הדומיין
- **אימות טלפון**: אימות מספרי טלפון ישראליים (נייד וקווי)
- **עיבוד קבוצות**: אימות מספר אימיילים בו-זמנית עם תוצאות מפורטות
- **ממשק ידידותי**: ממשק אינטראקטיבי עם משוב בזמן אמת
- **הודעות שגיאה מפורטות**: משוב ברור על כשלים באימות

## מבנה הפרויקט

```
email-validator/
├── index.html           # ממשק HTML ראשי
├── package.json         # מטא-נתונים וקיימות הפרויקט
├── src/
│   ├── app.js          # היגיון האפליקציה הראשי
│   └── utils/
│       └── validators.js # פונקציות אימות אימייל וטלפון
└── tests/
    └── validators.test.js # בדיקות יחידה
```

## התקנה

1. שכפל או הורד את הפרויקט
2. התקן קיימות:
```bash
npm install
```

## שימוש

### בדפדפן
פתח את קובץ `index.html` בדפדפן שלך כדי להשתמש במאמת האינטראקטיבי.

### ב-JavaScript
```javascript
// ייבוא מאמתים
const { validateEmail, validatePhone, extractDomain } = require('./src/utils/validators');

// אימות אימייל
const emailResult = validateEmail('user@example.com');
console.log(emailResult); // { isValid: true, error: null }

// חילוץ דומיין
const domain = extractDomain('user@example.com');
console.log(domain); // 'example.com'

// אימות טלפון ישראלי
const isPhoneValid = validatePhone('050-1234567');
console.log(isPhoneValid); // true/false
```

## הפניה ל-API

### validateEmail(email)
מאמת פורמט אימייל וחוזר עם תוצאת אימות מפורטת.

**פרמטרים:**
- `email` (string): כתובת אימייל לאימות

**חוזר:**
- `{ isValid: boolean, error: string|null }`

### extractDomain(email)
מחלץ שם דומיין מכתובת אימייל תקינה.

**פרמטרים:**
- `email` (string): כתובת אימייל

**חוזר:**
- `string|null`: שם הדומיין אם תקין, null אחרת

### validatePhone(phone)
מאמת פורמט מספר טלפון ישראלי.

**פרמטרים:**
- `phone` (string): מספר טלפון לאימות

**חוזר:**
- `boolean`: true אם תקין, false אחרת

## בדיקות

הרץ את מערכת הבדיקות:
```bash
npm test
```

## דרישות

- Node.js (להרצת בדיקות)
- דפדפן מודרני (לשימוש בממשק)

## פורמטים טלפון נתמכים

- 050-XXXXXXX (נייד)
- 02-XXXXXXX (קווי)
- +972-50-XXXXXXX (פורמט בינלאומי)
- ללא מקפים

## רישיון

MIT
