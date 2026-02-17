# Bağımlılık Güncelleme Notları

Bu güncelleme **güvenlik açıklarını** kapatmak ve **deprecated** uyarılarını gidermek için yapıldı.

## Güncellenen Paketler

| Paket | Eski | Yeni | Gerekçe |
|-------|------|------|---------|
| **vite** | ^5.0.8 | ^6.3.6 | esbuild güvenlik açığı (GHSA-67mh-4wv8-2f99) |
| **@vitejs/plugin-react** | ^4.2.1 | ^5.1.4 | Vite 6 uyumluluğu |
| **@capacitor/core** | ^6.1.2 | ^8.1.0 | tar güvenlik açığı (GHSA-8qq5-rm4j-mr97 vb.) |
| **@capacitor/cli** | ^6.1.2 | ^8.1.0 | Aynı neden |
| **react** | ^18.2.0 | ^18.3.1 | Son güvenli 18.x |
| **react-dom** | ^18.2.0 | ^18.3.1 | Aynı |
| **tailwindcss** | ^3.4.0 | ^3.4.19 | Son 3.x patch |
| **autoprefixer** | ^10.4.16 | ^10.4.20 | Güncel patch |
| **postcss** | ^8.4.32 | ^8.4.49 | Güncel patch |
| **zustand** | ^4.4.7 | ^4.5.7 | Güncel 4.x |

## Yapılmadı (Breaking Change Risk)

- **React 19**: Büyük API değişiklikleri; React 18.3 güvenli ve kararlı.
- **Tailwind 4**: Yapılandırma ve sözdizimi farklı; 3.4.19 yeterli.
- **Zustand 5**: 4.x hâlâ destekleniyor.

## Kurulum Sonrası

```bash
# Eski node_modules'ı temizle
rm -rf node_modules package-lock.json

# Yeniden yükle
npm install

# Test et
npm run dev
npm run build
```

## Olası Uyumluluk Notları

### Vite 6
- `vite.config.js` mevcut yapılandırma genelde aynı çalışır.
- Sorun olursa: [Vite 6 migration guide](https://vite.dev/guide/migration)

### Capacitor 8
- `capacitor.config.json` formatı benzer.
- Android/iOS projeleri varsa: `npx cap sync` çalıştırın.

## Güvenlik Kontrolü

Güncellemeden sonra:
```bash
npm audit
```
Tüm açıklar kapatılmış olmalı.
