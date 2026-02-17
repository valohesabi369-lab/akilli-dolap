/**
 * Son kullanma tarihine göre kullanım puanı
 */
export function kullanimPuaniHesapla(sonKullanmaTarihi) {
  if (!sonKullanmaTarihi) return 0;
  const bugun = new Date();
  bugun.setHours(0, 0, 0, 0);
  const skt = new Date(sonKullanmaTarihi);
  skt.setHours(0, 0, 0, 0);
  const gunFarki = Math.round((skt - bugun) / (1000 * 60 * 60 * 24));
  if (gunFarki < 0) return -25;
  if (gunFarki === 0) return 10;
  if (gunFarki <= 2) return 15;
  if (gunFarki <= 9) return 17;
  return 20;
}

function todayISO() {
  return new Date().toISOString().split('T')[0];
}

export { todayISO };
