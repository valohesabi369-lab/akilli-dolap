import { useStore } from '../../store/useStore';

export function UrunCard({ urun }) {
  // Store'dan fonksiyonları alırken varsayılan boş fonksiyonlar atayalım ki çökmesin
  const stokArttir = useStore((s) => s.stokArttir);
  const stokAzalt = useStore((s) => s.stokAzalt);
  const setModalUrun = useStore((s) => s.setModalUrun);

  // Ürün verisi gelmezse hata vermemesi için koruma
  if (!urun) return null;

  const isOutOfStock = urun.miktar <= 0;

  // Güvenli Tıklama Fonksiyonları
  const handleArtir = (e) => {
    e.stopPropagation(); // Karta tıklanıp modal açılmasını engeller
    if (typeof stokArttir === 'function') {
      stokArttir(urun.id);
    } else {
      console.warn("Store'da stokArttir fonksiyonu bulunamadı!");
    }
  };

  const handleAzalt = (e) => {
    e.stopPropagation();
    if (typeof stokAzalt === 'function') {
      stokAzalt(urun.id);
    } else {
      console.warn("Store'da stokAzalt fonksiyonu bulunamadı!");
    }
  };

  const handleCardClick = () => {
    if (typeof setModalUrun === 'function') {
      setModalUrun(urun);
    }
  };

  return (
    <div 
      className={`relative rounded-2xl border bg-white p-4 shadow-sm transition-all active:scale-[0.99] cursor-pointer ${
        isOutOfStock ? 'border-red-200 bg-red-50/20' : 'border-slate-100'
      }`}
      onClick={handleCardClick}
    >
      <div className="flex items-center justify-between gap-3">
        {/* Ürün Bilgisi */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-2xl shadow-inner text-center leading-none">
            {urun.ikon || '📦'}
          </div>
          <div className="min-w-0">
            <h3 className="font-bold text-slate-800 truncate leading-tight">
              {urun.ad}
            </h3>
            <p className="text-[10px] text-slate-400 font-bold uppercase mt-1 tracking-wider">
              {urun.miktar} {urun.birim || 'Adet'}
            </p>
          </div>
        </div>

        {/* BUTONLAR */}
        <div 
          className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl shadow-inner" 
          onClick={(e) => e.stopPropagation()} 
        >
          <button
            type="button"
            onClick={handleAzalt}
            disabled={isOutOfStock}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-slate-600 shadow-sm active:bg-red-50 active:scale-90 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <span className="text-xl font-bold leading-none">−</span>
          </button>

          <div className="px-3 min-w-[35px] text-center flex flex-col items-center">
            <span className={`text-base font-black leading-none ${isOutOfStock ? 'text-red-600' : 'text-slate-800'}`}>
              {urun.miktar}
            </span>
          </div>

          <button
            type="button"
            onClick={handleArtir}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white shadow-md active:bg-blue-800 active:scale-90 transition-all"
          >
            <span className="text-xl font-bold leading-none">+</span>
          </button>
        </div>
      </div>
    </div>
  );
}