# Saytı canlı açmaq

Kompüterdə proqram qurmaq lazım deyil, hər şey brauzerdə edilir.

## 1. Saytın ünvanı (GitHub Pages)
Repoda **Settings → Pages → Branch: main, / (root) → Save**. Bir neçə dəqiqəyə ünvan açılır: `https://koreanlang.github.io/Ziba-Jeweler/`

## 2. Google (Firebase)
1. console.firebase.google.com → yeni layihə.
2. **Authentication → Sign-in method**: Google, Email/Password və Phone üsullarını aktiv edin. Facebook üçün əvvəlcə developers.facebook.com saytında tətbiq lazımdır.
3. **Authentication → Settings → Authorized domains**: `koreanlang.github.io` əlavə edin.
4. **Firestore Database** yaradın (production mode). **Rules** bölməsinə `firestore.rules` faylının mətnini qoyub Publish basın.
5. Şəkillər bazanın özündə saxlanır, kart lazım deyil. Video və böyük fayllar üçün sonra: Blaze planı, **Storage** yaratmaq, `storage.rules` mətnini Rules bölməsinə qoymaq, `config.js` faylında `files: 'storage'` yazmaq.

## 3. Ustanın hesabı
Firestore-da `admins` kolleksiyasında sənəd adı ustanın Gmail ünvanı (kiçik hərflərlə) olan sənəd yaradın. İdarəetmə yalnız bu ünvana açılır, Google ilə daxil olur.

## Yoxlanış
Müştərilərə açmazdan əvvəl iki ayrı hesabla (usta və müştəri) sifariş, mesaj, fayl və müqaviləni bir dəfə tam yoxlayın.

## Kompüterdə (VS Code)
1. git-scm.com saytından Git, code.visualstudio.com saytından VS Code qurun.
2. VS Code: **F1 → Git: Clone** → `https://github.com/koreanlang/Ziba-Jeweler` → qovluq seçin → **Open**.
3. "Live Server" əlavəsini qurun, `index.html` üzərində sağ düymə → **Open with Live Server**. Ünvanda `127.0.0.1` yerinə `localhost` yazın ki, giriş işləsin.
4. Təzə dəyişiklikləri götürmək: **Source Control → … → Pull**. Göndərmək: **Commit**, sonra **Sync Changes**.
