import { useStore } from '../../useStore';

export function Header() {
  // Puanı sildik, yerine ürün sayısını alıyoruz
  const urunSayisi = useStore((s) => s.urunler.length);

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
        <h1 className="text-xl font-bold text-slate-800 tracking-tight">
          Akıllı Dolap
        </h1>
        <div className="flex items-center gap-4">
          {/* Puan yerine Toplam Ürün sayacı geldi */}
          <div className="flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-700 border border-blue-100">
            📦 {urunSayisi} Ürün
          </div>
          <span className="hidden text-sm text-slate-400 sm:inline italic">
            Mutfak Asistanı
          </span>
        </div>
      </div>
    </header>
  );
}