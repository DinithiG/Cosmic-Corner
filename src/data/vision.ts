// Vision board settings: export sizes, styles, backgrounds, word-tile colours and the built-in photo library.

export type SizeKey = "wallpaper" | "story" | "post" | "square" | "desktop";
export type StyleKey = "grid" | "collage" | "mood" | "magazine";
export type BgKey = "night" | "cream" | "gold" | "blush" | "lilac";
export type MoonKey = "none" | "today" | "crescent" | "half" | "full";

// safeTop / safeBottom are fractions of the height kept clear of photos and words
// (the lock-screen clock and the swipe bar on a phone, the app bars on a story).
export const SIZES: Record<SizeKey, { label: string; hint: string; w: number; h: number; safeTop: number; safeBottom: number; guides: boolean }> = {
  wallpaper: { label: "Phone wallpaper", hint: "1290 x 2796", w: 1290, h: 2796, safeTop: 0.15, safeBottom: 0.05, guides: true },
  story: { label: "Story", hint: "1080 x 1920", w: 1080, h: 1920, safeTop: 0.06, safeBottom: 0.07, guides: false },
  post: { label: "Post 4:5", hint: "1080 x 1350", w: 1080, h: 1350, safeTop: 0, safeBottom: 0, guides: false },
  square: { label: "Square", hint: "1080 x 1080", w: 1080, h: 1080, safeTop: 0, safeBottom: 0, guides: false },
  desktop: { label: "Desktop wallpaper", hint: "2560 x 1440", w: 2560, h: 1440, safeTop: 0, safeBottom: 0.04, guides: false },
};
export const SIZE_KEYS = Object.keys(SIZES) as SizeKey[];

export const STYLES: Record<StyleKey, { label: string; hint: string }> = {
  grid: { label: "Grid", hint: "Neat rows of photos" },
  collage: { label: "Collage", hint: "Tilted polaroids" },
  mood: { label: "Mood board", hint: "Calm, with space" },
  magazine: { label: "Magazine", hint: "One big cover photo" },
};
export const STYLE_KEYS = Object.keys(STYLES) as StyleKey[];

export interface Bg {
  label: string; swatch: string;
  fill: string; fill2?: string; pattern: "stars" | "dots" | "glow" | "none";
  text: string; soft: string; accent: string; line: string; paper: string; shadow: string;
}
export const BGS: Record<BgKey, Bg> = {
  night: { label: "Deep night", swatch: "#241b4a", fill: "#15102e", fill2: "#3a2c75", pattern: "stars", text: "#fdf1f7", soft: "#cfc6ef", accent: "#f3d28b", line: "#f3d28b", paper: "#fffaf0", shadow: "rgba(0,0,0,0.45)" },
  cream: { label: "Cream paper", swatch: "#fff6e3", fill: "#fff6e3", pattern: "dots", text: "#1c1714", soft: "#6b5e52", accent: "#d0287a", line: "#1c1714", paper: "#ffffff", shadow: "rgba(28,23,20,0.25)" },
  gold: { label: "Sun gold", swatch: "#ffe27a", fill: "#ffe27a", fill2: "#ffd0a8", pattern: "dots", text: "#111111", soft: "#4a4036", accent: "#6d3fd8", line: "#111111", paper: "#ffffff", shadow: "rgba(17,17,17,0.3)" },
  blush: { label: "Blush", swatch: "#ffd3e8", fill: "#fdf1f7", fill2: "#e2d8ff", pattern: "glow", text: "#111111", soft: "#5a5570", accent: "#d0287a", line: "#111111", paper: "#ffffff", shadow: "rgba(17,17,17,0.25)" },
  lilac: { label: "Lilac dream", swatch: "#e2d8ff", fill: "#e2d8ff", fill2: "#ffd3e8", pattern: "stars", text: "#1a1530", soft: "#4a4560", accent: "#6d3fd8", line: "#1a1530", paper: "#ffffff", shadow: "rgba(26,21,48,0.25)" },
};
export const BG_KEYS = Object.keys(BGS) as BgKey[];

// Word tiles: two-colour gradients that sit well on every background.
export const TILE_PALETTES: [string, string, string][] = [
  ["#ff6fb1", "#ffd970", "#111111"],
  ["#6d3fd8", "#ff6fb1", "#ffffff"],
  ["#241b4a", "#6d3fd8", "#f3d28b"],
  ["#c9f2dc", "#cfe6ff", "#111111"],
  ["#ffe0b5", "#ff6fb1", "#111111"],
  ["#f3d28b", "#fff6e3", "#1c1714"],
];

