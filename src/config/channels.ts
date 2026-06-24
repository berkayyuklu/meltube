// ─── İzin Verilen Kanallar ────────────────────────────────────────────────────
// Buraya yalnızca öğrencilerin erişmesini istediğiniz kanalları ekleyin.
// channelId: YouTube kanal sayfasında URL'den veya "Hakkında" bölümünden alınabilir.

export interface ChannelConfig {
  channelId: string;
  displayName: string;   // Uygulamada gösterilecek isim
  description?: string;  // İsteğe bağlı açıklama
}

export const ALLOWED_CHANNELS: ChannelConfig[] = [
  {
    channelId: "UCX6OQ3DkcsbYNE6H8uQQuVA",
    displayName: "MrBeast",
    description: "Eğlenceli ve motive edici içerikler",
  },
  {
    channelId: "UC8butISFwT-Wl7EV0hUK0BQ",
    displayName: "freeCodeCamp.org",
    description: "Yazılım ve programlama eğitimleri",
  },
  {
    channelId: "UCWX3yGbODI3HLMHcFRqaWKQ",
    displayName: "Kurzgesagt – In a Nutshell",
    description: "Bilim ve teknoloji animasyonları",
  },
];

// Kanal ID'lerini hızlı lookup için set olarak tut (güvenlik filtresi)
export const ALLOWED_CHANNEL_IDS = new Set(
  ALLOWED_CHANNELS.map((c) => c.channelId)
);

// Her kanaldan kaç video çekileceği
export const VIDEOS_PER_CHANNEL = 10;
