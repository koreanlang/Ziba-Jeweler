# Saytı canlı açmaq

Kompüterdə proqram qurmaq lazım deyil, hər şey brauzerdə edilir.

## 1. Saytın ünvanı (GitHub Pages)
Repoda **Settings → Pages → Branch: main, / (root) → Save**. Bir neçə dəqiqəyə ünvan açılır: `https://koreanlang.github.io/Ziba-Jeweler/`

## 2. Google (Firebase)
1. console.firebase.google.com → yeni layihə.
2. **Authentication → Sign-in method**: Google, Email/Password və Phone üsullarını aktiv edin. Facebook üçün əvvəlcə developers.facebook.com saytında tətbiq lazımdır.
3. **Authentication → Settings → Authorized domains**: `koreanlang.github.io` əlavə edin.
4. **Firestore Database** yaradın (production mode). **Rules** bölməsinə `firestore.rules` faylının mətnini qoyub Publish basın.
5. **Storage** yaradın. **Rules** bölməsinə `storage.rules` faylının mətnini qoyub Publish basın. Storage və SMS üçün kart bağlanan Blaze planı lazımdır, büdcə xəbərdarlığı qurun.
6. **Project settings → Your apps → Web**: tətbiq əlavə edin, verilən `firebaseConfig` məlumatını `config.js` faylında `firebase: null` yerinə yazın.

## 3. Ustanın hesabı
Ustanın Gmail ünvanı üç yerdə eyni olmalıdır: `config.js`, `firestore.rules`, `storage.rules`. İdarəetmə yalnız ona açılır. Aktiv etmədiyiniz giriş üsulunu `config.js` faylında `false` edin.

Sonra usta saytda Google ilə daxil olur, **İdarə** bölməsində görünüşü və müqaviləni yadda saxlayır, məhsullarını əlavə edir. Nümunə məhsullar canlı saytda görünmür.

## Yoxlanış
Müştərilərə açmazdan əvvəl iki ayrı hesabla (usta və müştəri) sifariş, mesaj, fayl və müqaviləni bir dəfə tam yoxlayın.