export const WORD_IDEAS = ["Abundance", "Adventure", "Love", "Peace", "Confidence", "Healthy", "Home", "Freedom", "Joy", "Growth", "Travel", "Success"];

export const MOONS: Record<MoonKey, string> = { none: "No moon", today: "Tonight's moon", crescent: "Crescent", half: "Half moon", full: "Full moon" };

// Built-in photos: CC0 (public domain) images from StockSnap, found through Openverse, resized for the site.
export interface LibPhoto { src: string; theme: string; alt: string; credit: string; page: string; w: number; h: number }
export const LIB_THEMES = ["Travel", "Money", "Love", "Home", "Career", "Health", "Glow up"] as const;
export const LIBRARY: LibPhoto[] = [
  { src: "/vision/travel-1.jpg", theme: "Travel", alt: "A calm sandy beach and blue sea", credit: "Ben Warren", page: "https://stocksnap.io/photo/beach-sand-MAL3ZLU54C", w: 1100, h: 618 },
  { src: "/vision/travel-2.jpg", theme: "Travel", alt: "A mountain road under a bright sky", credit: "Andrew James Kovalsky", page: "https://stocksnap.io/photo/mountains-road-0BJXEHZBXK", w: 1100, h: 825 },
  { src: "/vision/travel-3.jpg", theme: "Travel", alt: "An aeroplane window above the clouds", credit: "Suhyeon Choi", page: "https://stocksnap.io/photo/airplane-window-91ZWDHRPM8", w: 1100, h: 734 },
  { src: "/vision/money-1.jpg", theme: "Money", alt: "Stacks of coins on a table", credit: "Negative Space", page: "https://stocksnap.io/photo/money-coins-SDM03P88BO", w: 1100, h: 733 },
  { src: "/vision/money-2.jpg", theme: "Money", alt: "Coins and pens on paperwork", credit: "Steve Buissinne", page: "https://stocksnap.io/photo/money-coins-3OEXFDXO6K", w: 1100, h: 733 },
  { src: "/vision/love-1.jpg", theme: "Love", alt: "Two hands making a heart against the sunset", credit: "Mayur Gala", page: "https://stocksnap.io/photo/heart-hands-3DD567FCA3", w: 1100, h: 733 },
  { src: "/vision/love-2.jpg", theme: "Love", alt: "Red heart sweets among white ones", credit: "Macro Mama", page: "https://stocksnap.io/photo/heart-candy-HYUAOTF9LQ", w: 1100, h: 733 },
  { src: "/vision/home-1.jpg", theme: "Home", alt: "A bright living room with plants", credit: "Dan Gold", page: "https://stocksnap.io/photo/living-room-BI0P6D3WL9", w: 1100, h: 618 },
  { src: "/vision/home-2.jpg", theme: "Home", alt: "A calm white living room", credit: "Breather", page: "https://stocksnap.io/photo/home-house-87ONRC5PWV", w: 1100, h: 734 },
  { src: "/vision/career-1.jpg", theme: "Career", alt: "Latte art in a dark cup", credit: "Chevanon Photography", page: "https://commons.wikimedia.org/wiki/File:Close-up_of_Woman_Holding_Coffee_Cup_at_Cafe_(28217840617).jpg", w: 1100, h: 734 },
  { src: "/vision/career-2.jpg", theme: "Career", alt: "A cup of black coffee on coffee beans", credit: "Toni Cuenca", page: "https://commons.wikimedia.org/wiki/File:Coffee_cup_on_coffee_beans.jpg", w: 1100, h: 733 },
  { src: "/vision/health-1.jpg", theme: "Health", alt: "A fresh salad and a pizza on a cafe table", credit: "Andy Li", page: "https://commons.wikimedia.org/wiki/File:Tomato,_Pesto_%26_Bocconcini_Salad_-_Fatto_a_Mano.jpg", w: 825, h: 1100 },
  { src: "/vision/health-2.jpg", theme: "Health", alt: "A colourful couscous salad", credit: "Andy Li", page: "https://commons.wikimedia.org/wiki/File:Tomato_%26_Couscous_Salad_-_The_Canopy_2025-08-03.jpg", w: 1100, h: 828 },
  { src: "/vision/glow-1.jpg", theme: "Glow up", alt: "Soft pink roses", credit: "Josh Felise", page: "https://stocksnap.io/photo/roses-flowers-ZNN96DDKLT", w: 1100, h: 733 },
  { src: "/vision/glow-2.jpg", theme: "Glow up", alt: "White roses on linen", credit: "fireskystudios.com", page: "https://stocksnap.io/photo/white-roses-N2I7V6UFUT", w: 1100, h: 777 },
];
