/**
 * מאמת פורמט של אימייל ומחזיר אובייקט עם התוצאה או שגיאה מפורטת
 * @param {string} email 
 * @returns {{isValid: boolean, error: string|null}}
 */
function validateEmail(email) {
    if (!email || typeof email !== 'string') {
        return { isValid: false, error: "לא הוכנס קלט" };
    }
    
    const trimmed = email.trim();
    
    // בדיקה בסיסית: האם קיים @
    if (!trimmed.includes('@')) {
        return { isValid: false, error: "כתובת אימייל חייבת להכיל את הסימן @" };
    }
    
    // RegEx מלא ותקני לאימות פורמט אימייל
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    
    if (!emailRegex.test(trimmed)) {
        return { isValid: false, error: "מבנה הדומיין או השם אינו תקין (לדוגמה: תסיומת קצרה מדי)" };
    }
    
    return { isValid: true, error: null };
}

/**
 * מחלץ את שם הדומיין מכתובת אימייל תקינה
 * @param {string} email 
 * @returns {string|null}
 */
function extractDomain(email) {
    const validation = validateEmail(email);
    if (!validation.isValid) return null;
    
    // שימוש ב-RegEx עם Capturing Group כדי לתפוס את מה שאחרי ה-@
    const domainRegex = /@([a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/;
    const match = email.match(domainRegex);
    return match ? match[1] : null;
}

/**
 * מאמת מספר טלפון ישראלי (נייד או נייח)
 * @param {string} phone 
 * @returns {boolean}
 */
function validatePhone(phone) {
    if (!phone) return false;
    // RegEx לטלפון ישראלי: תומך ב-05X-XXXXXXX, +972..., או בלי מקפים בכלל
    const phoneRegex = /^(?:\+972|0)([23489]|5[0-9]|7[7])[-]?\d{7}$/;
    return phoneRegex.test(phone.trim());
}

/**
 * מאמת קבוצה (Batch) של אימיילים ומחזיר דוח מפורט
 * @param {string[]} emailArray 
 * @returns {Array<{email: string, isValid: boolean, error: string|null, domain: string|null}>}
 */
function validateBatchEmails(emailArray) {
    if (!Array.isArray(emailArray)) return [];
    return emailArray.map(email => {
        const validation = validateEmail(email);
        return {
            email: email,
            isValid: validation.isValid,
            error: validation.error,
            domain: validation.isValid ? extractDomain(email) : null
        };
    });
}

// ייצוא הפונקציות עבור בדיקות היחידה (Node.js)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        validateEmail,
        extractDomain,
        validatePhone,
        validateBatchEmails
    };
}