# ZIBA

Zərgər saytı: portfolio, vərəqlənən kataloq, sifariş, usta ilə yazışma, müqavilə və ustaya aid idarəetmə.

- `config.js`: Firebase məlumatı. `firebase: null` olduqca sayt sınaq rejimindədir.
- `defaults.js`: ilkin mətnlər, məhsul növləri, rəng modları.
- `app.js`, `backend.js`, `cutout.js`, `style.css`: saytın özü.
- `firestore.rules`, `storage.rules`: kimin nəyi görə və dəyişə bildiyi.

Canlı açmaq qaydası: [QURASDIRMA.md](QURASDIRMA.md)

## 3D görünüş

Şəkildən 3D görünüş ustanın brauzerində qurulur (`solid.js`, `ai/`), şəkil kənar xidmətə göndərilmir. İstifadə olunan açıq modellər və kitabxanalar: Depth Anything V2 Small (Apache-2.0), U²-Net/silueta (Apache-2.0), ONNX Runtime Web (MIT), three.js (MIT), meshoptimizer (MIT).
