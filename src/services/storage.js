import { LocalNotifications } from '@capacitor/local-notifications';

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

// --- Bildirim Motoru ---
async function bildirimKur(urunAd, sktTarihi) {
  try {
    const skt = new Date(sktTarihi);
    const simdi = new Date();

    const besGunOnce = new Date(skt);
    besGunOnce.setDate(skt.getDate() - 5);
    besGunOnce.setHours(10, 0, 0);

    const birGunOnce = new Date(skt);
    birGunOnce.setDate(skt.getDate() - 1);
    birGunOnce.setHours(10, 0, 0);

    let list = [];

    if (besGunOnce > simdi) {
      list.push({
        title: "Son Kullanma Yaklaşıyor! ⏳",
        body: `${urunAd} ürününün tarihine 5 gün kaldı.`,
        id: Math.floor(Math.random() * 100000),
        schedule: { at: besGunOnce }
      });
    }

    if (birGunOnce > simdi) {
      list.push({
        title: "Acele Et! 🚨",
        body: `${urunAd} ürününün tarihine sadece 1 gün kaldı!`,
        id: Math.floor(Math.random() * 100000),
        schedule: { at: birGunOnce }
      });
    }

    if (list.length > 0) {
      await LocalNotifications.schedule({ notifications: list });
    }
  } catch (e) {
    console.error("Bildirim kurulamadı:", e);
  }
}

// --- Ürünleri SKT Sıralı Getirme ---
export function getUrunler() {
  try {
    const data = localStorage.getItem(STORAGE_KEY_URUNLER);
    let urunler = data ? JSON.parse(data) : [];

    // SKT'ye göre sıralama: En yakın tarih en üstte (A'dan Z'ye tarih sıralaması)
    return urunler.sort((a, b) => {
      const tarihA = new Date(a.sonKullanmaTarihi || a.skt); // Dosyandaki alan adını kontrol et
      const tarihB = new Date(b.sonKullanmaTarihi || b.skt);
      return tarihA - tarihB;
    });
  } catch {
    return [];
  }
}

export function setUrunler(urunler) {
  localStorage.setItem(STORAGE_KEY_URUNLER, JSON.stringify(urunler));
}

// Ürün Ekleme (Sıralama Otomatik & Bildirimli)
export function addUrun(yeniUrun) {
  const urunler = getUrunler();
  const urun = { ...yeniUrun, id: Date.now().toString() };
  urunler.push(urun);
  setUrunler(urunler);
  
  // Bildirimi kur
  bildirimKur(urun.ad, urun.sonKullanmaTarihi);
  
  return urun;
}

// Ürün Güncelleme
export function updateUrun(id, guncelVeri) {
  const urunler = getUrunler();
  const index = urunler.findIndex(u => u.id === id);
  if (index === -1) return null;

  urunler[index] = { ...urunler[index], ...guncelVeri };
  setUrunler(urunler);

  if (guncelVeri.sonKullanmaTarihi) {
    bildirimKur(urunler[index].ad, urunler[index].sonKullanmaTarihi);
  }

  return urunler[index];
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
// --- Premium Yönetimi ---
const STORAGE_KEY_PREMIUM = 'akilli-dolap-v1';

export function getPremiumDurum() {
  try {
    const data = localStorage.getItem(STORAGE_KEY_PREMIUM);
    return data === 'true'; // Eğer 'true' yazıyorsa true döner, yoksa false
  } catch {
    return false;
  }
}

export function setPremiumDurum(durum) {
  localStorage.setItem(STORAGE_KEY_PREMIUM, String(durum));
  return durum;
}