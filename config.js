/* ===== הקובץ היחיד שצריך לערוך =====
   כל עוד firebase.apiKey ריק, האתר עובד ב"מצב תצוגה": בלי התחברות ובלי מעקב.
   הערכים של Firebase אינם סוד (הם מזהים את הפרויקט); ההגנה היא ב-firestore.rules. */
window.SITE_CONFIG = {
  firebase: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    appId: ""
  },
  recaptchaSiteKey: "",    // לא חובה: מפתח App Check (reCAPTCHA v3)
  scrollTexts: true,       // true = מציג את "מגילות משמרות הכהונה" (הבעלים אישר פרסום)
  operator: {              // מופיע בהצהרת הנגישות ובמדיניות הפרטיות. חובה למלא לפני פרסום.
    name: "מיכאל",
    email: "3michae110@gmail.com",
    phone: "",
    updated: "12.12.2026"            // למשל "8.12.2026"
  }
};
