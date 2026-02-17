import { useStore } from '../../store/useStore';

export function KategoriSelect({ value, onChange, required }) {
  const kategoriler = useStore((s) => s.kategoriler);

  return (
    <select
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-800 focus:border-dolap-500 focus:outline-none focus:ring-2 focus:ring-dolap-500/20"
      required={required}
    >
      <option value="">Kategori seçin</option>
      {kategoriler.map((k) => (
        <option key={k.id} value={k.id}>
          {k.ikon} {k.ad}
        </option>
      ))}
    </select>
  );
}
