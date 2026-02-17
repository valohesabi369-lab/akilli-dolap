# Akıllı Dolap - Teknoloji Önerileri & Fonksiyon Tasarımı

## 1. Teknoloji Önerileri

### 1.1 Frontend (Arayüz)

| Teknoloji | Öneri | Gerekçe |
|-----------|-------|---------|
| **Framework** | React + Vite | Hızlı geliştirme, modern tooling, geniş ekosistem |
| **UI Kütüphanesi** | Tailwind CSS + shadcn/ui | Minimalist tasarım, tutarlı bileşenler, hızlı stil |
| **State Yönetimi** | Zustand | Hafif, basit API, küçük projeler için ideal |
| **Form & Validasyon** | React Hook Form + Zod | Performanslı formlar, tip-güvenli validasyon |
| **Bildirimler** | Sonner veya React Hot Toast | Hafif, kullanıcı dostu toast bildirimleri |
| **Tarih İşlemleri** | date-fns | Küçük bundle, tree-shakeable, modern API |

**Alternatif:** Vanilla HTML/CSS/JS veya Vue 3 — daha az karmaşıklık istiyorsanız.

---

### 1.2 Backend & Veri Katmanı

| Senaryo | Öneri | Açıklama |
|---------|-------|----------|
| **MVP / Lokal** | LocalStorage + JSON | Kurulum yok, hızlı prototip, tarayıcıda çalışır |
| **Orta Ölçek** | Supabase (Firebase alternatifi) | Auth, Realtime DB, ücretsiz tier |
| **Tam Özellik** | Node.js + Express + PostgreSQL | Tam kontrol, bildirimler, raporlama |

**Önerilen MVP başlangıç:** LocalStorage ile tek sayfa uygulama (SPA) — sonra Supabase'e geçiş kolay.

---

### 1.3 Bildirim Sistemi

| Yöntem | Öneri | Kullanım |
|--------|-------|----------|
| Tarayıcı | Web Push API | Kullanıcı izin verirse arka planda bildirim |
| E-posta | Resend / SendGrid | Son kullanma hatırlatmaları (ileri aşama) |
| Uygulama İçi | Toast + Badge | Anında geri bildirim, "X ürün yakında bitecek" |

---

## 2. Fonksiyon Tasarımı

### 2.1 Ürün Yönetimi

| Fonksiyon | Açıklama | Girdi | Çıktı |
|-----------|----------|-------|-------|
| `ürünEkle()` | Yeni ürün kaydı | ad, kategori, miktar, sonKullanma?, not? | Ürün objesi |
| `ürünGüncelle()` | Mevcut ürünü düzenle | id, güncellenecek alanlar | Güncel ürün |
| `ürünSil()` | Ürünü sil | id | boolean |
| `ürünGetir()` | Tek ürüne ait detay | id | Ürün objesi |
| `ürünleriListele()` | Filtrelenebilir liste | kategori?, arama?, sıralama? | Ürün listesi |

**Ürün Veri Modeli:**
```typescript
interface Urun {
  id: string;
  ad: string;
  kategori: string;
  miktar: number;
  birim: 'adet' | 'kg' | 'lt' | 'paket' | 'diğer';
  sonKullanmaTarihi?: string;  // ISO 8601
  sonKullanımTarihi?: string;  // ISO 8601
  minimumStok?: number;        // Bu altına düşünce uyarı
  not?: string;
  olusturulmaTarihi: string;
  guncellemeTarihi: string;
}
```

---

### 2.2 Kategori Yönetimi

| Fonksiyon | Açıklama | Girdi | Çıktı |
|-----------|----------|-------|-------|
| `kategoriEkle()` | Yeni kategori | ad, ikon?, renk? | Kategori objesi |
| `kategoriGüncelle()` | Kategori düzenle | id, alanlar | Kategori |
| `kategoriSil()` | Kategori sil | id | boolean |
| `kategorileriListele()` | Tüm kategoriler | - | Kategori listesi |

**Kategori Veri Modeli:**
```typescript
interface Kategori {
  id: string;
  ad: string;
  ikon?: string;   // emoji veya ikon adı
  renk?: string;   // hex veya tailwind sınıfı
}
```

**Varsayılan kategoriler:** Gıda, Temizlik, Kişisel Bakım, İlaç, Diğer

---

### 2.3 Tarih & Stok Takibi

