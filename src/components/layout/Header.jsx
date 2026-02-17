import { useStore } from '../../store/useStore';

export function Header() {
  const puan = useStore((s) => s.puan);

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
        <h1 className="text-xl font-bold text-slate-800">Akıllı Dolap</h1>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 rounded-full bg-dolap-100 px-3 py-1.5 text-sm font-semibold text-dolap-800">
            ⭐ {puan} puan
          </span>
          <span className="hidden text-sm text-slate-500 sm:inline">Envanter takip asistanı</span>
        </div>
      </div>
    </header>
  );
}
