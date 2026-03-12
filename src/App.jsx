import React, { useState, useEffect } from 'react';
import { useStore } from './useStore';
import {
  Plus, Minus, Package, X, Trash2, Refrigerator,
  QrCode, CheckCircle2, AlertCircle, Calendar, ShoppingCart, ChefHat,
  Timer, Flame, Check, AlertTriangle, ShoppingBag, Crown, Settings, ShieldQuestion, ShieldCheck
} from 'lucide-react';
import { BarcodeScanner } from '@capacitor-mlkit/barcode-scanning';
import { Purchases } from '@revenuecat/purchases-capacitor';

// --- TARİF VERİ SETİ ---
const TARIFLER = [
  { id: 1, ad: 'Menemen', ikon: '🍳', malzemeler: ['Yumurta', 'Domates', 'Biber', 'Soğan'], adimlar: '1. Soğanları ve biberleri ince ince kıyıp zeytinyağında yumuşayana kadar soteleyin.\n2. Kabuklarını soyup küp doğradığınız domatesleri ekleyin ve suyunu hafif çekene kadar pişirin.\n3. Yumurtaları bir kasede çırpıp tavaya ekleyin.\n4. Kısık ateşte, yumurtalar tam kurumadan nemli kalacak şekilde karıştırarak pişirin. Sıcak servis yapın.' },
  { id: 2, ad: 'Mercimek Çorbası', ikon: '🥣', malzemeler: ['Mercimek', 'Soğan', 'Havuç', 'Patates'], adimlar: '1. Soğan, havuç ve patatesi iri küpler halinde doğrayıp tencerede kavurun.\n2. Yıkadığınız mercimekleri ekleyip 1-2 tur daha çevirdikten sonra sıcak suyunu ilave edin.\n3. Sebzeler tamamen yumuşayınca pürüzsüz bir kıvam için blenderdan geçirin.\n4. Üzerine tereyağında kızdırılmış pul biber ve nane dökerek servis edin.' },
  { id: 3, ad: 'Tavuk Sote', ikon: '🥘', malzemeler: ['Tavuk', 'Biber', 'Domates', 'Mantar'], adimlar: '1. Tavukları kuşbaşı doğrayıp yüksek ateşte suyunu salıp çekene kadar mühürleyin.\n2. Doğranmış mantarları ekleyip sularını çekene kadar yüksek ateşte devam edin.\n3. Biberleri ve ardından domatesleri ekleyip baharatlarla tatlandırın.\n4. Kısık ateşte sebzeler yumuşayıp sos koyulaşana kadar yaklaşık 10 dakika pişirin.' },
  { id: 5, ad: 'Makarna Arrabbiata', ikon: '🍝', malzemeler: ['Makarna', 'Domates', 'Sarımsak', 'Acı Biber'], adimlar: '1. Makarnayı bol tuzlu suda "al dente" (hafif diri) kalacak şekilde haşlayın.\n2. Ayrı bir tavada bol sarımsak ve ince kıyılmış acı biberi zeytinyağında kokusu çıkana kadar çevirin.\n3. Rendelenmiş domatesleri ekleyip sos kıvam alana kadar pişirin.\n4. Haşlama suyundan yarım kepçe sosa ekleyip makarnayla harmanlayın.' },
  { id: 7, ad: 'Mücver', ikon: '🥞', malzemeler: ['Kabak', 'Yumurta', 'Un', 'Dereotu'], adimlar: '1. Kabakları rendeleyin ve suyunu avucunuzla iyice sıkın.\n2. İnce kıyılmış dereotu, yumurta ve unu ekleyip koyu bir kıvam alana kadar karıştırın.\n3. Kızgın yağa birer kaşık dökerek arkalı önlü altın sarısı olana kadar kızartın.\n4. Kağıt havlu üzerinde yağını süzdürdükten sonra yoğurtla servis edin.' },
  { id: 15, ad: 'Şakşuka', ikon: '🍆', malzemeler: ['Patlıcan', 'Patates', 'Biber', 'Domates Sosu'], adimlar: '1. Patlıcanları alacalı soyup küp küp doğrayın ve tuzlu suda bekletin.\n2. Patates, biber ve kurulanmış patlıcanları sırasıyla kızgın yağda kızartın.\n3. Sarımsaklı ve bol domatesli bir sos hazırlayıp kızarttığınız sebzelerin üzerine gezdirin.\n4. Sosun sebzelerle özleşmesi için oda sıcaklığında dinlendirip servis yapın.' }
];

