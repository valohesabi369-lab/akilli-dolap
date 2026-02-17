import { useState } from 'react';
import { useStore } from '../../store/useStore';
import { UrunForm } from './UrunForm';
import { formatDate } from '../../utils/helpers';
import { clampMinZero } from '../../utils/helpers';

export function UrunModal({ urunId, onClose }) {
  const urun = useStore((s) => s.urunGetir(urunId));
  if (!urun) {
    onClose();
    return null;
  }
  const urunGuncelle = useStore((s) => s.urunGuncelle);
  const urunSil = useStore((s) => s.urunSil);
  const stokAzalt = useStore((s) => s.stokAzalt);
  const stokArttir = useStore((s) => s.stokArttir);
  const sonKazanilanPuan = useStore((s) => s.sonKazanilanPuan);
  const sonKazanilanPuaniTemizle = useStore((s) => s.sonKazanilanPuaniTemizle);

  const [mod, setMod] = useState('goruntule'); // goruntule | duzenle | stok
  const [stokMiktar, setStokMiktar] = useState(1);
  const [stokHata, setStokHata] = useState('');

  const kategori = useStore((s) => s.kategoriler).find((k) => k.id === urun.kategori);

  const handleGuncelle = (data) => {
    urunGuncelle(urun.id, data);
    setMod('goruntule');
  };

  const handleStokAzalt = () => {
    setStokHata('');
    const m = clampMinZero(stokMiktar);
    if (m <= 0) {
      setStokHata('Geçerli bir miktar girin.');
      return;
    }
    if (m > urun.miktar) {
      setStokHata(`En fazla ${urun.miktar} azaltabilirsiniz. Stok 0'ın altına düşemez.`);
      return;
    }
    stokAzalt(urun.id, m);
    setStokMiktar(1);
    setMod('goruntule');
  };

  const handleStokArttir = () => {
    setStokHata('');
    const m = clampMinZero(stokMiktar);
    if (m <= 0) {
      setStokHata('Geçerli bir miktar girin.');
      return;
    }
    stokArttir(urun.id, m);
    setStokMiktar(1);
    setMod('goruntule');
  };

  const handleSil = () => {
    if (window.confirm(`"${urun.ad}" ürününü silmek istediğinize emin misiniz?`)) {
      urunSil(urun.id);
      onClose();
    }
  };

  const handleUrunuBitirdim = () => {
    if (urun.miktar <= 0) return;
    stokAzalt(urun.id, urun.miktar);
    setMod('goruntule');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
          <h2 className="text-lg font-semibold text-slate-800">
            {mod === 'goruntule' && 'Ürün Detayı'}
            {mod === 'duzenle' && 'Ürün Düzenle'}
            {mod === 'stok' && 'Stok Güncelle'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Kapat"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6">
          {mod === 'goruntule' && (
            <>
              {sonKazanilanPuan != null && sonKazanilanPuan !== 0 && (
                <div
                  className={`mb-4 rounded-lg px-4 py-3 text-sm font-medium ${
                    sonKazanilanPuan > 0
                      ? 'bg-dolap-50 text-dolap-800'
                      : 'bg-red-50 text-red-700'
                  }`}
                >
                  {sonKazanilanPuan > 0
                    ? `✨ ${urun.ad} kullandınız! +${sonKazanilanPuan} puan kazandınız.`
                    : `⚠️ ${urun.ad} son kullanma tarihi geçmişti. ${sonKazanilanPuan} puan.`}
                  <button
                    type="button"
                    onClick={sonKazanilanPuaniTemizle}
                    className="ml-2 text-xs underline opacity-80 hover:opacity-100"
                  >
                    Kapat
                  </button>
                </div>
              )}
              <div className="mb-6 flex items-center gap-4">
                <span className="text-4xl">{kategori?.ikon ?? '📦'}</span>
                <div>
                  <h3 className="text-xl font-semibold text-slate-800">{urun.ad}</h3>
                  <p className="text-slate-600">
                    {urun.miktar} {urun.birim}
                  </p>
                </div>
              </div>
              <dl className="space-y-2 text-sm">
                <div>
                  <dt className="text-slate-500">Kategori</dt>
                  <dd>{kategori?.ad ?? urun.kategori}</dd>
                </div>
                {urun.sonKullanmaTarihi && (
                  <div>
                    <dt className="text-slate-500">Son kullanma tarihi</dt>
                    <dd>{formatDate(urun.sonKullanmaTarihi)}</dd>
                  </div>
                )}
                {urun.minimumStok != null && (
                  <div>
                    <dt className="text-slate-500">Minimum stok</dt>
                    <dd>{urun.minimumStok} {urun.birim}</dd>
                  </div>
                )}
                {urun.not && (
                  <div>
                    <dt className="text-slate-500">Not</dt>
                    <dd className="text-slate-700">{urun.not}</dd>
                  </div>
                )}
              </dl>
              <div className="mt-6 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setMod('duzenle')}
                  className="rounded-lg bg-dolap-600 px-4 py-2 text-sm font-medium text-white hover:bg-dolap-700"
                >
                  Düzenle
                </button>
                <button
                  type="button"
                  onClick={() => setMod('stok')}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Stok Güncelle
                </button>
                <button
                  type="button"
                  onClick={handleUrunuBitirdim}
                  disabled={urun.miktar === 0}
                  className="rounded-lg border border-dolap-300 bg-dolap-50 px-4 py-2 text-sm font-medium text-dolap-800 hover:bg-dolap-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  ✓ Ürünü Bitirdim
                </button>
                <button
                  type="button"
                  onClick={handleSil}
                  className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  Sil
                </button>
              </div>
            </>
          )}

          {mod === 'duzenle' && (
            <UrunForm
              urun={urun}
              onSubmit={handleGuncelle}
              onCancel={() => setMod('goruntule')}
              submitLabel="Güncelle"
            />
          )}

          {mod === 'stok' && (
            <div className="space-y-4">
              {urun.sonKullanmaTarihi && (
                <p className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800">
                  💡 Son kullanma tarihi yaklaşan ürünleri kullanarak puan kazanın! SKT geçmiş ürünlerde -25 puan.
                </p>
              )}
              <p className="text-slate-600">Mevcut stok: {urun.miktar} {urun.birim}</p>
              {stokHata && (
                <div className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">{stokHata}</div>
              )}
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={0}
                  value={stokMiktar}
                  onChange={(e) => {
                    const v = parseInt(e.target.value, 10);
                    setStokMiktar(isNaN(v) || v < 0 ? 0 : v);
                  }}
                  className="w-24 rounded-lg border border-slate-200 px-3 py-2 text-center focus:border-dolap-500 focus:outline-none focus:ring-2 focus:ring-dolap-500/20"
                />
                <span className="text-slate-600">{urun.birim}</span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleStokArttir}
                  className="flex-1 rounded-lg bg-dolap-600 py-2 font-medium text-white hover:bg-dolap-700"
                >
                  + Ekle
                </button>
                <button
                  type="button"
                  onClick={handleStokAzalt}
                  disabled={urun.miktar === 0}
                  className="flex-1 rounded-lg border border-slate-300 py-2 font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  − Çıkar
                </button>
              </div>
              <p className="text-xs text-slate-500">Stok hiçbir zaman 0'ın altına düşmez.</p>
              <button
                type="button"
                onClick={() => setMod('goruntule')}
                className="w-full rounded-lg border border-slate-300 py-2 text-slate-700 hover:bg-slate-50"
              >
                Geri
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
