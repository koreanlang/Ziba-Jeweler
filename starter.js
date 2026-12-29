// ZIBA-nın Instagram-da paylaşılan işləri. Usta İdarə bölməsində bir düymə ilə əlavə edir, sonra özü dəyişir.
// Material yalnız şəkildə görünən möhürə (Ag 925) əsasən yazılıb; qalanını usta doldurmalıdır.
// 3D görünüşün qalınlığı və arxa tərəfi
const SOLID = { uzuk: { k: 55, back: 'plain' }, duyme: { k: 45, back: 'plain' }, sehenk: { k: 80, back: 'same' }, lelek: { k: 25, back: 'plain' } };
const w = (id, order, cat, n, m, d) => ({ id, order, cat, name: n[0], name_en: n[1], name_ru: n[2], material: m, stone: '', weight: '', sizes: '', price: '', desc: d[0], desc_en: d[1], desc_ru: d[2],
  images: [{ url: `assets/p-${id}.jpg`, depth: `assets/p-${id}-d.jpg`, solid: { url: `assets/p-${id}-3d.webp`, ...SOLID[id] } }], portfolio: true, catalog: true, published: true });
export const STARTER = [
  w('uzuk', -4, 'Üzük', ['Tears of Resilience üzüyü', 'Tears of Resilience ring', 'Кольцо Tears of Resilience'], '', ['Damla formalı mavi daş və əl ilə işlənmiş iri relyef.', 'A pear-shaped blue stone set in a bold, hand-worked relief.', 'Голубой камень каплевидной формы и крупный рельеф ручной работы.']),
  w('duyme', -3, 'Qol düyməsi', ['Naxışlı qol düymələri və qalstuk sancağı', 'Patterned cufflinks and tie clip', 'Запонки и зажим для галстука с орнаментом'], 'Gümüş, 925 əyar', ['Yaşıl fonda gümüş naxış. Sancağın üzərinə ad həkk olunur.', 'A silver pattern on a green ground. A name can be engraved on the clip.', 'Серебряный орнамент на зелёном фоне. На зажиме можно выгравировать имя.']),
  w('sehenk', -2, 'Kulon', ['Səhəng formalı kulon', 'Pitcher-shaped pendant', 'Кулон в форме кувшина'], '', ['Qulplu səhəng, üzəri naxışlı, ağzında tünd göy daş.', 'A handled pitcher with a patterned body and a dark blue stone at its mouth.', 'Кувшин с ручкой, узорчатый корпус и тёмно-синий камень у горлышка.']),
  w('lelek', -1, 'Kulon', ['Lələk və saat kulonları', 'Feather and watch pendants', 'Кулоны «Перо» и «Часы»'], '', ['Kəsmə naxışlı lələk və zəncirdə asılan kiçik saat.', 'A pierced feather and a small watch on a chain.', 'Ажурное перо и маленькие часы на цепочке.'])
];
