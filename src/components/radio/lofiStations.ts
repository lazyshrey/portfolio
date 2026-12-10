export interface LofiStation {
  id: string;
  youtubeId: string;
  title: string;
  subtitle: string;
  artwork: string;
}

/**
 * Curated live lo-fi stations from lofi.cafe with official YouTube stream artwork.
 */
export const LOFI_STATIONS: LofiStation[] = [
  {
    id: "chillhop",
    youtubeId: "5yx6BWlEVcY",
    title: "Chillhop Radio",
    subtitle: "Jazzy & lofi hip hop beats",
    artwork: "https://i.ytimg.com/vi/5yx6BWlEVcY/hqdefault.jpg",
  },
  {
    id: "lofi-hip-hop",
    youtubeId: "7NOSDKb0HlU",
    title: "Lofi Hip Hop",
    subtitle: "Beats to study & relax to",
    artwork: "https://i.ytimg.com/vi/7NOSDKb0HlU/hqdefault.jpg",
  },
  {
    id: "coffee-shop",
    youtubeId: "blAFxjhg62k",
    title: "Coffee Shop Radio",
    subtitle: "24/7 chill lo-fi & jazzy beats",
    artwork: "https://i.ytimg.com/vi/blAFxjhg62k/hqdefault.jpg",
  },
  {
    id: "late-night",
    youtubeId: "i6WzngxTnBA",
    title: "Late Night Vibes",
    subtitle: "Calm lofi & dreamy beats",
    artwork: "https://i.ytimg.com/vi/i6WzngxTnBA/hqdefault.jpg",
  },
  {
    id: "chillsynth",
    youtubeId: "UedTcufyrHc",
    title: "ChillSynth FM",
    subtitle: "Lofi synthwave for retro dreaming",
    artwork: "https://i.ytimg.com/vi/UedTcufyrHc/hqdefault.jpg",
  },
  {
    id: "space-ambient",
    youtubeId: "BLIKwfIJIyo",
    title: "Space Ambient",
    subtitle: "Ambient cosmic background",
    artwork: "https://i.ytimg.com/vi/BLIKwfIJIyo/hqdefault.jpg",
  },
];
