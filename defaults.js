// Saytın ilkin mətnləri və sınaq nümunələri. Usta bunları saytın içindən dəyişir.
export const CATEGORIES = ['Üzük', 'Nişan üzüyü', 'Nikah üzüyü', 'Sırğa', 'Boyunbağı', 'Kulon', 'Zəncir', 'Qolbaq', 'Bilərzik', 'Broş', 'Ayaq qolbağı', 'Pirsinq', 'Qol düyməsi', 'Saat', 'Təsbeh', 'Uşaq üçün', 'Komplekt', 'Digər'];
export const STATUS = {
  new: 'Yeni sifariş', offer: 'Qiymət təklif olunub', accepted: 'Razılaşdırılıb',
  making: 'Hazırlanır', ready: 'Hazırdır', done: 'Təhvil verilib', canceled: 'Ləğv edilib'
};
// Modlar: bütün səhifə seçilən rəngin tonlarında olur. bg fon, deep başlıq, surf səthlər, line xətlər, soft ikinci dərəcəli yazı
export const MODES = {
  goy: { name: 'Göy', bg: '#1a1c40', deep: '#111229', surf: '#25284f', line: '#4b4f7d', soft: '#bcbed4' },
  bordo: { name: 'Bordo', bg: '#4a0c1f', deep: '#310614', surf: '#5e192d', line: '#8d4d5e', soft: '#dfc0c9' },
  yasil: { name: 'Yaşıl', bg: '#0d3b30', deep: '#072820', surf: '#174a3d', line: '#44725f', soft: '#b5cec4' }
};
export const PAPERS = { 'Ağ': '#ffffff', 'İnci': '#f1f1ef', 'Gümüş': '#dfe1e3', 'Qara məxmər': '#1d1c1f' };
export const FONTS = { 'Cormorant': 'Cormorant Garamond', 'Ysabeau': 'Ysabeau', 'Literata': 'Literata', 'Playfair': 'Playfair', 'Commissioner': 'Commissioner' };

export const SITE = {
  name: 'ZIBA', logo: { url: 'assets/logo.webp', mark: 'assets/logo-mark.webp' }, look: 4, mode: 'goy', cats: CATEGORIES,
  intro: 'Əl işi zərgərlik. Hazır məhsullara baxın, bəyəndiyinizi sifariş edin və ya öz fikrinizi yazın.',
  about: 'Hər məhsulun materialı, çəkisi və ölçüsü kataloqda yazılır. Qiymət və təhvil tarixi işə başlamazdan əvvəl sizinlə razılaşdırılır.',
  phone: '', email: '', address: '', instagram: 'https://www.instagram.com/ziba.jeweler/', facebook: '',
  paper: '#ffffff', font: 'Cormorant Garamond', layout: 'card',
  albumTitle: 'Kataloq',
  seller: '', contractVersion: 1,
  contract: `1. Tərəflər
Bu müqavilə bir tərəfdən {satıcı} (bundan sonra "Usta"), digər tərəfdən {müştəri} (bundan sonra "Müştəri") arasında bağlanır.

2. Müqavilənin mövzusu
Usta Müştərinin saytda verdiyi sifarişə əsasən zərgərlik məmulatı hazırlayır və ya hazır məmulatı satır. Müştəri razılaşdırılmış qiyməti ödəyir və məmulatı təhvil alır.

3. Sifariş və qiymət
Hər sifariş üzrə material, ölçü, qiymət və təhvil tarixi saytda ayrıca göstərilir. Müştəri təklifi saytda təsdiqlədikdən sonra həmin şərtlər hər iki tərəf üçün keçərli olur. Şərtlər yalnız qarşılıqlı razılıqla dəyişdirilir.

4. Ustanın öhdəlikləri
Usta məmulatı razılaşdırılmış materialdan, ölçüdə və müddətdə hazırlayır. Gecikmə yaranarsa, Müştəriyə əvvəlcədən yazır.

5. Müştərinin öhdəlikləri
Müştəri ölçü və istəklərini düzgün bildirir, ödənişi razılaşdırılmış qaydada edir və hazır məmulatı vaxtında təhvil alır.

6. Ləğv və qaytarma
Müştəri təklifi təsdiqləyənə qədər sifarişi sərbəst ləğv edə bilər. Təsdiqdən sonra ləğv, qaytarma və düzəliş şərtləri tərəflər arasında yazılı razılaşdırılır. Qanunla verilən istehlakçı hüquqları saxlanılır.

7. Şəxsi məlumatlar
Müştərinin adı, əlaqə məlumatı, yazışmaları və faylları yalnız sifarişin icrası üçün istifadə olunur və üçüncü şəxsə verilmir.

8. Mübahisələr
Mübahisələr əvvəlcə danışıqlar yolu ilə, razılıq olmadıqda qanunvericiliyə uyğun həll edilir.`
};

