import { useState } from 'react';
import { useStore } from '../store/useStore';
import { Header } from '../components/layout/Header';
import { UrunCard } from '../components/urun/UrunCard';
import { UrunForm } from '../components/urun/UrunForm';
import { UrunModal } from '../components/urun/UrunModal';
import { KategoriSelect } from '../components/kategori/KategoriSelect';
import { TariflerListesi } from '../components/tarif/TariflerListesi';
import { DolapPastaGrafik } from '../components/grafik/DolapPastaGrafik';

// SABİTLER (Hata yapmamak için burası kritik)
const TAB_DOLAP = 'dolap';
const TAB_ALISVERIS = 'alisveris';
const TAB_TARIFLER = 'tarifler';

export function Dashboard() {
  const urunEkle = useStore((s) => s.urunEkle);
  const modalUrun = useStore((s) => s.modalUrun);
  const modalKapat = useStore((s) => s.modalKapat);
  const filtrelenmisUrunler = useStore((s) => s.filtrelenmisUrunler);
  const alisverisListesi = useStore((s) => s.alisverisListesi);
  const aramaSorgusu = useStore((s) => s.aramaSorgusu);
  const setAramaSorgusu = useStore((s) => s.setAramaSorgusu);
  const seciliKategori = useStore((s) => s.seciliKategori);
  const setSeciliKategori = useStore((s) => s.setSeciliKategori);

  const [formAcik, setFormAcik] = useState(false);
  const [aktifTab, setAktifTab] = useState(TAB_DOLAP);

  const urunler = filtrelenmisUrunler ? filtrelenmisUrunler() : [];
  const alisverisUrunleri = alisverisListesi ? alisverisListesi() : [];

  const handleUrunEkle = (data) => {
    urunEkle(data);
    setFormAcik(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-4">
        
        {/* TAB BUTONLARI */}
        <div className="mb-6 flex p-1 bg-slate-200/60 rounded-xl sticky top-4 z-10 backdrop-blur-md">
          <button
            onClick={() => setAktifTab(TAB_DOLAP)}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${aktifTab === TAB_DOLAP ? 'bg-white text-blue-600 shadow' : 'text-slate-500'}`}
          >
            🏠 Dolabım
          </button>
          <button
            onClick={() => setAktifTab(TAB_TARIFLER)}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${aktifTab === TAB_TARIFLER ? 'bg-white text-orange-600 shadow' : 'text-slate-500'}`}
          >
            🍳 Tarifler
          </button>
          <button
            onClick={() => setAktifTab(TAB_ALISVERIS)}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${aktifTab === TAB_ALISVERIS ? 'bg-white text-green-600 shadow' : 'text-slate-500'}`}
          >
            🛒 Market
          </button>
        </div>

        {/* İÇERİK */}
        {aktifTab === TAB_DOLAP && (
          <div className="animate-in fade-in duration-300">
            <section className="mb-6 rounded-2xl bg-white p-4 shadow-sm border border-slate-100">
              <DolapPastaGrafik />
            </section>
            
            <div className="mb-6 flex gap-2">
              <input
                type="search"
                placeholder="Ara..."
                value={aramaSorgusu}
                onChange={(e) => setAramaSorgusu(e.target.value)}
                className="flex-1 rounded-xl border-none bg-white px-4 py-2 shadow-sm ring-1 ring-slate-200"
              />
              <button onClick={() => setFormAcik(!formAcik)} className="bg-blue-600 text-white px-4 rounded-xl font-bold">
                {formAcik ? '✕' : '+'}
              </button>
            </div>

            {formAcik && (
              <div className="mb-6 p-4 bg-white rounded-2xl shadow-xl border border-blue-100">
                <UrunForm onSubmit={handleUrunEkle} onCancel={() => setFormAcik(false)} />
              </div>
            )}

            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
              {urunler.map((u) => <UrunCard key={u.id} urun={u} />)}
            </div>
          </div>
        )}

        {aktifTab === TAB_TARIFLER && (
          <div className="animate-in fade-in duration-300">
            <TariflerListesi />
          </div>
        )}

        {aktifTab === TAB_ALISVERIS && (
          <div className="animate-in fade-in duration-300">
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
              {alisverisUrunleri.map((u) => <UrunCard key={u.id} urun={u} />)}
            </div>
          </div>
        )}
      </main>

      {modalUrun && <UrunModal urunId={modalUrun.id} onClose={modalKapat} />}
    </div>
  );
}