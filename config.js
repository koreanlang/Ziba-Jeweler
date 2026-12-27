// SAYTIN AYARLARI. Quraşdırma qaydası: QURASDIRMA.md
// firebase: null olsa, sayt SINAQ rejimində işləyir: hər şey yalnız bu brauzerdə saxlanır.
export const config = {
  // Bu məlumat gizli deyil: girişi firestore.rules və storage.rules qoruyur.
  firebase: {
    apiKey: "AIzaSyAdRg_jZdBIKdenFuW8SQcPvq-4RYZ87Ik",
    authDomain: "ziba-jeweler.firebaseapp.com",
    projectId: "ziba-jeweler",
    storageBucket: "ziba-jeweler.firebasestorage.app",
    messagingSenderId: "749423910563",
    appId: "1:749423910563:web:c49b64271b2eb138e4a916"
  },

  // Şəkil və fayllar: 'baza' kartsız işləyir (hər fayl 900 KB-a qədər, video yoxdur),
  // 'storage' Firebase Storage istifadə edir (Blaze planı lazımdır, 50 MB-a qədər).
  files: 'baza',

  // Hansı giriş üsulları görünsün. Yalnız Firebase-də aktiv etdiklərinizi true edin.
  login: { google: true, email: true, phone: false, facebook: false }
};
