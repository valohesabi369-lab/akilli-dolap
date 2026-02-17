import { create } from 'zustand';

export const useStore = create((set, get) => ({
  urunler: [
    { id: '1', ad: 'Süt', miktar: 2, birim: 'Adet', kategori: 'Süt ve Şarküteri', ikon: '🥛', minimumStok: 1 },
    { id: '2', ad: 'Yumurta', miktar: 10, birim: 'Adet', kategori: 'Süt ve Şarküteri', ikon: '🥚', minimumStok: 6 }
  ],
  aramaSorgusu: '',
  seciliKategori: '',
  modalUrun: null,

  // Arama ve Filtreleme Fonksiyonları
  setAramaSorgusu: (sorgu) => set({ aramaSorgusu: sorgu }),
  setSeciliKategori: (kat) => set({ seciliKategori: kat }),
  setModalUrun: (urun) => set({ modalUrun: urun }),
  modalKapat: () => set({ modalUrun: null }),

  // STOK GÜNCELLEME (Hata yapmayan versiyon)
  stokArttir: (id) => set((state) => ({
    urunler: state.urunler.map((u) =>
      u.id === id ? { ...u, miktar: Number(u.miktar) + 1 } : u
    ),
  })),

  stokAzalt: (id) => set((state) => ({
    urunler: state.urunler.map((u) =>
      u.id === id && u.miktar > 0 ? { ...u, miktar: Number(u.miktar) - 1 } : u
    ),
  })),

  // Alışveriş Listesi Mantığı
  alisverisListesi: () => {
    const state = get();
    return state.urunler.filter(u => Number(u.miktar) <= (Number(u.minimumStok) || 0));
  },

  // Filtrelenmiş Ürünler
  filtrelenmisUrunler: () => {
    const state = get();
    return state.urunler.filter(u => 
      u.ad.toLowerCase().includes(state.aramaSorgusu.toLowerCase()) &&
      (state.seciliKategori === '' || u.kategori === state.seciliKategori)
    );
  }
}));