import { create } from 'zustand';
import { api, isApiEnabled } from '../services/api'; // API importu çok önemli!

export const useStore = create((set, get) => ({
  urunler: [],
  kategoriler: [],
  aramaSorgusu: '',
  seciliKategori: '',
  modalUrun: null,
  yukleniyor: false,

  // Başlangıç verilerini çekme
  verileriGetir: async () => {
    set({ yukleniyor: true });
    try {
      const urunler = await api.getUrunler();
      const kategoriler = await api.getKategoriler();
      set({ urunler: urunler || [], kategoriler: kategoriler || [] });
    } catch (error) {
      console.error("Veri çekme hatası:", error);
    } finally {
      set({ yukleniyor: false });
    }
  },

  setAramaSorgusu: (s) => set({ aramaSorgusu: s }),
  setSeciliKategori: (k) => set({ seciliKategori: k }),
  setModalUrun: (u) => set({ modalUrun: u }),
  modalKapat: () => set({ modalUrun: null }),

  // STOK ARTTIRMA
  stokArttir: async (id) => {
    try {
      // Eğer API aktifse önce sunucuya gönder
      if (isApiEnabled()) {
        await api.patchStok(id, { artir: 1 });
      }
      
      // Arayüzü güncelle
      set((state) => ({
        urunler: state.urunler.map((u) =>
          u.id === id ? { ...u, miktar: Number(u.miktar) + 1 } : u
        ),
      }));
    } catch (error) {
      console.error("Stok arttırma hatası:", error);
    }
  },

  // STOK AZALTMA
  stokAzalt: async (id) => {
    try {
      const urun = get().urunler.find(u => u.id === id);
      if (!urun || urun.miktar <= 0) return;

      if (isApiEnabled()) {
        await api.patchStok(id, { azalt: 1 });
      }

      set((state) => ({
        urunler: state.urunler.map((u) =>
          u.id === id ? { ...u, miktar: Number(u.miktar) - 1 } : u
        ),
      }));
    } catch (error) {
      console.error("Stok azaltma hatası:", error);
    }
  },

  // Yardımcı Seçiciler (Dashboard'un kullandığı yerler)
  filtrelenmisUrunler: () => {
    const s = get();
    return s.urunler.filter(u => 
      u.ad.toLowerCase().includes(s.aramaSorgusu.toLowerCase()) &&
      (s.seciliKategori === '' || u.kategori === s.seciliKategori)
    );
  },

  alisverisListesi: () => {
    const s = get();
    return s.urunler.filter(u => Number(u.miktar) <= (Number(u.minimumStok) || 0));
  }
}));