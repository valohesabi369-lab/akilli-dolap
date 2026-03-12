import { useState } from 'react';
import { useStore } from '../useStore';

export default function Ekle() {
  const urunEkle = useStore((state) => state.urunEkle);
  
  const [ad, setAd] = useState('');
  const [miktar, setMiktar] = useState(1);
  const [kategori, setKategori] = useState('Temel Gıda');
  const [birim, setBirim] = useState('Adet');
  const [isListening, setIsListening] = useState(false);

  const kategoriler = [
    { ad: 'Et ve Tavuk', ikon: '🥩' },
    { ad: 'İçecekler', ikon: '🧃' },
    { ad: 'Süt ve Şarküteri', ikon: '🥛' },
    { ad: 'Meyve ve Sebze', ikon: '🍎' },
    { ad: 'Temel Gıda', ikon: '🍝' },
    { ad: 'Atıştırmalık', ikon: '🍫' },
    { ad: 'Diğer', ikon: '📦' }
  ];

  // --- SESLİ ASİSTAN MANTIĞI ---
  const sesliDinle = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Tarayıcınız ses tanımayı desteklemiyor.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'tr-TR';
    
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript.toLowerCase();
      const kelimeler = transcript.split(' ');

      // Basit bir zeka ekleyelim: "3 kilo elma"
      let bulunanMiktar = 1;
      let bulunanBirim = 'Adet';
      let bulunanAd = transcript;

      // Sayı kontrolü
      if (!isNaN(kelimeler[0])) {
        bulunanMiktar = Number(kelimeler[0]);
        
        // Birim kontrolü (ikinci kelime kilo mu?)
        if (kelimeler[1] === 'kilo' || kelimeler[1] === 'kg') {
          bulunanBirim = 'Kg';
          bulunanAd = kelimeler.slice(2).join(' ');
        } else if (kelimeler[1] === 'litre' || kelimeler[1] === 'lt') {
          bulunanBirim = 'Litre';
          bulunanAd = kelimeler.slice(2).join(' ');
        } else {
          bulunanAd = kelimeler.slice(1).join(' ');
        }
      }

      setAd(bulunanAd.charAt(0).toUpperCase() + bulunanAd.slice(1));
      setMiktar(bulunanMiktar);
      setBirim(bulunanBirim);
    };

    recognition.start();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!ad) {
      alert("Lütfen ürün adını girin!");
      return;
    }

    const secilenKat = kategoriler.find(k => k.ad === kategori);

    const yeniUrun = {
      ad,
      miktar: Number(miktar),
      birim,
      kategori,
      ikon: secilenKat?.ikon || '📦',
      minimumStok: 1
    };

    urunEkle(yeniUrun);
    setAd('');
    setMiktar(1);
    setKategori('Temel Gıda');
    setBirim('Adet');
    alert("Ürün dolaba eklendi! 🎉");
  };

  return (
    <div className="p-6 max-w-md mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-black mb-6 text-slate-800 text-center uppercase tracking-tight">
        Yeni Ürün Ekle
      </h2>

      {/* SESLİ EKLEME PANELİ */}
      <div className="mb-8 p-4 bg-blue-50 rounded-[2rem] border-2 border-dashed border-blue-200 flex flex-col items-center">
        <button
          type="button"
          onClick={sesliDinle}
          className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl transition-all shadow-lg ${
            isListening ? 'bg-red-500 animate-pulse text-white' : 'bg-white text-blue-600'
          }`}
        >
          {isListening ? '🛑' : '🎤'}
        </button>
        <p className="mt-3 text-[10px] font-black text-blue-400 uppercase tracking-widest text-center">
          {isListening ? 'Sizi Dinliyorum...' : 'Sesle Eklemek İçin Dokun'}
        </p>
        {!isListening && (
            <p className="text-[9px] text-slate-400 mt-1 italic">Örn: "5 kilo şeker"</p>
        )}
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-1">
          <label className="block text-xs font-bold text-slate-400 uppercase ml-2">Ürün Adı</label>
          <input 
            type="text" 
            className="w-full p-4 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-blue-600 outline-none transition-all shadow-sm bg-white"
            placeholder="Örn: Dana Kıyma"
            value={ad}
            onChange={(e) => setAd(e.target.value)}
          />
        </div>

        <div className="flex gap-3">
          <div className="flex-[2] space-y-1">
            <label className="block text-xs font-bold text-slate-400 uppercase ml-2">Miktar</label>
            <input 
              type="number" 
              className="w-full p-4 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-blue-600 outline-none shadow-sm bg-white"
              value={miktar}
              onChange={(e) => setMiktar(Number(e.target.value))}
            />
          </div>
          <div className="flex-[3] space-y-1">
            <label className="block text-xs font-bold text-slate-400 uppercase ml-2">Birim</label>
            <select 
              className="w-full p-4 rounded-2xl border-none ring-1 ring-slate-200 bg-white focus:ring-2 focus:ring-blue-600 outline-none shadow-sm"
              value={birim}
              onChange={(e) => setBirim(e.target.value)}
            >
              <option>Adet</option>
              <option>Kg</option>
              <option>Gram</option>
              <option>Litre</option>
              <option>Paket</option>
            </select>
          </div>
        </div>

        <div className="space-y-1">
          <label className="block text-xs font-bold text-slate-400 uppercase ml-2">Kategori</label>
          <select 
            className="w-full p-4 rounded-2xl border-none ring-1 ring-slate-200 bg-white focus:ring-2 focus:ring-blue-600 outline-none shadow-sm"
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
          >
            {kategoriler.map(k => (
              <option key={k.ad} value={k.ad}>{k.ikon} {k.ad}</option>
            ))}
          </select>
        </div>

        <button 
          type="submit" 
          className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-blue-100 active:scale-95 transition-all mt-4 uppercase tracking-widest"
        >
          Dolaba Koy
        </button>
      </form>
    </div>
  );
}