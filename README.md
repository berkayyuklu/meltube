# EduStream 🎓

**Dikkat dağıtıcısız öğrenci video platformu.**

Yalnızca belirlediğiniz YouTube kanallarını gösterir.  
Önerilen video, yorum, reklam veya YouTube ana sayfasına bağlantı yok.

---

## Ön Koşullar

- Node.js 18+
- YouTube Data API v3 anahtarı

---

## YouTube API Anahtarı Alma

1. [Google Cloud Console](https://console.cloud.google.com/) → Proje oluştur
2. **API ve Hizmetler** → **Kitaplık** → "YouTube Data API v3" arayın → **Etkinleştir**
3. **Kimlik Bilgileri** → **Kimlik Bilgisi Oluştur** → **API Anahtarı**
4. (Önerilir) Anahtarınızı HTTP referansı veya IP ile kısıtlayın

---

## Kurulum

```bash
# 1. Repoyu klonlayın
git clone <repo-url>
cd edustream

# 2. Bağımlılıkları yükleyin
npm install

# 3. Ortam dosyasını oluşturun
cp .env.example .env

# 4. .env dosyasını düzenleyin
# VITE_YOUTUBE_API_KEY=buraya_api_anahtarinizi_yazin

# 5. Geliştirme sunucusunu başlatın
npm run dev
```

Uygulama `http://localhost:5173` adresinde açılır.

---

## Kanal Yönetimi

`src/config/channels.ts` dosyasını düzenleyin:

```typescript
export const ALLOWED_CHANNELS: ChannelConfig[] = [
  {
    channelId: "UCxxxxxxxxxxxxxxxxxxxxxx",  // YouTube kanal ID'si
    displayName: "Kanal Adı",
    description: "İsteğe bağlı açıklama",
  },
  // Daha fazla kanal ekleyin...
];
```

**Kanal ID'sini bulma:**
- Kanal sayfasını açın → URL'de `@kanaladi` varsa `https://www.youtube.com/channel/ID` formatını tercih edin
- Ya da: Kanal sayfası → Sağ tık → Sayfa Kaynağını Görüntüle → `channelId` ara

---

## Derleme (Production)

```bash
npm run build
# dist/ klasörüne statik dosyalar çıkar

npm run preview  # yerel production önizleme
```

---

## Proje Yapısı

```
edustream/
├── index.html
├── .env.example
├── vite.config.ts
├── tsconfig.json
└── src/
    ├── config/
    │   └── channels.ts        ← Kanal listesi (burayı düzenleyin)
    ├── types/
    │   └── index.ts           ← TypeScript tipleri
    ├── services/
    │   └── youtube.ts         ← YouTube API katmanı
    ├── hooks/
    │   └── useVideos.ts       ← Veri yönetimi
    ├── components/
    │   ├── layout/
    │   │   ├── Header.tsx
    │   │   └── Header.module.css
    │   ├── video/
    │   │   ├── VideoCard.tsx
    │   │   ├── VideoCard.module.css
    │   │   ├── VideoPlayer.tsx
    │   │   └── VideoPlayer.module.css
    │   └── common/
    │       ├── Loader.tsx
    │       ├── Loader.module.css
    │       ├── ErrorMessage.tsx
    │       └── ErrorMessage.module.css
    ├── pages/
    │   ├── Home.tsx
    │   ├── Home.module.css
    │   ├── Watch.tsx
    │   └── Watch.module.css
    ├── utils/
    │   └── date.ts
    ├── styles/
    │   └── global.css
    ├── App.tsx
    ├── main.tsx
    └── vite-env.d.ts
```

---

## Güvenlik Önlemleri

- **CSP başlığı**: `index.html`'de yalnızca YouTube embed ve API domainlerine izin verilir
- **Çift kanal doğrulaması**: API servisinde ve `VideoPlayer`'da izin listesi kontrol edilir
- **youtube-nocookie.com embed**: YouTube'un takipsiz embed domaini kullanılır
- **`rel=0` parametresi**: İlgili videolar tamamen kapatılır
- **Shorts filtresi**: `videoDuration=medium` ile 1 dakikadan kısa videolar hariç tutulur

---

## YouTube API Kotası

- Günlük ücretsiz kota: **10.000 birim**
- `search.list` çağrısı: ~100 birim
- 3 kanal × 1 yükleme = ~300 birim/ziyaret
- Yaklaşık günlük kapasite: **~33 sayfa yüklemesi** (ücretsiz planda)

---

## Lisans

MIT
