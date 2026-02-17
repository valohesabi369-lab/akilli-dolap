/**
 * Benzersiz ID oluşturur
 */
export function generateId() {
  return crypto.randomUUID?.() ?? Date.now().toString(36) + Math.random().toString(36).slice(2);
}

/**
 * Bugünün tarihini ISO string olarak döner
 */
export function todayISO() {
  return new Date().toISOString().split('T')[0];
}

/**
 * Tarihi okunabilir formata çevirir (örn: 15 Şub 2025)
 */
export function formatDate(isoDate) {
  if (!isoDate) return '-';
  const date = new Date(isoDate);
  return date.toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

/**
 * Miktarın 0'dan küçük olmamasını garanti eder
 * Stok hiçbir zaman 0'ın altına düşmemelidir
 */
export function clampMinZero(value) {
  const num = Number(value);
  if (isNaN(num)) return 0;
  return Math.max(0, Math.floor(num));
}

/**
 * Son kullanma tarihine göre kullanım puanı hesaplar
 * - SKT geçmiş: -25 puan (israf cezası)
 * - SKT bugün: +10 puan
 * - 1-2 gün önce: +15 puan
 * - 3-9 gün önce: +17 puan
 * - 10+ gün önce: +20 puan
 * - SKT yok: 0 puan
 */
export function kullanimPuaniHesapla(sonKullanmaTarihi) {
  if (!sonKullanmaTarihi) return 0;

  const bugun = new Date();
  bugun.setHours(0, 0, 0, 0);
  const skt = new Date(sonKullanmaTarihi);
  skt.setHours(0, 0, 0, 0);

  const gunFarki = Math.round((skt - bugun) / (1000 * 60 * 60 * 24));

  if (gunFarki < 0) return -25;   // SKT geçmiş
  if (gunFarki === 0) return 10;  // SKT bugün
  if (gunFarki <= 2) return 15;   // 1-2 gün önce
  if (gunFarki <= 9) return 17;   // 3-9 gün önce
  return 20;                       // 10+ gün önce
}

/**
 * Son kullanma tarihine göre bugünden itibaren kalan gün sayısını döner.
 * Geçmişse negatif, bugünse 0, gelecekteyse pozitif.
 */
export function sktKalanGun(sonKullanmaTarihi) {
  if (!sonKullanmaTarihi) return null;
  const bugun = new Date();
  bugun.setHours(0, 0, 0, 0);
  const skt = new Date(sonKullanmaTarihi);
  skt.setHours(0, 0, 0, 0);
  return Math.round((skt - bugun) / (1000 * 60 * 60 * 24));
}

/**
 * SKT'ye göre rozet/kenarlık durumu: 'expired' | 'soon' | 'ok'
 * - expired: SKT geçmiş → kırmızı
 * - soon: 3 günden az kaldı (0, 1, 2 gün) → turuncu
 * - ok: 3+ gün var → yeşil
 */
export function sktBadgeDurumu(sonKullanmaTarihi) {
  const kalan = sktKalanGun(sonKullanmaTarihi);
  if (kalan === null) return null;
  if (kalan < 0) return 'expired';
  if (kalan < 3) return 'soon';
  return 'ok';
}
