# Akıllı Dolap – Mobil Uygulama (Play Store & App Store)

Proje **Capacitor** ile mobil uygulamaya dönüştürülmüştür. Telefonda Play Store ve App Store üzerinden yüklenebilir.

---

## Tamamlanan Adımlar

- [x] Capacitor kurulumu  
- [x] Android platformu eklendi (`android/` klasörü)  
- [x] iOS platformu eklendi (`ios/` klasörü)  
- [x] Web build → native projelere kopyalandı  

---

## Sizin Yapmanız Gerekenler

### 1. Android (Play Store) – Windows / Mac / Linux

**Gereksinim:** [Android Studio](https://developer.android.com/studio) kurulu olmalı.

1. Android Studio’yu açın.
2. **File → Open** ile proje içindeki **`android`** klasörünü seçin.
3. Gradle senkronizasyonu bitene kadar bekleyin.
4. **Build → Generate Signed Bundle / APK** → **Android App Bundle** seçin.
5. Yeni keystore oluşturun veya mevcut keystore’u seçin (keystore ve şifreleri mutlaka saklayın).
6. **release** varyantını seçip imzalı **.aab** dosyasını oluşturun.
7. [Google Play Console](https://play.google.com/console) → Uygulama oluştur → AAB dosyasını yükleyin.

**Güncelleme yaparken:**
```bash
npm run build
npx cap sync android
```
Sonra Android Studio’da tekrar **Generate Signed Bundle** ile yeni AAB üretin.

---

### 2. iOS (App Store) – Sadece Mac

**Gereksinim:** Mac + [Xcode](https://developer.apple.com/xcode/) + [Apple Developer Program](https://developer.apple.com/programs/) üyeliği.

1. Mac’te proje klasöründe:
   ```bash
   npm run build
   npx cap sync ios
   ```
2. **ios/App/App.xcworkspace** dosyasını **Xcode** ile açın.
3. **Signing & Capabilities** kısmında Apple Developer hesabınızı seçin.
4. **Product → Archive** ile arşiv oluşturun.
5. **Distribute App** → **App Store Connect** → **Upload** ile yükleyin.
6. [App Store Connect](https://appstoreconnect.apple.com) üzerinden uygulamayı yayına hazırlayın.

---

## Hızlı Komutlar

| İşlem | Komut |
|-------|--------|
| Web’i derle | `npm run build` |
| Android’e kopyala | `npx cap sync android` |
| iOS’a kopyala | `npx cap sync ios` |
| Android Studio’da aç | `npx cap open android` |
| Xcode’da aç (Mac) | `npx cap open ios` |

---

## Telefonda Test Etmek

**Android:**  
- Telefonu USB ile bağlayın, USB hata ayıklamayı açın.  
- Android Studio’da **Run** (yeşil oynat) butonuna basın.

**iOS:**  
- iPhone’u Mac’e bağlayın.  
- Xcode’da cihaz olarak iPhone’u seçip **Run** ile çalıştırın.

---

Daha ayrıntılı adımlar için **STORE_YAYINLAMA.md** dosyasına bakın.