| Fonksiyon | Açıklama | Girdi | Çıktı |
|-----------|----------|-------|-------|
| `sonKullanimiGuncelle()` | Ürün kullanıldığında tarih güncelle | id, yeniMiktar? | Ürün |
| `stokAzalt()` | Kullanım sonrası miktar düşür | id, miktar | Ürün |
| `stokArttir()` | Yeni alım / ekleme | id, miktar | Ürün |
| `yaklasanSonKullanma()` | X gün içinde bitecek ürünler | gunSayisi (varsayılan 7) | Ürün listesi |
| `dusukStokluUrunler()` | Min. stok altındaki ürünler | - | Ürün listesi |

---

### 2.4 Akıllı Bildirimler

| Bildirim Tipi | Tetikleyici | Mesaj Örneği |
|---------------|-------------|--------------|
| Son kullanma yaklaşıyor | Tarih ≤ 7 gün | "Süt 3 gün içinde son kullanma tarihine ulaşacak" |
| Son kullanma geçti | Tarih < bugün | "Yoğurt son kullanma tarihi geçmiş" |
| Stok düşük | miktar ≤ minimumStok | "Deterjan stokta az, yenilemeyi düşünün" |
| Stok bitti | miktar = 0 | "Şampuan tükenmiş" |

**Fonksiyonlar:**
- `bildirimleriGetir()` — Aktif uyarıları listele
- `bildirimiOkunduIsaretle()` — Kullanıcı gördüyse işaretle
- `bildirimAyarlari()` — Hangi tip bildirimlerin açık olduğu

---

### 2.5 Arama & Filtreleme

| Fonksiyon | Açıklama | Parametreler |
|-----------|----------|--------------|
| `ara()` | Metin araması | sorgu (ad, not, kategori) |
| `filtrele()` | Kategoriye göre filtrele | kategoriId |
| `sirala()` | Sıralama | alan (ad, miktar, sonKullanma, eklenme), yon (asc/desc) |

---

### 2.6 Raporlama (İsteğe Bağlı)

| Fonksiyon | Açıklama | Çıktı |
|-----------|----------|-------|
| `kategoriBazliOzet()` | Kategoriye göre ürün sayısı | { kategori: sayi }[] |
| `tuketimTrendi()` | Zaman içi kullanım (ileri aşama) | Grafik verisi |
| `dolulukOrani()` | Dolap kullanım oranı | Yüzde |

---

## 3. Uygulama Akışları (User Flows)

### 3.1 Ürün Ekleme Akışı
1. "Ürün Ekle" butonuna tıkla
2. Form: Ad, Kategori (dropdown), Miktar, Birim, Son kullanma (opsiyonel), Min. stok (opsiyonel), Not
3. Kaydet → Liste güncellenir, toast: "Ürün eklendi"

### 3.2 Ana Sayfa / Dashboard
- Kategori kartları veya liste görünümü
- Üst kısımda arama ve filtre
- Bildirim badge'i (okunmamış uyarı sayısı)
- Hızlı erişim: "Düşük stok", "Yaklaşan son kullanma"

### 3.3 Ürün Detay & Düzenleme
- Ürün kartına tıkla → Detay modal/sayfa
- Düzenle, Stok güncelle, Sil seçenekleri

---

## 4. Önerilen Proje Yapısı

```
akilli-dolap/
├── src/
│   ├── components/       # UI bileşenleri
│   │   ├── urun/
│   │   ├── kategori/
│   │   ├── bildirim/
│   │   └── layout/
│   ├── pages/            # Sayfalar
│   │   ├── Dashboard.jsx
│   │   ├── UrunEkle.jsx
│   │   └── Ayarlar.jsx
│   ├── hooks/            # Özel hook'lar
│   ├── store/            # Zustand store
│   ├── utils/            # Yardımcı fonksiyonlar
│   ├── services/         # API / localStorage servisleri
│   ├── types/            # TypeScript tipleri (opsiyonel)
│   └── App.jsx
├── public/
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

---

## 5. Öncelik Sırası (MVP → Tam Sürüm)

| Aşama | Özellikler |
|-------|------------|
| **MVP** | Ürün CRUD, Kategori, LocalStorage, Basit liste görünümü |
| **v1** | Arama/Filtreleme, Son kullanma takibi, Stok uyarıları |
| **v2** | Bildirim sistemi, Tema (açık/koyu), Export/Import |
| **v3** | Supabase/backend, Çoklu kullanıcı, Mobil PWA |

---

Bu tasarım, projeyi adım adım inşa etmek için temel oluşturur. İsterseniz bir sonraki adımda bu plana göre kod yapısını oluşturabiliriz.
