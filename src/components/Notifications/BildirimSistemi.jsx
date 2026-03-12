import { useEffect } from 'react';
import { useStore } from '../../store/useStore';

export function BildirimSistemi() {
  // Alışveriş listesini (stoku azalanları) store'dan çekiyoruz
  const alisverisListesi = useStore((s) => s.alisverisListesi());

  useEffect(() => {
    // 1. Uygulama ilk açıldığında bildirim izni iste
    if ("Notification" in window) {
      if (Notification.permission !== "granted" && Notification.permission !== "denied") {
        Notification.requestPermission().then(permission => {
          if (permission === "granted") {
            console.log("Bildirim izni alındı!");
          }
        });
      }
    }
  }, []);

  useEffect(() => {
    // 2. Alışveriş listesinde ürün varsa ve izin verilmişse bildirim gönder
    if (alisverisListesi.length > 0 && Notification.permission === "granted") {
      const urunIsimleri = alisverisListesi.map(u => u.ad).join(', ');
      
      // Bildirimi fırlat
      new Notification("Akıllı Dolap Uyarısı", {
        body: `Şu ürünler azalmış: ${urunIsimleri}. Alışveriş listene eklemeyi unutma!`,
        icon: "/favicon.svg", // Splash screen'deki ikonun
        badge: "/favicon.svg", // Android için küçük ikon
        vibrate: [200, 100, 200] // Telefonu titretiyoruz (Android desteği varsa)
      });
    }
  }, [alisverisListesi.length]); // Sadece listedeki ürün sayısı değiştiğinde çalışır

  return null; // Bu bileşen ekranda bir şey göstermez, arka planda çalışır
}