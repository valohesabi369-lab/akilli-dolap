# Akıllı Dolap API

Express sunucusu. Ürünler, kategoriler, puan ve alışveriş listesi için REST API sağlar.

## Veri yapısı

**Ürün (Urun):**
- `id`, `ad`, `kategori`, `miktar`, `birim`
- `sonKullanmaTarihi` (ISO tarih, isteğe bağlı)
- `minimumStok` (sayı, isteğe bağlı)
- `not`, `olusturulmaTarihi`, `guncellemeTarihi`

## Çalıştırma

```bash
cd server
npm install
npm run dev
```

API: `http://localhost:3001`

## Endpoint'ler

- `GET /api/urunler` – Tüm ürünler
- `POST /api/urunler` – Ürün ekle
- `GET /api/urunler/:id` – Ürün detay
- `PUT /api/urunler/:id` – Ürün güncelle
- `DELETE /api/urunler/:id` – Ürün sil
- `PATCH /api/urunler/:id/stok` – Stok güncelle (`{ "artir": 1 }` veya `{ "azalt": 1 }`)
- `GET /api/alisveris-listesi` – miktar ≤ minimumStok olan ürünler
- `GET /api/kategoriler` – Kategoriler
- `GET /api/puan`, `PUT /api/puan` – Puan

Client tarafında API kullanmak için `.env` dosyasına `VITE_API_URL=http://localhost:3001` eklenebilir (gelecekte tam entegrasyon için).