const BuzdolabiGorseli = ({ doluluk = 0 }) => {
  const dolulukRengi = doluluk > 85 ? '#EF4444' : doluluk > 50 ? '#F59E0B' : '#4A6C53';
  return (
    <div className="relative w-10 h-14 border-2 border-gray-200 rounded-lg overflow-hidden bg-white flex flex-col-reverse shadow-sm">
      <div className="absolute top-[35%] w-full h-[1px] bg-gray-200 z-10" />
      <div className="w-full transition-all duration-1000 ease-in-out" style={{ height: `${Math.min(doluluk, 100)}%`, backgroundColor: dolulukRengi, opacity: 0.7 }} />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-[7px] font-black text-gray-800 z-20">%{doluluk.toFixed(1)}</span>
      </div>
    </div>
  );
};

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');
  * { box-sizing: border-box; font-family: 'Nunito', sans-serif; }
  body.barcode-scanner-active { background: transparent !important; }
  .animate-slide-up { animation: slideUp 0.3s ease-out forwards; }
  @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
  .animate-blink { animation: blinker 1s linear infinite; }
  @keyframes blinker { 50% { opacity: 0; } }
  .toast-baloncuk {
    position: fixed; top: 30px; left: 50%; transform: translateX(-50%);
    color: white; padding: 14px 24px; border-radius: 25px; font-weight: 800; z-index: 9999;
    display: flex; align-items: center; gap: 12px;
  }
