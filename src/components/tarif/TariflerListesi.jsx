import { useState } from 'react';
import { useStore } from '../../store/useStore';
import { yapilabilecekTarifler, malzemeleriGoster } from '../../data/tarifler';

export function TariflerListesi() {
  const urunler = useStore((s) => s.urunler);
  const kategoriler = useStore((s) => s.kategoriler);

  const [acikTarif, setAcikTarif] = useState(null);

  const tarifler = yapilabilecekTarifler(urunler, kategoriler);
  const kahvaltiTarifleri = tarifler.filter((t) => t.tip === 'kahvalti');
  const turkTarifleri = tarifler.filter((t) => t.tip === 'turk');

  if (tarifler.length === 0) return null;

  return (
    <section className="mb-8">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-800">
        <span>👨‍🍳</span>
        Stoktan Yapabileceğiniz Tarifler
      </h2>
      <div className="space-y-4">
        {kahvaltiTarifleri.length > 0 && (
          <div>
            <h3 className="mb-2 text-sm font-medium text-slate-600">Kahvaltılık</h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {kahvaltiTarifleri.map((tarif) => (
                <TarifKarti
                  key={tarif.id}
                  tarif={tarif}
                  acik={acikTarif === tarif.id}
                  onToggle={() => setAcikTarif(acikTarif === tarif.id ? null : tarif.id)}
                />
              ))}
            </div>
          </div>
        )}
        {turkTarifleri.length > 0 && (
          <div>
            <h3 className="mb-2 text-sm font-medium text-slate-600">Türk Mutfağı</h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {turkTarifleri.map((tarif) => (
                <TarifKarti
                  key={tarif.id}
                  tarif={tarif}
                  acik={acikTarif === tarif.id}
                  onToggle={() => setAcikTarif(acikTarif === tarif.id ? null : tarif.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function TarifKarti({ tarif, acik, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-dolap-300 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-dolap-500/30"
    >
      <span className="text-2xl">{tarif.ikon}</span>
      <div className="min-w-0 flex-1">
        <h4 className="font-medium text-slate-800">{tarif.ad}</h4>
        <p className="mt-1 text-xs text-slate-500">
          Malzemeler: {malzemeleriGoster(tarif.malzemeler)}
        </p>
        {acik && (
          <p className="mt-3 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
            {tarif.tarif}
          </p>
        )}
      </div>
      <span className="text-slate-400">
        {acik ? '▲' : '▼'}
      </span>
    </button>
  );
}
