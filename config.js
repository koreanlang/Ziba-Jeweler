// SAYTIN AYARLARI. Quraşdırma qaydası: QURASDIRMA.md
// firebase boş (null) qaldıqca sayt SINAQ rejimində işləyir: hər şey yalnız bu brauzerdə saxlanır.
export const config = {
  firebase: null,
  /* Firebase konsolundan götürdüyünüz məlumatı yuxarıdakı null yerinə yazın, məsələn:
  firebase: {
    apiKey: "...",
    authDomain: "layihe.firebaseapp.com",
    projectId: "layihe",
    storageBucket: "layihe.firebasestorage.app",
    messagingSenderId: "...",
    appId: "..."
  }, */

  // Ustanın Gmail ünvanı. Eyni ünvanı firestore.rules və storage.rules fayllarına da yazın.
  adminEmails: ["usta@gmail.com"],

  // Hansı giriş üsulları görünsün. Yalnız Firebase-də aktiv etdiklərinizi true edin.
  login: { google: true, email: true, phone: true, facebook: true }
};
