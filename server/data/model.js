/**
 * API veri modelleri
 * Ürün: sonKullanmaTarihi (ISO string | null), minimumStok (number | null) dahil
 */

export const VARSAYILAN_KATEGORILER = [
  { id: 'tavuk', ad: 'Tavuk', ikon: '🍗', renk: 'amber' },
  { id: 'et', ad: 'Et', ikon: '🥩', renk: 'red' },
  { id: 'sut', ad: 'Süt', ikon: '🥛', renk: 'sky' },
  { id: 'icecek', ad: 'İçecek', ikon: '🥤', renk: 'blue' },
  { id: 'sebze', ad: 'Sebze', ikon: '🥬', renk: 'emerald' },
  { id: 'meyve', ad: 'Meyve', ikon: '🍎', renk: 'rose' },
  { id: 'peynir', ad: 'Peynir', ikon: '🧀', renk: 'yellow' },
  { id: 'yogurt', ad: 'Yoğurt', ikon: '🥄', renk: 'white' },
  { id: 'yumurta', ad: 'Yumurta', ikon: '🥚', renk: 'stone' },
  { id: 'diger', ad: 'Diğer', ikon: '📦', renk: 'slate' },
];

/**
 * @typedef {Object} Urun
 * @property {string} id
 * @property {string} ad
 * @property {string} kategori
 * @property {number} miktar
 * @property {string} birim
 * @property {string|null} sonKullanmaTarihi - ISO date
 * @property {number|null} minimumStok
 * @property {string} not
 * @property {string} olusturulmaTarihi
 * @property {string} guncellemeTarihi
 */
