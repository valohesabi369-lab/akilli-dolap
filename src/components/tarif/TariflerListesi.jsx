import { useState } from 'react';
import { useStore } from '../../useStore';
import { TarifForm } from './TarifForm';

export function TariflerListesi() {
  const [formAcik, setFormAcik] = useState(false);
  const [aramaSorgusu, setAramaSorgusu] = useState(''); // Arama için state
  
  const tarifler = useStore((s) => s.tarifler) || [];
  
  const eldekiMalzemeler = useStore((s) => {
    if (s.eldekiMalzemeler) return s.eldekiMalzemeler();
    if (s.urunler) return s.urunler.map(u => u.ad.toLowerCase());
    return [];
  });

  // Arama filtresi: Hem isme hem malzemeye göre arama yapar
  const filtrelenmisTarifler = tarifler.filter(t => 
    t.ad.toLowerCase().includes(aramaSorgusu.toLowerCase()) ||
    t.malzemeler.some(m => m.toLowerCase().includes(aramaSorgusu.toLowerCase()))
  );

  return (
    <div className="animate-in fade-in duration-500">
      {/* BAŞLIK VE BUTON */}
      <div className="flex justify-between items-center mb-6 px-1">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Lezzet Rehberim</h2>
          <p className="text-[10px] text-slate-500 font-medium uppercase tracking-widest">{tarifler.length} Geleneksel Tarif</p>
        </div>
        <button 
          onClick={() => setFormAcik(!formAcik)}
          className={`text-xs px-4 py-2 rounded-full font-bold transition-all ${
            formAcik ? 'bg-slate-200 text-slate-600' : 'bg-orange-500 text-white shadow-md shadow-orange-200'
          }`}
        >
          {formAcik ? '✕ Kapat' : '+ Yeni Tarif Ekle'}
        </button>
      </div>

      {/* ARAMA ÇUBUĞU */}
      <div className="mb-6 px-1">
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
          <input 
            type="text"
            placeholder="Tarif veya malzeme ara..."
            value={aramaSorgusu}
            onChange={(e) => setAramaSorgusu(e.target.value)}
            className="w-full bg-white border border-slate-100 py-3 pl-11 pr-4 rounded-2xl text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all shadow-sm"
          />
        </div>
      </div>

      {formAcik && <TarifForm onCancel={() => setFormAcik(false)} />}

      <div className="grid gap-4 mb-20">
        {filtrelenmisTarifler.length === 0 ? (
          <div className="text-center py-10 text-slate-400 text-sm italic bg-white rounded-3xl border border-dashed border-slate-300">
            {aramaSorgusu ? 'Aradığın kriterde tarif bulunamadı.' : 'Henüz tarif eklenmemiş.'}
          </div>
        ) : (
          filtrelenmisTarifler.map((tarif) => {
            const eksikMalzemeler = tarif.malzemeler.filter(
              m => !eldekiMalzemeler.includes(m.toLowerCase())
            );
            const tamamenYapilabilir = eksikMalzemeler.length === 0;

            return (
              <div 
                key={tarif.id} 
                className={`p-5 rounded-3xl border transition-all duration-300 ${
                  tamamenYapilabilir 
                  ? 'bg-gradient-to-br from-green-50 to-white border-green-200 shadow-sm ring-1 ring-green-100' 
                  : 'bg-white border-slate-100 shadow-sm'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex gap-4">
                    <span className="text-4xl bg-white p-2 rounded-2xl shadow-sm border border-slate-50 flex items-center justify-center">
                      {tarif.ikon || '🧑‍🍳'}
                    </span>
                    <div>
                      <h3 className="font-bold text-slate-800 text-lg">{tarif.ad}</h3>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {tarif.malzemeler.map((m, idx) => (
                          <span key={idx} className="text-[10px] bg-slate-100 px-2 py-0.5 rounded-md text-slate-500 uppercase font-medium">
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  {tamamenYapilabilir && (
                    <span className="bg-green-600 text-white text-[10px] px-3 py-1 rounded-full font-black tracking-widest animate-pulse shadow-sm shadow-green-200">
                      YAPILABİLİR
                    </span>
                  )}
                </div>

                {eksikMalzemeler.length > 0 && (
                  <div className="mt-4 flex items-center gap-2 bg-red-50 p-2 rounded-xl border border-red-100">
                    <span className="text-xs">🚫</span>
                    <p className="text-[11px] text-red-600 font-medium">
                      <span className="opacity-70">Eksikler:</span> {eksikMalzemeler.join(', ')}
                    </p>
                  </div>
                )}

                {tarif.hazirlanis && (
                  <details className="mt-4 group cursor-pointer">
                    <summary className="text-xs text-blue-500 font-bold list-none flex items-center gap-1 group-open:mb-2 select-none">
                      <span className="transition-transform group-open:rotate-90 inline-block">▶</span> NASIL HAZIRLANIR?
                    </summary>
                    {/* WHITESPACE-PRE-LINE BURAYA EKLENDİ */}
                    <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100 italic cursor-text whitespace-pre-line shadow-inner">
                      {tarif.hazirlanis}
                    </p>
                  </details>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}