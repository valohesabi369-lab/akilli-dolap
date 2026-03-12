import { useState } from 'react';
import { useStore } from '../../useStore';

export function TarifForm({ onCancel }) {
  const tarifEkle = useStore((s) => s.tarifEkle);
  const [ad, setAd] = useState('');
  const [malzemeler, setMalzemeler] = useState('');
  const [hazirlanis, setHazirlanis] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!ad || !malzemeler) {
      alert("Lütfen en azından tarif adını ve malzemeleri girin!");
      return;
    }

    // Virgülle ayrılan malzemeleri temiz bir listeye dönüştürür
    tarifEkle({
      ad,
      malzemeler: malzemeler.split(',').map(m => m.trim().toLowerCase()),
      hazirlanis,
      ikon: '🧑‍🍳'
    });
    
    // Formu temizle ve kapat
    setAd('');
    setMalzemeler('');
    setHazirlanis('');
    onCancel();
  };

  return (
    <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 mb-6 shadow-inner animate-in slide-in-from-top duration-300">
      <h3 className="text-sm font-bold text-blue-800 mb-3 uppercase tracking-wider">Yeni Tarif Oluştur</h3>
      <div className="space-y-3">
        <input 
          type="text"
          placeholder="Yemek Adı (örn: Makarna)" 
          className="w-full p-3 rounded-xl border-none ring-1 ring-blue-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          value={ad} onChange={(e) => setAd(e.target.value)}
        />
        <input 
          type="text"
          placeholder="Malzemeler (virgülle ayır: un, tuz, su)" 
          className="w-full p-3 rounded-xl border-none ring-1 ring-blue-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          value={malzemeler} onChange={(e) => setMalzemeler(e.target.value)}
        />
        <textarea 
          placeholder="Nasıl Hazırlanır?" 
          className="w-full p-3 rounded-xl border-none ring-1 ring-blue-200 text-sm h-24 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          value={hazirlanis} onChange={(e) => setHazirlanis(e.target.value)}
        />
        <div className="flex gap-2 pt-2">
          <button 
            type="button"
            onClick={handleSubmit}
            className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold text-sm hover:bg-blue-700 active:scale-95 transition-all"
          >
            Tarifi Kaydet
          </button>
          <button 
            type="button" 
            onClick={onCancel} 
            className="flex-1 bg-white text-slate-500 py-3 rounded-xl font-bold text-sm border border-slate-200 hover:bg-slate-50 active:scale-95 transition-all"
          >
            Vazgeç
          </button>
        </div>
      </div>
    </div>
  );
}