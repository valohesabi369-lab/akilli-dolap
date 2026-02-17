const STORAGE_KEY_URUNLER = 'akilli-dolap-urunler';
const STORAGE_KEY_KATEGORILER = 'akilli-dolap-kategoriler-v2';
const STORAGE_KEY_PUAN = 'akilli-dolap-puan';

const VARSAYILAN_KATEGORILER = [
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

export function getUrunler() {
  try {
    const data = localStorage.getItem(STORAGE_KEY_URUNLER);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function setUrunler(urunler) {
  localStorage.setItem(STORAGE_KEY_URUNLER, JSON.stringify(urunler));
}

export function getKategoriler() {
  try {
    const data = localStorage.getItem(STORAGE_KEY_KATEGORILER);
    if (data) return JSON.parse(data);
    setKategoriler(VARSAYILAN_KATEGORILER);
    return VARSAYILAN_KATEGORILER;
  } catch {
    setKategoriler(VARSAYILAN_KATEGORILER);
    return VARSAYILAN_KATEGORILER;
  }
}

export function setKategoriler(kategoriler) {
  localStorage.setItem(STORAGE_KEY_KATEGORILER, JSON.stringify(kategoriler));
}

export function getPuan() {
  try {
    const data = localStorage.getItem(STORAGE_KEY_PUAN);
    return data != null ? parseInt(data, 10) : 0;
  } catch {
    return 0;
  }
}

export function setPuan(puan) {
  const deger = Math.floor(Number(puan));
  if (!Number.isFinite(deger)) return getPuan();
  localStorage.setItem(STORAGE_KEY_PUAN, String(deger));
  return deger;
}
