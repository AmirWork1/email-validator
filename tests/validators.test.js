// טעינת הפונקציות לבדיקה
const { validateEmail, extractDomain, validatePhone } = require('../src/utils/validators');

describe('בדיקות אימות אימיילים (Email Validation Tests)', () => {
    
    test('אימיילים תקינים צריכים לעבור', () => {
        expect(validateEmail('test@example.com').isValid).toBe(true);
        expect(validateEmail('user.name+tag@domain.co.il').isValid).toBe(true);
    });

    test('אימייל ללא @ צריך להיכשל עם שגיאה מתאימה', () => {
        const result = validateEmail('invalidemail.com');
        expect(result.isValid).toBe(false);
        expect(result.error).toContain('חייבת להכיל את הסימן @');
    });

    test('אימייל עם סיומת קצרה מדי או לא חוקית צריך להיכשל', () => {
        const result = validateEmail('test@domain.c');
        expect(result.isValid).toBe(false);
    });
});

describe('בדיקות חילוץ דומיין (Domain Extraction Tests)', () => {
    test('חילוץ דומיין מאימייל תקין', () => {
        expect(extractDomain('hello@google.com')).toBe('google.com');
        expect(extractDomain('admin@sub.domain.org')).toBe('sub.domain.org');
    });

    test('אימייל לא תקין צריך להחזיר null בדומיין', () => {
        expect(extractDomain('bad-email')).toBeNull();
    });
});

describe('בדיקות אימות טלפון ישראלי (Phone Validation Tests)', () => {
    test('מספרים תקינים בפורמטים שונים', () => {
        expect(validatePhone('0501234567')).toBe(true);
        expect(validatePhone('054-7654321')).toBe(true);
        expect(validatePhone('+972521234567')).toBe(true);
        expect(validatePhone('026543210')).toBe(true); // טלפון קווי ירושלמי
    });

    test('מספרים לא תקינים צריכים להיכשל', () => {
        expect(validatePhone('12345')).toBe(false); // קצר מדי
        expect(validatePhone('0651234567')).toBe(false); // קידומת לא קיימת בישראל
    });
});