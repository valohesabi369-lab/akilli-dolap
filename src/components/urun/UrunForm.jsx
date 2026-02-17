import { useState } from 'react';
import { KategoriSelect } from '../kategori/KategoriSelect';
import { clampMinZero } from '../../utils/helpers';

const BIRIMLER = [
  { id: 'adet', label: 'Adet' },
  { id: 'kg', label: 'kg' },
  { id: 'lt', label: 'lt' },
  { id: 'paket', label: 'Paket' },
  { id: 'diger', label: 'Diğer' },
];

export function UrunForm({ urun, onSubmit, onCancel, submitLabel = 'Kaydet' }) {
  const [ad, setAd] = useState(urun?.ad ?? '');
  const [kategori, setKategori] = useState(urun?.kategori ?? '');
  const [miktar, setMiktar] = useState(urun?.miktar ?? 0);
  const [birim, setBirim] = useState(urun?.birim ?? 'adet');
  const [sonKullanmaTarihi, setSonKullanmaTarihi] = useState(urun?.sonKullanmaTarihi ?? '');
  const [minimumStok, setMinimumStok] = useState(urun?.minimumStok ?? '');
  const [not, setNot] = useState(urun?.not ?? '');
  const [hata, setHata] = useState('');

  const handleMiktarChange = (e) => {
    const val = e.target.value;
    if (val === '') {
      setMiktar('');
      return;
    }
    const num = parseInt(val, 10);
    if (!isNaN(num) && num >= 0) setMiktar(num);
    else if (num < 0) setMiktar(0);
  };

  const handleMinStokChange = (e) => {
    const val = e.target.value;
    if (val === '') {
      setMinimumStok('');
      return;
    }
    const num = parseInt(val, 10);
    if (!isNaN(num) && num >= 0) setMinimumStok(num);
    else if (num < 0) setMinimumStok(0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setHata('');

    const m = miktar === '' ? 0 : clampMinZero(miktar);
    const minStok = minimumStok === '' ? null : clampMinZero(minimumStok);

    if (!ad.trim()) {
      setHata('Ürün adı giriniz.');
      return;
    }
    if (!kategori) {
      setHata('Kategori seçiniz.');
      return;
    }
    if (m < 0) {
      setHata('Stok miktarı 0\'dan küçük olamaz.');
      return;
    }

    onSubmit({
      ad: ad.trim(),
      kategori,
      miktar: m,
      birim,
      sonKullanmaTarihi: sonKullanmaTarihi || null,
      minimumStok: minStok,
      not: not.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {hata && (
        <div className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">{hata}</div>
      )}

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">Ürün adı *</label>
        <input
          type="text"
          value={ad}
          onChange={(e) => setAd(e.target.value)}
          placeholder="Örn: Süt, Deterjan"
          className="w-full rounded-lg border border-slate-200 px-4 py-2.5 focus:border-dolap-500 focus:outline-none focus:ring-2 focus:ring-dolap-500/20"
          required
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">Kategori *</label>
        <KategoriSelect value={kategori} onChange={setKategori} required />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Miktar *</label>
          <input
            type="number"
            min={0}
            step={1}
            value={miktar}
            onChange={handleMiktarChange}
            className="w-full rounded-lg border border-slate-200 px-4 py-2.5 focus:border-dolap-500 focus:outline-none focus:ring-2 focus:ring-dolap-500/20"
          />
          <p className="mt-0.5 text-xs text-slate-500">Stok 0'dan küçük olamaz</p>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Birim</label>
          <select
            value={birim}
            onChange={(e) => setBirim(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-4 py-2.5 focus:border-dolap-500 focus:outline-none focus:ring-2 focus:ring-dolap-500/20"
          >
            {BIRIMLER.map((b) => (
              <option key={b.id} value={b.id}>
                {b.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">Son kullanma tarihi</label>
        <input
          type="date"
          value={sonKullanmaTarihi}
          onChange={(e) => setSonKullanmaTarihi(e.target.value)}
          className="w-full rounded-lg border border-slate-200 px-4 py-2.5 focus:border-dolap-500 focus:outline-none focus:ring-2 focus:ring-dolap-500/20"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">Minimum stok uyarısı</label>
        <input
          type="number"
          min={0}
          step={1}
          value={minimumStok}
          onChange={handleMinStokChange}
          placeholder="Boş bırakılabilir"
          className="w-full rounded-lg border border-slate-200 px-4 py-2.5 focus:border-dolap-500 focus:outline-none focus:ring-2 focus:ring-dolap-500/20"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">Not</label>
        <textarea
          value={not}
          onChange={(e) => setNot(e.target.value)}
          rows={2}
          placeholder="Opsiyonel not"
          className="w-full rounded-lg border border-slate-200 px-4 py-2.5 focus:border-dolap-500 focus:outline-none focus:ring-2 focus:ring-dolap-500/20"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="flex-1 rounded-lg bg-dolap-600 px-4 py-2.5 font-medium text-white transition hover:bg-dolap-700"
        >
          {submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 px-4 py-2.5 font-medium text-slate-700 hover:bg-slate-50"
          >
            İptal
          </button>
        )}
      </div>
    </form>
  );
}
