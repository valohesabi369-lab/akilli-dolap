/**
 * Türk mutfağı ve kahvaltılık tarifler.
 * malzemeler: Her biri kategori id veya ürün adında geçen anahtar kelime.
 * Eşleşme: Kullanıcının stoktaki ürünleriyle (miktar > 0) karşılaştırılır.
 */

export const MALZEME_ETIKETLERI = {
  sut: 'Süt',
  yumurta: 'Yumurta',
  un: 'Un',
  seker: 'Şeker',
  yag: 'Yağ',
  peynir: 'Peynir',
  yogurt: 'Yoğurt',
  domates: 'Domates',
  biber: 'Biber',
  sogan: 'Soğan',
  sucuk: 'Sucuk',
  pirinc: 'Pirinç',
  irmik: 'İrmik',
  salatalik: 'Salatalık',
  sarmisak: 'Sarımsak',
  dereotu: 'Dereotu',
  ekmek: 'Ekmek',
  meyve: 'Meyve',
};

function malzemeEtiketi(m) {
  return MALZEME_ETIKETLERI[m] || m;
}

export function malzemeleriGoster(malzemeler) {
  return malzemeler.map(malzemeEtiketi).join(', ');
}
export const TARIFLER = [
  // Kahvaltılık tarifler
  {
    id: 'menemen',
    ad: 'Menemen',
    ikon: '🍳',
    tip: 'kahvalti',
    malzemeler: ['yumurta', 'domates', 'biber', 'sogan'],
    tarif: 'Soğan ve biberi kavurun, domatesleri ekleyin, yumurtaları kırıp karıştırarak pişirin.',
  },
  {
    id: 'sucuklu-yumurta',
    ad: 'Sucuklu Yumurta',
    ikon: '🥘',
    tip: 'kahvalti',
    malzemeler: ['yumurta', 'sucuk'],
    tarif: 'Sucuğu tavada kavurun, üzerine yumurtaları kırın. Afiyet olsun!',
  },
  {
    id: 'peynirli-omlet',
    ad: 'Peynirli Omlet',
    ikon: '🍳',
    tip: 'kahvalti',
    malzemeler: ['peynir', 'yumurta', 'sut'],
    tarif: 'Yumurta ve sütü çırpın, tavada pişirirken peynir ekleyin.',
  },
  {
    id: 'kaygana',
    ad: 'Kaygana (Türk Pankeki)',
    ikon: '🥞',
    tip: 'kahvalti',
    malzemeler: ['un', 'yumurta', 'sut', 'seker'],
    tarif: 'Un, yumurta, süt ve şekeri karıştırın. Tavada yağda her iki tarafı da pişirin.',
  },
  {
    id: 'krep',
    ad: 'Krep',
    ikon: '🥞',
    tip: 'kahvalti',
    malzemeler: ['un', 'yumurta', 'sut'],
    tarif: 'Un, yumurta ve sütü karıştırıp ince krep hamuru yapın. Tavada pişirin.',
  },
  {
    id: 'gozleme',
    ad: 'Gözleme',
    ikon: '🥙',
    tip: 'kahvalti',
    malzemeler: ['un', 'yogurt', 'peynir'],
    tarif: 'Un ve yoğurttan hamur yoğurun. Peynirli iç harçla doldurup sacda pişirin.',
  },
  {
    id: 'pogaca',
    ad: 'Poğaça',
    ikon: '🥐',
    tip: 'kahvalti',
    malzemeler: ['un', 'yogurt', 'yumurta', 'peynir'],
    tarif: 'Un, yoğurt, yumurta ile hamur yoğurun. Peynirli harçla doldurup fırında pişirin.',
  },
  {
    id: 'muhlama',
    ad: 'Mıhlama / Kuymak',
    ikon: '🫕',
    tip: 'kahvalti',
    malzemeler: ['peynir', 'sut', 'yag'],
    tarif: 'Mısır unu, peynir, süt ve yağı karıştırarak kısık ateşte pişirin.',
  },
  {
    id: 'cizbiz',
    ad: 'Cızbız',
    ikon: '🍳',
    tip: 'kahvalti',
    malzemeler: ['yumurta', 'sucuk', 'domates', 'biber'],
    tarif: 'Sucuk, domates ve biberi kavurun, üzerine yumurtaları kırın.',
  },
  {
    id: 'haslanmis-yumurta',
    ad: 'Haşlanmış Yumurta',
    ikon: '🥚',
    tip: 'kahvalti',
    malzemeler: ['yumurta'],
    tarif: 'Yumurtaları kaynar suda 6-10 dakika haşlayın. Rafadan veya katı tercihinize göre.',
  },
  {
    id: 'peynir-tabagi',
    ad: 'Peynir Tabağı',
    ikon: '🧀',
    tip: 'kahvalti',
    malzemeler: ['peynir'],
    tarif: 'Peyniri dilimleyip zeytin, domates ve ekmekle servis edin.',
  },
  // Türk mutfağı tatlı ve hamur işleri
  {
    id: 'kek',
    ad: 'Kek',
    ikon: '🍰',
    tip: 'turk',
    malzemeler: ['un', 'yumurta', 'sut', 'seker', 'yag'],
    tarif: 'Un, yumurta, süt, şeker ve yağı karıştırın. 180°C fırında 35-40 dakika pişirin.',
  },
  {
    id: 'revani',
    ad: 'Revani',
    ikon: '🍯',
    tip: 'turk',
    malzemeler: ['un', 'yumurta', 'yogurt', 'seker'],
    tarif: 'Un, yumurta, yoğurt ve şekeri karıştırın. Fırında pişirip şerbet dökün.',
  },
  {
    id: 'bazlama',
    ad: 'Bazlama',
    ikon: '🥖',
    tip: 'turk',
    malzemeler: ['un', 'yogurt', 'sut'],
    tarif: 'Un, yoğurt ve sütten hamur yoğurun. Sacda veya tavada pişirin.',
  },
  {
    id: 'sutlac',
    ad: 'Sütlaç',
    ikon: '🍮',
    tip: 'turk',
    malzemeler: ['sut', 'pirinc', 'seker'],
    tarif: 'Pirinci sütte pişirin, şeker ekleyin. Muhallebi kıvamına gelince soğutun.',
  },
  {
    id: 'irmik-helvasi',
    ad: 'İrmik Helvası',
    ikon: '🍬',
    tip: 'turk',
    malzemeler: ['irmik', 'yag', 'seker', 'sut'],
    tarif: 'İrmiği yağda kavurun, şeker ve süt ekleyip karıştırarak pişirin.',
  },
  {
    id: 'yumurtali-ekmek',
    ad: 'Yumurtalı Ekmek',
    ikon: '🍞',
    tip: 'kahvalti',
    malzemeler: ['yumurta', 'sut', 'ekmek'],
    tarif: 'Ekmek dilimlerini yumurta ve süt karışımına batırıp tavada kızartın.',
  },
  {
    id: 'meyveli-yogurt',
    ad: 'Meyveli Yoğurt',
    ikon: '🥣',
    tip: 'kahvalti',
    malzemeler: ['yogurt', 'meyve'],
    tarif: 'Yoğurda mevcut meyveleri ekleyin. Bal veya pekmez ile tatlandırabilirsiniz.',
  },
  {
    id: 'cacik',
    ad: 'Cacık',
    ikon: '🥒',
    tip: 'turk',
    malzemeler: ['yogurt', 'salatalik', 'sarmisak'],
    tarif: 'Yoğurt, rendelenmiş salatalık ve sarımsak karıştırın. Su ekleyip soğutun.',
  },
  {
    id: 'haydari',
    ad: 'Haydari',
    ikon: '🫙',
    tip: 'turk',
    malzemeler: ['yogurt', 'sarmisak', 'dereotu'],
    tarif: 'Yoğurda sarımsak ve dereotu ekleyip karıştırın. Zeytinyağı ile servis edin.',
  },
];