const w = (id, order, name, cat, material, stone, weight, sizes, price, desc, portfolio = true) => ({
  id, order, name, cat, material, stone, weight, sizes, price, desc,
  images: [{ url: `assets/${id}.jpg` }], portfolio, catalog: true, published: true, sample: true
});
export const SAMPLE_WORKS = [
  w('solitaire', 1, 'Tək daşlı üzük', 'Nişan üzüyü', 'Sarı qızıl, 585 əyar', 'Şəffaf, yumru', '3,8 q', '15 – 19 mm', '1450', 'Dörd dırnaqla tutulan yumru daş. Halqa daşa doğru nazikləşir.'),
  w('kulon', 2, 'Qırmızı daşlı kulon', 'Kulon', 'Ağ qızıl, 585 əyar', 'Qranat, oval', '6,2 q', 'Zəncir 45 sm', '1980', 'Oval daşın ətrafında kiçik daşlardan çərçivə. Zəncir əl ilə hörülüb.'),
  w('mohur', 3, 'Möhür üzük', 'Üzük', 'Sarı qızıl, 585 əyar', 'Tünd göy, oval', '9,4 q', '18 – 22 mm', '2300', 'Geniş üzlü, ağır halqa. Daxilinə ad və ya tarix həkk olunur.'),
  w('daslibant', 4, 'Dairəvi daşlı üzük', 'Üzük', 'Ağ qızıl, 750 əyar', '26 kiçik daş', '3,1 q', '15 – 18 mm', '', 'Daşlar halqanı tam dövrə vurur. Ölçü sonradan dəyişdirilmir, ona görə dəqiq götürülməlidir.'),
  w('halqa', 5, 'Nikah üzükləri', 'Nikah üzüyü', 'Çəhrayı qızıl, 585 əyar', '', 'Cütü 7,6 q', '15 – 22 mm', '1720', 'Hamar, içdən də yuvarlaq cüt. Hər iki üzük ayrıca ölçülür.'),
  w('qolbaq', 6, 'Zəncir qolbaq', 'Qolbaq', 'Sarı qızıl, 585 əyar', '', '18,5 q', '17 – 21 sm', '4100', 'İri oval halqalar. Uzunluq bilək ölçüsünə görə seçilir.'),
  w('sirga', 1.5, 'Göy daşlı sırğa', 'Sırğa', 'Ağ qızıl, 585 əyar', 'Sapfir, oval', 'Cütü 7,2 q', 'Uzunluq 34 mm', '2650', 'Sallanan sırğa. Oval daşın ətrafında kiçik daşlardan çərçivə.'),
  w('bros', 3.5, 'Mirvarili broş', 'Broş', 'Sarı qızıl, 585 əyar', 'Beş mirvari', '8,9 q', '52 mm', '1890', 'Yarpaqlı budaq şəklində broş. Arxası iynə bağlamalıdır.'),
  w('halqasirga', 4.5, 'Halqa sırğa', 'Sırğa', 'Sarı qızıl, 585 əyar', '', 'Cütü 5,4 q', 'Diametr 28 mm', '1120', 'Hamar, yumru halqa. Gündəlik taxmaq üçün yüngüldür.'),
  w('bilerzik', 5.5, 'Hamar bilərzik', 'Bilərzik', 'Çəhrayı qızıl, 585 əyar', '', '16,8 q', 'Daxili diametr 60 mm', '3750', 'Enli, içdən yuvarlaq bilərzik. Daxilinə yazı həkk olunur.')
];
const T = {
  solitaire: ['Solitaire ring', 'Кольцо с одним камнем', 'A round stone held by four prongs. The band narrows towards the stone.', 'Круглый камень в четырёх крапанах. Ободок сужается к камню.'],
  sirga: ['Blue stone earrings', 'Серьги с синим камнем', 'Drop earrings. The oval stone is framed by small stones.', 'Серьги-подвески. Овальный камень в обрамлении мелких камней.'],
  kulon: ['Red stone pendant', 'Кулон с красным камнем', 'The oval stone is framed by small stones. The chain is linked by hand.', 'Овальный камень в обрамлении мелких камней. Цепочка собрана вручную.'],
  mohur: ['Signet ring', 'Перстень-печатка', 'A heavy ring with a wide face. A name or date can be engraved inside.', 'Массивное кольцо с широкой площадкой. Внутри можно выгравировать имя или дату.'],
  bros: ['Pearl brooch', 'Брошь с жемчугом', 'A brooch shaped like a leafy branch, with a pin clasp.', 'Брошь в виде ветки с листьями, с булавочной застёжкой.'],
  daslibant: ['Eternity ring', 'Кольцо с дорожкой камней', 'Stones run all the way round. It cannot be resized later, so measure carefully.', 'Камни идут по всему кругу. Размер потом не изменить, поэтому измеряйте точно.'],
  halqasirga: ['Hoop earrings', 'Серьги-кольца', 'Smooth round hoops, light enough for every day.', 'Гладкие круглые кольца, лёгкие на каждый день.'],
  halqa: ['Wedding rings', 'Обручальные кольца', 'A smooth pair, rounded on the inside. Each ring is measured separately.', 'Гладкая пара, скруглённая внутри. Каждое кольцо измеряется отдельно.'],
  bilerzik: ['Smooth bangle', 'Гладкий браслет', 'A wide bangle, rounded on the inside. Engraving is possible inside.', 'Широкий жёсткий браслет, скруглённый внутри. Внутри возможна гравировка.'],
  qolbaq: ['Chain bracelet', 'Браслет-цепь', 'Large oval links. The length is chosen to fit your wrist.', 'Крупные овальные звенья. Длина подбирается по запястью.']
};
for (const w of SAMPLE_WORKS) [w.name_en, w.name_ru, w.desc_en, w.desc_ru] = T[w.id];
