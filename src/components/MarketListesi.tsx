import { useStore } from '../useStore';

export function MarketListesi() {
  const alisverisListesi = useStore((s) => s.alisverisListesi());

  return (
    <div className="p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-black text-slate-800 mb-2">Alışveriş Listesi</h2>
      <p className="text-sm text-slate-500 mb-6">Stokları kritik seviyenin altına düşen ürünler.</p>

      {alisverisListesi.length === 0 ? (
        <div className="bg-green-50 p-10 rounded-3xl border border-green-100 text-center">
          <span className="text-4xl block mb-2">✅</span>
          <p className="text-green-700 font-bold">Her şey tam!</p>
          <p className="text-green-600/70 text-xs">Eksik ürün bulunamadı.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {alisverisListesi.map(urun => (
            <div key={urun.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex justify-between items-center">
              <div className="flex items-center gap-4">
                <span className="text-3xl">{urun.ikon}</span>
                <div>
                  <h4 className="font-bold text-slate-800">{urun.ad}</h4>
                  <p className="text-xs text-red-500">Mevcut: {urun.miktar} {urun.birim}</p>
                </div>
              </div>
              <div className="bg-orange-100 text-orange-700 px-3 py-1 rounded-lg text-xs font-bold">
                ALINACAK
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}