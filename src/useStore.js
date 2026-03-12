import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export const useStore = create(
  persist(
    (set, get) => ({
      // --- STATE ---
      urunler: [],
      marketListesi: [],
      aramaSorgusu: '',
      isPremium: false,
      premiumYuklendi: false,
      barkodLimitSayaci: 0,
      sonSifirlamaTarihi: Date.now(),

      // --- ACTIONS ---
      // Buraya bir console.log ekledim ki ödeme gelince değişimi göresin
      setPremium: (durum) => {
        console.log("Store: Premium Durumu Güncelleniyor ->", durum);
        set({ isPremium: durum });
      },
      
      setPremiumYuklendi: (durum) => set({ premiumYuklendi: durum }),

      canScanBarcode: () => {
        const state = get();
        state.haftalikLimitKontrol(); 
        if (state.isPremium) return true;
        return state.barkodLimitSayaci < 5;
      },

      haftalikLimitKontrol: () => {
        const { sonSifirlamaTarihi } = get();
        const birHaftaMs = 7 * 24 * 60 * 60 * 1000;
        const simdi = Date.now();

        if (simdi - sonSifirlamaTarihi > birHaftaMs) {
          set({ 
            barkodLimitSayaci: 0, 
            sonSifirlamaTarihi: simdi 
          });
        }
      },

      artirBarkodSayaci: () => set((state) => ({
        barkodLimitSayaci: state.barkodLimitSayaci + 1 
      })),

      urunEkle: (yeniUrun) => set((state) => ({
        urunler: [{ ...yeniUrun, id: Date.now().toString(), miktar: Number(yeniUrun.miktar) }, ...state.urunler]
      })),

      stokArttir: (id) => set((state) => ({
        urunler: state.urunler.map(u => 
          u.id === id ? { ...u, miktar: Number(u.miktar) + 1 } : u
        )
      })),

      stokAzalt: (id) => set((state) => {
        const guncelUrunler = state.urunler.map(u => 
          u.id === id ? { ...u, miktar: Math.max(0, Number(u.miktar) - 1) } : u
        );
        return { urunler: guncelUrunler.filter(u => u.miktar > 0) };
      }),

      urunSil: (id) => set((state) => ({
        urunler: state.urunler.filter((u) => u.id !== id)
      })),

      marketItemEkle: (yeniUrun) => set((state) => {
        const varMi = state.marketListesi.some(
          m => m.ad.toLowerCase() === yeniUrun.ad.toLowerCase()
        );
        if (varMi) return state;

        return {
          marketListesi: [
            { ...yeniUrun, id: Date.now().toString(), tamamlandi: false },
            ...state.marketListesi
          ]
        };
      }),

      marketItemSil: (id) => set((state) => ({
        marketListesi: state.marketListesi.filter((m) => m.id !== id)
      })),

      marketItemTamamla: (id) => set((state) => ({
        marketListesi: state.marketListesi.map(m => 
          m.id === id ? { ...m, tamamlandi: !m.tamamlandi } : m
        )
      })),

      setAramaSorgusu: (sorgu) => set({ aramaSorgusu: sorgu }),

      // --- HELPER METHODS (GETTERS) ---
      // Not: filtrelenmisUrunler'i component içinde kullanırken 
      // useStore(state => state.filtrelenmisUrunler()) şeklinde çağırmayı unutma.
      filtrelenmisUrunler: () => {
        const { urunler, aramaSorgusu } = get();
        if (!aramaSorgusu || aramaSorgusu.trim() === '') return urunler;
        return urunler.filter((u) =>
          u.ad.toLowerCase().includes(aramaSorgusu.toLowerCase())
        );
      },

      eldekiMalzemeler: () => get().urunler.map(u => u.ad),
    }),
    {
      name: 'akilli-dolap-storage',
      version: 8, // Versiyonu 8 yaptım, önceki hatalı veriler temizlensin
      storage: createJSONStorage(() => localStorage),
    }
  )
);