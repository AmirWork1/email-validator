// המאזינים לאירועים יופעלו רק כשטקסט ה-HTML נטען במלואו
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. טיפול באימייל בודד
    const btnSingle = document.getElementById('btnValidateSingle');
    const inputSingle = document.getElementById('singleEmail');
    const resSingle = document.getElementById('singleResult');

    btnSingle.addEventListener('click', () => {
        const email = inputSingle.value;
        const result = validateEmail(email); // פונקציה מ-validators.js
        
        resSingle.style.display = 'block';
        if (result.isValid) {
            const domain = extractDomain(email);
            resSingle.className = 'result success';
            resSingle.innerHTML = `✅ האימייל תקין! <br> 🌐 דומיין שחולץ: <strong>${domain}</strong>`;
            // דרישת המתחילים: הודעת alert/קונסול
            console.log(`Email validated successfully: ${email}`);
        } else {
            resSingle.className = 'result error';
            resSingle.innerHTML = `❌ אימייל לא תקין. סיבה: ${result.error}`;
            alert(`שגיאת אימות: ${result.error}`);
        }
    });

    // 2. טיפול באימות טלפון
    const btnPhone = document.getElementById('btnValidatePhone');
    const inputPhone = document.getElementById('phoneInput');
    const resPhone = document.getElementById('phoneResult');

    btnPhone.addEventListener('click', () => {
        const phone = inputPhone.value;
        const isValid = validatePhone(phone);
        
        resPhone.style.display = 'block';
        if (isValid) {
            resPhone.className = 'result success';
            resPhone.innerText = '✅ מספר הטלפון הישראלי תקין!';
        } else {
            resPhone.className = 'result error';
            resPhone.innerText = '❌ מספר טלפון לא תקין (השתמש בפורמט ישראלי חוקי).';
        }
    });

    // 3. טיפול בבדיקת Batch (קבוצה)
    const btnBatch = document.getElementById('btnValidateBatch');
    const textareaBatch = document.getElementById('batchEmails');
    const batchContainer = document.getElementById('batchResultContainer');
    const batchTableBody = document.getElementById('batchTableBody');

    btnBatch.addEventListener('click', () => {
        const text = textareaBatch.value;
        // פיצול לפי שורות והסרת רווחים מיותרים
        const emailList = text.split('\n').map(e => e.trim()).filter(e => e.length > 0);
        
        const results = validateBatchEmails(emailList);
        
        // ניקוי הטבלה הקודמת
        batchTableBody.innerHTML = '';
        batchContainer.style.display = 'block';
        
        results.forEach(res => {
            const row = document.createElement('tr');
            
            const tdEmail = document.createElement('td');
            tdEmail.innerText = res.email;
            
            const tdStatus = document.createElement('td');
            tdStatus.innerText = res.isValid ? 'תקין' : 'לא תקין';
            tdStatus.style.color = res.isValid ? 'green' : 'red';
            tdStatus.style.fontWeight = 'bold';
            
            const tdDetails = document.createElement('td');
            tdDetails.innerText = res.isValid ? `דומיין: ${res.domain}` : `שגיאה: ${res.error}`;
            
            row.appendChild(tdEmail);
            row.appendChild(tdStatus);
            row.appendChild(tdDetails);
            batchTableBody.appendChild(row);
        });
    });
});