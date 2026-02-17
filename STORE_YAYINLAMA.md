# Akıllı Dolap – Play Store & App Store Yayınlama Rehberi

Uygulama **Capacitor** ile sarıldığı için mevcut web projesi Android ve iOS’ta native uygulama gibi çalışır. Aşağıdaki adımlarla mağaza paketlerini üretebilirsiniz.

---

## 1. Gereksinimler

- **Node.js** (npm)
- **Android:** [Android Studio](https://developer.android.com/studio) (Windows/Mac/Linux)
- **iOS:** **macOS** + [Xcode](https://developer.apple.com/xcode/) (sadece Apple bilgisayarda)
- **Google Play:** [Google Play Console](https://play.google.com/console) hesabı (tek seferlik ücret)
- **App Store:** [Apple Developer Program](https://developer.apple.com/programs/) üyeliği (yıllık ücret)

---

## 2. Capacitor Kurulumu (İlk Kez)

Proje kökünde:

```bash
npm install
npm run build
npx cap add android
npx cap add ios
npx cap sync
```

- `android` ve `ios` klasörleri oluşur.
- `capacitor.config.json` içindeki `appId` (örn. `com.akillidolap.app`) mağaza ve cihazda uygulamanın kimliğidir; değiştirirseniz tüm yayın sürecinde aynı değeri kullanın.

---

## 3. Android (Play Store)

### 3.1 Projeyi açma ve imzalı AAB üretme

1. Android Studio’yu açın.
2. **File → Open** ile proje kökündeki **`android`** klasörünü seçin.
3. **Build → Generate Signed Bundle / APK** → **Android App Bundle** seçin (Play Store için AAB kullanın).
4. Yeni keystore oluşturun veya mevcut bir keystore seçin; **keystore ve şifreleri güvenli yerde saklayın** (kaybederseniz güncelleme yükleyemezsiniz).
5. Build variant: **release** seçip imzalı **.aab** dosyasını oluşturun.

Oluşan `.aab` dosyası Play Console’a yüklenecek dosyadır.

### 3.2 Her güncellemede

```bash
npm run build
npx cap sync android
```

Ardından Android Studio’da tekrar **Generate Signed Bundle** ile yeni AAB’yi üretin.

### 3.3 Play Console’a yükleme

1. [Google Play Console](https://play.google.com/console) → Uygulama oluştur / seç.
2. **Üretim** veya **İç test** / **Kapalı test** yoluna girin.
3. **Yeni sürüm oluştur** → **App bundle’ları** alanına oluşturduğunuz `.aab` dosyasını yükleyin.
4. Sürüm notu, ekran görüntüleri, açıklama, gizlilik politikası vb. alanları doldurun.
5. İncelemeye gönderin.

---

## 4. iOS (App Store)

**Not:** iOS derleme ve yükleme işlemleri sadece **Mac** üzerinde yapılır.

### 4.1 Xcode’da açma ve ayarlar

1. Mac’te proje kökünde:
   ```bash
   npm run build
   npx cap sync ios
   ```
2. **ios/App/App.xcworkspace** dosyasını **Xcode** ile açın (`.xcworkspace` kullanın, `.xcodeproj` değil).
3. Sol taraftan **App** projesini seçin → **Signing & Capabilities** sekmesinde:
   - **Team:** Apple Developer hesabınızı seçin.
   - **Bundle Identifier:** `com.akillidolap.app` (veya kendi bundle ID’niz) olmalı; bu değer `capacitor.config.json` ile uyumlu olmalı.

### 4.2 Arşiv ve App Store’a yükleme

1. Xcode üst çubuğunda cihaz olarak **Any iOS Device (arm64)** seçin.
2. **Product → Archive**.
3. Archive tamamlanınca **Organizer** penceresi açılır.
4. Son arşivi seçip **Distribute App** → **App Store Connect** → **Upload**.
5. Sıradaki adımları tamamlayıp yükleyin.

### 4.3 App Store Connect

1. [App Store Connect](https://appstoreconnect.apple.com) → Uygulamanızı seçin (yoksa yeni uygulama ekleyin).
2. **Yeni sürüm** oluşturun; yüklediğiniz build’i bu sürüme atayın.
3. Ekran görüntüleri, açıklama, gizlilik politikası URL’si vb. girin.
4. İncelemeye gönderin.

---

## 5. Özet Komutlar

| İşlem | Komut |
|--------|--------|
| Web’i derle | `npm run build` |
| Native projelere kopyala | `npx cap sync` |
| Android Studio’da aç | `npx cap open android` |
| Xcode’da aç (Mac) | `npx cap open ios` |
| Tek adımda Android | `npm run build && npx cap sync android && npx cap open android` |
| Tek adımda iOS (Mac) | `npm run build && npx cap sync ios && npx cap open ios` |

---

## 6. Önemli Notlar

- **appId / Bundle ID:** `capacitor.config.json` içindeki `appId` ile Xcode’daki Bundle Identifier aynı olmalı. Değiştirirseniz her iki yerde de güncelleyin.
- **İkon ve splash:** Varsayılan Capacitor ikonları kullanılır. Özelleştirmek için `android` ve `ios` projelerindeki ikon/splash kaynaklarını değiştirip yeniden derleyin.
- **Gizlilik:** Mağazalar gizlilik politikası ve (gerekirse) veri kullanımı açıklaması ister; uygulama sadece cihazda (localStorage) veri tutuyorsa bunu açıklamada belirtin.
- **Sürüm:** Her mağaza yüklemesinde `package.json` veya native projelerdeki sürüm numarasını artırın (ör. 1.0.0 → 1.0.1).

Bu rehber, Play Store ve App Store’a yükleme sürecini tek bir dokümanda toplar; mağaza arayüzleri güncellenirse adımlar küçük farklılıklar gösterebilir.
