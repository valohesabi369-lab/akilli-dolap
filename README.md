# Akıllı Dolap

Dijital envanter takip asistanı. Ürünleri ekleyin, kategorize edin, stok takibi yapın.

## Kurulum

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini açın.

## Özellikler (MVP)

- Ürün ekleme, düzenleme, silme
- Kategori yönetimi (Gıda, Temizlik, Kişisel Bakım, İlaç, Diğer)
- Stok miktarı takibi (0'dan küçük olamaz)
- Son kullanma tarihi
- Minimum stok uyarısı
- Arama ve kategori filtreleme
- LocalStorage ile kalıcı veri

## Stok Kuralları

- **Stok hiçbir zaman 0'ın altına düşmez.**
- Stok azaltma işleminde mevcut miktardan fazla çıkarılamaz.
- Form validasyonları miktar alanında negatif değer kabul etmez.

## Mobil Uygulama (Play Store / App Store)

Proje **Capacitor** ile Android ve iOS’a mobil uygulamaya dönüştürüldü. `android/` ve `ios/` klasörleri mevcut.

**Play Store / App Store'a yüklemek için:**
1. Android: **Android Studio** ile `android` klasörünü açıp **Generate Signed Bundle** ile AAB üretin.
2. iOS (sadece Mac): **Xcode** ile `ios/App/App.xcworkspace` açıp **Archive** alın.

Detaylı adımlar için **MOBIL_KURULUM.md** ve **STORE_YAYINLAMA.md** dosyalarına bakın.

## Teknolojiler

- React 18 + Vite
- Tailwind CSS
- Zustand (state yönetimi)
- LocalStorage (veri saklama)
- Capacitor (Android / iOS native build)