/**
 * Türkçe karakterleri ASCII'ye çevirir (eşleştirme için)
 */
function normalize(str) {
  const trMap = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', Ç: 'c', Ğ: 'g', İ: 'i', Ö: 'o', Ş: 's', Ü: 'u' };
  return (str || '')
    .toLowerCase()
    .split('')
    .map((c) => trMap[c] || c)
    .join('');
}

/**
 * Ürün, malzemeyle eşleşiyor mu?
 * - Malzeme kategori id ise: urun.kategori === malzeme
 * - Malzeme anahtar kelime ise: urun.ad veya urun.kategori içinde geçiyor mu
 */
function urunMalzemeyleEslesir(urun, malzeme, kategoriler) {
  if (urun.miktar <= 0) return false;
  const malzemeNorm = normalize(malzeme);
  const adNorm = normalize(urun.ad);
  const kategoriAd = kategoriler.find((k) => k.id === urun.kategori)?.ad || '';
  const kategoriAdNorm = normalize(kategoriAd);

  // Kategori id ile eşleşme (sut, yumurta, peynir vb.)
  if (urun.kategori === malzeme) return true;
  // Ürün adında malzeme geçiyor mu
  if (adNorm.includes(malzemeNorm)) return true;
  // Kategori adında geçiyor mu (örn. "Süt" kategorisindeki "Süt 1L")
  if (kategoriAdNorm.includes(malzemeNorm)) return true;
  // Malzeme kategori adına eşit mi
  const malzemeKategori = kategoriler.find((k) => normalize(k.ad).includes(malzemeNorm) || k.id === malzeme);
  if (malzemeKategori && urun.kategori === malzemeKategori.id) return true;

  return false;
}

/**
 * Stoktaki ürünlere göre yapılabilecek tarifleri döner
 */
export function yapilabilecekTarifler(urunler, kategoriler) {
  const stoktakiUrunler = urunler.filter((u) => u.miktar > 0);

  return TARIFLER.filter((tarif) => {
    return tarif.malzemeler.every((malzeme) =>
      stoktakiUrunler.some((urun) => urunMalzemeyleEslesir(urun, malzeme, kategoriler))
    );
  });
}