`;

const AyarlarBolum = ({ baslik, acik, onToggle, children }) => {
  return (
    <div className="bg-white rounded-[28px] shadow-sm border border-slate-100 overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="w-full px-5 py-4 flex items-center justify-between"
      >
        <span className="text-sm font-black text-slate-800">{baslik}</span>
        <span className="text-slate-400 font-black">{acik ? '−' : '+'}</span>
      </button>
      {acik && <div className="px-5 pb-5 text-[11px] font-bold text-slate-600 leading-relaxed">{children}</div>}
    </div>
  );
};

function App() {
  const store = useStore();
  const [sekme, setSekme] = useState('dolap');
  const [modalAcik, setModalAcik] = useState(false);
  const [seciliTarif, setSeciliTarif] = useState(null);
  const [baloncuk, setBaloncuk] = useState({ mesaj: null, tip: 'basari' });
  const [marketInput, setMarketInput] = useState('');
  const [sssAcik, setSssAcik] = useState(false);
  const [gizlilikAcik, setGizlilikAcik] = useState(false);

  const bugun = new Date().toISOString().split('T')[0];
  const [yeniUrun, setYeniUrun] = useState({ ad: '', miktar: 1, birim: 'Adet', skt: bugun, ikon: '📦' });

  const urunListesi = store.urunler || [];
  const marketListesi = store.marketListesi || [];
  const dolulukOrani = (urunListesi.length / 20) * 100;

  useEffect(() => {
    const baslatRevenueCat = async () => {
      try {
        if (typeof Purchases !== 'undefined') {
          await Purchases.configure({ apiKey: 'goog_byIyucQRdyIvxuEWogGZcfrTUwn' });
          const customerInfo = await Purchases.getCustomerInfo();
          if (customerInfo?.entitlements?.active?.['akilliDolap Pro']) {
            store.setPremium(true);
          }
        }
      } catch {
        console.log('RevenueCat henüz hazır değil.');
      }
    };
    baslatRevenueCat();
  }, []);

  const malzemeVarMi = (malzemeAdi) => {
    return urunListesi.some(
      (u) =>
        u.ad.toLowerCase().includes(malzemeAdi.toLowerCase()) && u.miktar > 0
    );
  };

  const ikonBelirle = (isim) => {
    const kelime = isim.toLowerCase();
    if (kelime.match(/(domates|salatalık|biber|patlıcan|ıspanak|marul|lahana|pırasa|havuç|patates|soğan|sarımsak|brokoli|maydanoz|dereotu|sebze)/)) return '🥦';
    if (kelime.match(/(elma|armut|muz|çilek|portakal|mandalina|kivi|üzüm|karpuz|kavun|erik|şeftali|kiraz|vişne|meyve)/)) return '🍎';
    if (kelime.includes('süt')) return '🥛';
    if (kelime.match(/(peynir|kaşar|lor|tulum)/)) return '🧀';
    if (kelime.match(/(yoğurt|ayran|krema|kaymak)/)) return '🍦';
    if (kelime.includes('yumurta')) return '🥚';
    if (kelime.match(/(et|kıyma|kuşbaşı|antrikot|bonfile|pirzola|sucuk|salam|sosis|pastırma|şarküteri)/)) return '🥩';
    if (kelime.match(/(tavuk|baget|kanat|göğüs|hindi)/)) return '🍗';
    if (kelime.match(/(balık|somon|levrek|çipura|ton)/)) return '🐟';
    if (kelime.match(/(su|maden suyu|soda)/)) return '💧';
    if (kelime.match(/(meyve suyu|limonata|kola|fanta|gazoz|çay|kahve|içecek)/)) return '🍹';
    if (kelime.match(/(ekmek|simit|poğaça|börek|un)/)) return '🍞';
    if (kelime.match(/(zeytin|reçel|bal|pekmez|tahin|ezme)/)) return '🍯';
    if (kelime.match(/(çikolata|gofret|cips|kurabiye|kek|pasta|tatlı)/)) return '🍫';
    return '📦';
  };

  const mesajGoster = (mesaj, tip = 'basari') => {
    setBaloncuk({ mesaj, tip });
    setTimeout(() => setBaloncuk({ mesaj: null, tip: 'basari' }), 3000);
  };

  const handleBarkodTara = async () => {
    if (!store.isPremium && !store.canScanBarcode()) {
      mesajGoster('Haftalık 5 barkod limitin doldu! Premium\'a geç agam.', 'hata');
      return;
    }

    try {
      const goster = await BarcodeScanner.isSupported();
      if (!goster.supported) return mesajGoster('Barkod okuyucu desteklenmiyor', 'hata');

      await BarcodeScanner.checkPermissions();
      document.body.classList.add('barcode-scanner-active');

      const { barcodes } = await BarcodeScanner.scan();
      document.body.classList.remove('barcode-scanner-active');

      if (barcodes.length > 0) {
        store.artirBarkodSayaci();
        const barkodNo = barcodes[0].displayValue;
        mesajGoster('Ürün aranıyor...');

        try {
          const response = await fetch(
            `https://world.openfoodfacts.org/api/v0/product/${barkodNo}.json`
          );
          const data = await response.json();

          if (data.status === 1 && data.product) {
            const urunAdi =
              data.product.product_name_tr ||
              data.product.product_name ||
              'Bilinmeyen Ürün';
            setYeniUrun((prev) => ({
              ...prev,
              ad: urunAdi,
              ikon: ikonBelirle(urunAdi)
            }));
            mesajGoster(`Bulundu: ${urunAdi}`);
          } else {
            setYeniUrun((prev) => ({
              ...prev,
              ad: `Barkod: ${barkodNo}`
            }));
            mesajGoster('Ürün veritabanında yok', 'hata');
          }
        } catch {
          mesajGoster('İnternet bağlantısını kontrol et', 'hata');
        }
      }
    } catch (e) {
      document.body.classList.remove('barcode-scanner-active');
      console.error('Tarama hatası:', e);
    }
  };

  const handleGercekSatinalma = async () => {
    if (typeof Purchases === 'undefined') {
      mesajGoster('Ödeme sistemi yükleniyor, lütfen bekleyin...', 'hata');
      return;
    }

    try {
      mesajGoster('Ödeme ekranı açılıyor...');
      const offerings = await Purchases.getOfferings();

      if (offerings?.current?.availablePackages?.length > 0) {
        const purchaseResult = await Purchases.purchasePackage(
          offerings.current.availablePackages[0]
        );

        const isPremiumActive =
          purchaseResult?.customerInfo?.entitlements?.active?.['akilliDolap Pro'];

        if (isPremiumActive) {
          store.setPremium(true);
          mesajGoster('Tebrikler! Artık Premium üyesisiniz. 👑', 'basari');
          setSekme('dolap');
        } else {
          mesajGoster('Ödeme tamamlanamadı veya yetki bulunamadı.', 'hata');
        }
      } else {
        mesajGoster('Satın alınacak paket bulunamadı. Dashboard\'u kontrol et!', 'hata');
      }
    } catch (e) {
      if (e && !e.userCancelled) {
        const errorMsg = e.message || 'Bilinmeyen bir hata oluştu';
        mesajGoster('İşlem başarısız: ' + errorMsg, 'hata');
        console.error('Satın Alma Hatası:', e);
      }
    }
  };

  const urunKaydet = () => {
    if (!yeniUrun.ad.trim()) return mesajGoster('Ürün adı gir!', 'hata');
    store.urunEkle({
      ...yeniUrun,
      id: Date.now().toString(),
      miktar: Number(yeniUrun.miktar)
    });
    setModalAcik(false);
    setYeniUrun({ ad: '', miktar: 1, birim: 'Adet', skt: bugun, ikon: '📦' });
    mesajGoster(`✅ ${yeniUrun.ad} dolaba eklendi!`);
  };

  const marketeEkle = (ad) => {
    const temizAd = ad?.trim();
    if (!temizAd) return;
    const eklemeFonksiyonu = store.marketItemEkle;
    if (eklemeFonksiyonu) {
      eklemeFonksiyonu({
        id: Date.now().toString(),
        ad: temizAd,
        tamamlandi: false
      });
      setMarketInput('');
      mesajGoster(`🛒 ${temizAd} listeye eklendi`);
    }
  };

  const tarifEksikleriniMarketeAt = () => {
    const eksikler = seciliTarif.malzemeler.filter((m) => !malzemeVarMi(m));
    const eklemeFonksiyonu = store.marketItemEkle;
    if (eksikler.length === 0) {
      mesajGoster('Tüm malzemeler dolapta var, şefim!', 'basari');
    } else if (eklemeFonksiyonu) {
      eksikler.forEach((m) => {
        eklemeFonksiyonu({
          id: Math.random().toString(),
          ad: m,
          tamamlandi: false
        });
      });
      mesajGoster(`${eksikler.length} eksik market listesine eklendi!`, 'basari');
    }
    setSeciliTarif(null);
  };

  const siraliTarifler = [...TARIFLER]
    .map((tarif) => {
      const varolanlar = tarif.malzemeler.filter((m) => malzemeVarMi(m)).length;
      const oran = (varolanlar / tarif.malzemeler.length) * 100;
      return { ...tarif, oran, varolanlar };
    })
    .sort((a, b) => b.oran - a.oran);

  return (
    <>
      <style>{globalStyles}</style>

      {baloncuk.mesaj && (
        <div
          className={`toast-baloncuk ${
            baloncuk.tip === 'hata' ? 'bg-orange-600' : 'bg-green-800'
          }`}
        >
          <span>{baloncuk.mesaj}</span>
        </div>
      )}

      <div id="root-container" className="min-h-screen bg-[#FDFBF0] pb-40">
        {/* HEADER */}
        <header className="bg-white p-6 rounded-b-[40px] shadow-sm flex justify-between items-center sticky top-0 z-40">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Refrigerator size={32} className="text-[#4A6C53]" />
              {store.isPremium && (
                <div className="absolute -top-1 -right-1 bg-yellow-400 text-white rounded-full p-0.5 border-2 border-white shadow-sm">
                  <CheckCircle2 size={10} fill="currentColor" />
                </div>
              )}
            </div>
            <div className="flex flex-col">
              <h1 className="text-2xl font-black text-[#4A6C53] flex items-center gap-2">
                Akıllı Dolap
                {store.isPremium && (
                  <span className="text-[9px] bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full border border-yellow-200 uppercase tracking-tighter font-black shadow-sm flex items-center gap-1">
                    <Crown size={8} /> GOLD
                  </span>
                )}
              </h1>
            </div>
          </div>
          <BuzdolabiGorseli doluluk={dolulukOrani} />
        </header>

        {/* ANA İÇERİK */}
        <main className="p-6">
          {/* Premium Banner */}
          {!store.isPremium && (
            <div className="mb-6 p-4 bg-gradient-to-r from-orange-400 to-red-500 rounded-3xl shadow-lg flex items-center justify-between text-white animate-pulse">
              <div className="flex items-center gap-3">
                <AlertCircle size={24} />
                <div>
                  <h4 className="font-black text-xs uppercase">Premium&apos;a Geç!</h4>
                  <p className="text-[10px] font-bold opacity-90">
                    Reklamları kaldır, sınırsız barkod kullan.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSekme('ayarlar')}
                className="bg-white text-orange-600 px-4 py-2 rounded-xl text-[10px] font-black shadow-sm active:scale-95"
              >
                YÜKSELT
              </button>
            </div>
          )}

          {/* DOLAP SEKME */}
          {sekme === 'dolap' && (
            <div className="space-y-4">
              {urunListesi.length === 0 ? (
                <div className="text-center py-20 opacity-20 italic font-bold">
                  Dolap tam takır... Ürün ekle agam!
                </div>
              ) : (
                urunListesi.map((u) => {
                  const gunFarki = Math.ceil(
                    (new Date(u.skt) - new Date(bugun)) / (1000 * 60 * 60 * 24)
                  );
                  return (
                    <div
                      key={u.id}
                      className="bg-white p-4 rounded-[25px] shadow-sm flex items-center justify-between border-l-8 border-[#4A6C53]"
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-2xl">{u.ikon}</span>
                        <div className="flex flex-col">
                          <h3 className="font-bold text-gray-800 uppercase text-xs">
                            {u.ad}
                          </h3>
                          <p className="text-[9px] text-red-500 font-bold flex items-center gap-1">
                            <Calendar size={10} /> {u.skt}
                          </p>
                          {gunFarki <= 1 && (
                            <span className="text-[8px] font-black text-red-600 animate-blink mt-1">
                              ⚠️ ACELE ET!
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 bg-gray-100 p-1.5 rounded-2xl">
                        <button
                          onClick={() => store.stokAzalt(u.id)}
                          className="w-8 h-8 flex items-center justify-center bg-white rounded-xl shadow-sm text-[#4A6C53]"
                        >
                          <Minus size={14} />
                        </button>
                        <div className="flex flex-col items-center min-w-[35px]">
                          <span className="font-black text-xs leading-none">{u.miktar}</span>
                          <span className="text-[7px] font-bold opacity-40 uppercase">
                            {u.birim}
                          </span>
                        </div>
                        <button
                          onClick={() => store.stokArttir(u.id)}
                          className="w-8 h-8 flex items-center justify-center bg-[#4A6C53] rounded-xl shadow-sm text-white"
                        >
                          <Plus size={14} />
                        </button>
                        <button
                          onClick={() => store.urunSil(u.id)}
                          className="ml-1 text-red-300"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* TARİFLER SEKME */}
          {sekme === 'tarifler' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center px-2 mb-2">
                <h2 className="font-black text-gray-700 flex items-center gap-2">
                  <ChefHat size={18} /> Sana Özel Menü
                </h2>
                <span className="text-[10px] font-bold bg-white px-3 py-1 rounded-full shadow-sm text-[#4A6C53]">
                  Sıralama: Malzeme Uyumu
                </span>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {siraliTarifler.map((tarif) => (
                  <div
                    key={tarif.id}
                    onClick={() => setSeciliTarif(tarif)}
                    className={`bg-white p-5 rounded-[35px] shadow-sm border-2 transition-all active:scale-95 ${
                      tarif.oran === 100 ? 'border-green-200' : 'border-transparent'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-4">
                        <span className="text-3xl bg-gray-50 p-2.5 rounded-2xl">
                          {tarif.ikon}
                        </span>
                        <div>
                          <h3 className="font-black text-gray-800">{tarif.ad}</h3>
                          <div className="flex gap-2 mt-1">
                            <span className="text-[9px] font-bold text-gray-400 flex items-center gap-1">
                              <Timer size={12} /> 20dk
                            </span>
                            <span className="text-[9px] font-bold text-gray-400 flex items-center gap-1">
                              <Flame size={12} /> Orta
                            </span>
                          </div>
                        </div>
                      </div>
                      <div
                        className={`text-[10px] font-black px-3 py-1 rounded-full ${
                          tarif.oran === 100
                            ? 'bg-green-100 text-green-600'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        %{tarif.oran.toFixed(0)} Uyum
                      </div>
                    </div>
                    <div className="w-full h-1.5 bg-gray-100 rounded-full mb-4 overflow-hidden">
                      <div
                        className={`h-full transition-all duration-700 ${
                          tarif.oran === 100 ? 'bg-green-500' : 'bg-[#4A6C53]'
                        }`}
                        style={{ width: `${tarif.oran}%` }}
                      />
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {tarif.malzemeler.map((m, idx) => (
                        <span
                          key={idx}
                          className={`text-[9px] font-bold flex items-center gap-1 px-2.5 py-1 rounded-xl ${
                            malzemeVarMi(m)
                              ? 'bg-green-50 text-green-700'
                              : 'bg-red-50 text-red-300'
                          }`}
                        >
                          {malzemeVarMi(m) ? <Check size={10} /> : <X size={10} />} {m}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MARKET SEKME */}
          {sekme === 'market' && (
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-[35px] shadow-sm space-y-4">
                <h2 className="font-black text-gray-700 flex items-center gap-2">
                  <ShoppingBag size={18} /> Hızlı Ekle
                </h2>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={marketInput}
                    onChange={(e) => setMarketInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        marketeEkle(marketInput);
                      }
                    }}
                    placeholder="Alınacak bir şey yaz..."
                    className="flex-1 p-4 bg-gray-50 rounded-2xl outline-none font-bold text-sm border-2 border-transparent focus:border-[#4A6C53]"
                  />
                  <button
                    onClick={() => marketeEkle(marketInput)}
                    className="bg-[#4A6C53] text-white p-4 rounded-2xl shadow-lg active:scale-90 transition-transform"
                  >
                    <Plus size={24} />
                  </button>
                </div>
              </div>
              <div className="space-y-3">
                <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-widest ml-4">
                  Alınacaklar Listesi
                </h3>
                {marketListesi.length === 0 ? (
                  <div className="text-center py-10 opacity-30 italic font-bold">
                    Liste boş, keyfin yerinde! 🌴
                  </div>
                ) : (
                  marketListesi.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white p-4 rounded-[25px] shadow-sm flex items-center justify-between animate-slide-up"
                    >
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() =>
                            store.marketItemTamamla &&
                            store.marketItemTamamla(item.id)
                          }
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                            item.tamamlandi
                              ? 'bg-green-500 border-green-500'
                              : 'border-gray-200'
                          }`}
                        >
                          {item.tamamlandi && <Check size={14} className="text-white" />}
                        </button>
                        <span
                          className={`font-bold text-sm ${
                            item.tamamlandi
                              ? 'line-through text-gray-300'
                              : 'text-gray-700'
                          }`}
                        >
                          {item.ad}
                        </span>
                      </div>
                      <button
                        onClick={() =>
                          store.marketItemSil && store.marketItemSil(item.id)
                        }
                        className="text-red-200 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* AYARLAR SEKME */}
          {sekme === 'ayarlar' && (
            <div className="space-y-5 animate-slide-up">
              <div className="bg-white p-6 rounded-[35px] shadow-sm border border-slate-100">
                <h2 className="text-lg font-black text-slate-800 flex items-center gap-2">
                  <Settings size={18} className="text-[#4A6C53]" /> Ayarlar
                </h2>
                <p className="text-[11px] font-bold text-slate-500 mt-1">
                  Premium, SSS ve gizlilik bilgileri.
                </p>
              </div>

              {/* PREMIUM */}
              <div className="bg-gradient-to-br from-[#4A6C53] to-[#2f4b38] p-6 rounded-[35px] text-white shadow-xl relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-black flex items-center gap-2">
                      <Crown size={18} /> Premium
                    </h3>
                    <p className="text-[11px] font-bold opacity-80 mt-1">
                      {store.isPremium ? 'Premium aktif. Teşekkürler!' : 'Limitleri kaldır, reklamsız kullan.'}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-black opacity-80">Aylık</div>
                    <div className="text-2xl font-black leading-none">49.99 TL</div>
                  </div>
                </div>

                <div className="mt-4 grid gap-2">
                  {[
                    'Sınırsız barkod okuma',
                    'Reklamsız deneyim',
                    'Gelişmiş özellikler (yakında)'
                  ].map((t) => (
                    <div key={t} className="flex items-start gap-2 text-[11px] font-bold">
                      <CheckCircle2 size={16} className="mt-0.5" />
                      <span>{t}</span>
                    </div>
                  ))}
                </div>

                {!store.isPremium && (
                  <button
                    onClick={handleGercekSatinalma}
                    className="mt-5 w-full bg-white text-[#2f4b38] p-4 rounded-2xl font-black shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2"
                  >
                    <ShoppingCart size={18} /> Abone Ol
                  </button>
                )}
              </div>

              {/* SSS */}
              <div className="flex items-center gap-2 px-1">
                <ShieldQuestion size={16} className="text-slate-400" />
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">SSS</span>
              </div>
              <AyarlarBolum baslik="Barkod limiti nedir?" acik={sssAcik} onToggle={() => setSssAcik((v) => !v)}>
                Premium değilsen haftalık barkod tarama limitin var. Premium ile limitler kalkar.
                <div className="mt-3 space-y-2">
                  <div><span className="font-black">Kalan hak:</span> {Math.max(0, 5 - (store.barkodLimitSayaci || 0))}/5</div>
                  <div><span className="font-black">Premium:</span> sınırsız</div>
                </div>
              </AyarlarBolum>

              {/* Gizlilik */}
              <div className="flex items-center gap-2 px-1 mt-2">
                <ShieldCheck size={16} className="text-slate-400" />
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Veri Gizliliği</span>
              </div>
              <AyarlarBolum baslik="Verilerim nerede saklanıyor?" acik={gizlilikAcik} onToggle={() => setGizlilikAcik((v) => !v)}>
                Ürün ve market verilerin cihazında yerel olarak saklanır (tarayıcı/uygulama depolaması).
                <div className="mt-3 space-y-2">
                  <div><span className="font-black">Toplanan veri:</span> Dolap/market listesi, uygulama tercihleri</div>
                  <div><span className="font-black">Paylaşım:</span> Varsayılan olarak üçüncü taraflarla paylaşılmaz</div>
                  <div><span className="font-black">Barkod arama:</span> Ürün bilgisi için OpenFoodFacts API çağrısı yapılır</div>
                </div>
              </AyarlarBolum>
            </div>
          )}
        </main>

        {/* TARİF DETAY MODAL */}
        {seciliTarif && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-end">
            <div className="bg-white w-full rounded-t-[50px] p-8 space-y-6 animate-slide-up max-h-[90vh] overflow-y-auto shadow-2xl">
              <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-2" />
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <span className="text-4xl">{seciliTarif.ikon}</span>
                  <h2 className="text-2xl font-black text-[#4A6C53]">
                    {seciliTarif.ad}
                  </h2>
                </div>
                <button
                  onClick={() => setSeciliTarif(null)}
                  className="bg-gray-100 p-2.5 rounded-full active:scale-90 transition-transform"
                >
                  <X size={24} />
                </button>
              </div>
              <div className="space-y-4">
                <h4 className="font-black text-gray-400 text-[10px] uppercase tracking-widest">
                  Malzeme Kontrolü
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {seciliTarif.malzemeler.map((m, i) => (
                    <div
                      key={i}
                      className={`p-3.5 rounded-2xl border-2 flex items-center justify-between ${
                        malzemeVarMi(m)
                          ? 'border-green-100 bg-green-50/30'
                          : 'border-red-50 bg-red-50/30'
                      }`}
                    >
                      <span
                        className={`font-bold text-xs ${
                          malzemeVarMi(m) ? 'text-green-800' : 'text-red-800'
                        }`}
                      >
                        {m}
                      </span>
                      {malzemeVarMi(m) ? (
                        <CheckCircle2 className="text-green-500" size={16} />
                      ) : (
                        <AlertTriangle className="text-red-400" size={16} />
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="font-black text-gray-400 text-[10px] uppercase tracking-widest">
                  Hazırlanışı
                </h4>
                <div className="bg-gray-50 p-6 rounded-[35px] border-2 border-dashed border-gray-200">
                  <p className="text-gray-700 font-bold leading-relaxed text-sm whitespace-pre-line">
                    {seciliTarif.adimlar}
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={tarifEksikleriniMarketeAt}
                  className="flex-1 bg-white border-2 border-[#4A6C53] text-[#4A6C53] p-5 rounded-[25px] font-black shadow-sm active:scale-95 transition-transform flex items-center justify-center gap-2"
                >
                  <ShoppingCart size={20} /> EKSİKLERİ LİSTELE
                </button>
                <button
                  onClick={() => setSeciliTarif(null)}
                  className="flex-[1.5] bg-[#4A6C53] text-white p-5 rounded-[25px] font-black shadow-xl active:scale-95 transition-transform"
                >
                  ŞİMDİ PİŞİR!
                </button>
              </div>
            </div>
          </div>
        )}

        {/* FAB BUTON */}
        {(sekme === 'dolap' || sekme === 'market') && (
          <button
            onClick={() =>
              sekme === 'dolap'
                ? setModalAcik(true)
                : document
                    .querySelector('input[placeholder="Alınacak bir şey yaz..."]')
                    ?.focus()
            }
            className="fixed bottom-32 right-8 w-16 h-16 bg-[#4A6C53] text-white rounded-full shadow-2xl flex items-center justify-center border-4 border-white z-50 animate-slide-up"
          >
            <Plus size={36} />
          </button>
        )}

        {/* ÜRÜN EKLE MODAL */}
        {modalAcik && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[150] flex items-end">
            <div className="bg-white w-full rounded-t-[40px] p-8 space-y-5 animate-slide-up shadow-2xl">
              <div className="flex justify-between items-center text-[#4A6C53]">
                <h2 className="text-xl font-black">
                  Yeni Ürün {yeniUrun.ikon}
                </h2>
                <button
                  onClick={() => setModalAcik(false)}
                  className="bg-gray-100 p-2 rounded-full"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={yeniUrun.ad}
                  onChange={(e) =>
                    setYeniUrun({
                      ...yeniUrun,
                      ad: e.target.value,
                      ikon: ikonBelirle(e.target.value)
                    })
                  }
                  placeholder="Ürün adı"
                  className="flex-1 p-4 bg-gray-50 rounded-2xl outline-none border-2 border-transparent focus:border-[#4A6C53] font-bold"
                />
                <div className="flex flex-col gap-1 items-center">
                  <button
                    onClick={handleBarkodTara}
                    className="p-4 bg-[#4A6C53] text-white rounded-2xl shadow-lg active:scale-95"
                  >
                    <QrCode size={24} />
                  </button>
                  {!store.isPremium && (
                    <span className="text-[8px] font-black text-gray-400">
                      Kalan: {Math.max(0, 5 - store.barkodLimitSayaci)}/5
                    </span>
                  )}
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-[1.5] bg-gray-50 rounded-2xl p-2 flex items-center justify-between">
                  <button
                    onClick={() =>
                      setYeniUrun({
                        ...yeniUrun,
                        miktar: Math.max(1, yeniUrun.miktar - 1)
                      })
                    }
                    className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-[#4A6C53]"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="font-black text-lg">{yeniUrun.miktar}</span>
                  <button
                    onClick={() =>
                      setYeniUrun({
                        ...yeniUrun,
                        miktar: yeniUrun.miktar + 1
                      })
                    }
                    className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-[#4A6C53]"
                  >
                    <Plus size={18} />
                  </button>
                </div>
                <select
                  value={yeniUrun.birim}
                  onChange={(e) =>
                    setYeniUrun({ ...yeniUrun, birim: e.target.value })
                  }
                  className="flex-1 bg-gray-50 p-4 rounded-2xl outline-none font-extrabold text-[#4A6C53]"
                >
                  <option value="Adet">ADET</option>
                  <option value="Kg">KG</option>
                  <option value="Litre">LİTRE</option>
                  <option value="Paket">PAKET</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-extrabold text-gray-400 ml-3 flex items-center gap-1 uppercase">
                  <Calendar size={12} /> Son Kullanma Tarihi
                </label>
                <input
                  type="date"
                  value={yeniUrun.skt}
                  onChange={(e) =>
                    setYeniUrun({ ...yeniUrun, skt: e.target.value })
                  }
                  className="w-full p-4 bg-gray-50 rounded-2xl outline-none border-2 border-transparent focus:border-[#4A6C53] font-bold text-[#4A6C53]"
                />
              </div>
              <button
                onClick={urunKaydet}
                className="w-full bg-[#4A6C53] text-white p-5 rounded-3xl font-black shadow-xl flex items-center justify-center gap-3 active:scale-95 transition-transform"
              >
                <CheckCircle2 size={24} /> DOLABA KOY
              </button>
            </div>
          </div>
        )}

        {/* ALT NAV */}
        <nav className="fixed bottom-6 left-6 right-6 bg-[#1A1A1A] h-20 rounded-[30px] flex items-center justify-around z-40">
          <button
            onClick={() => setSekme('dolap')}
            className={`flex flex-col items-center flex-1 ${
              sekme === 'dolap' ? 'text-green-400' : 'text-gray-500'
            }`}
          >
            <Package size={22} />
            <span className="text-[10px] font-bold">Dolap</span>
          </button>
          <button
            onClick={() => setSekme('tarifler')}
            className={`flex flex-col items-center flex-1 ${
              sekme === 'tarifler' ? 'text-green-400' : 'text-gray-500'
            }`}
          >
            <ChefHat size={22} />
            <span className="text-[10px] font-bold">Tarifler</span>
          </button>
          <button
            onClick={() => setSekme('market')}
            className={`flex flex-col items-center flex-1 ${
              sekme === 'market' ? 'text-green-400' : 'text-gray-500'
            }`}
          >
            <ShoppingCart size={22} />
            <span className="text-[10px] font-bold">Market</span>
          </button>
          <button
            onClick={() => setSekme('ayarlar')}
            className={`flex flex-col items-center flex-1 ${
              sekme === 'ayarlar' ? 'text-green-400' : 'text-gray-500'
            }`}
          >
            <Settings size={22} />
            <span className="text-[10px] font-bold">Ayarlar</span>
          </button>
        </nav>
      </div>
    </>
  );
}

export default App;