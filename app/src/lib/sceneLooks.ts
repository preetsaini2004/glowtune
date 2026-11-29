// The scene's style choices, shared by the scene menu and the wallpaper's
// own style panel (shown while moving its lyrics and clock).
export type Choice = { id: string; name: string };

export const LYRICS: Choice[] = [
  { id: "flow", name: "Flow" },
  { id: "bold", name: "Bold" },
  { id: "karaoke", name: "Karaoke" },
  { id: "outline", name: "Outline" },
  { id: "sticker", name: "Sticker" },
  { id: "stars", name: "Stars" },
  { id: "depth", name: "Depth" },
  { id: "rain", name: "Rain" },
  { id: "orbit", name: "Orbit" },
  { id: "shards", name: "Shards" },
  { id: "code", name: "Code" },
  { id: "melt", name: "Melt" },
  { id: "tags", name: "Tags" },
];

export const CLOCKS: Choice[] = [
  { id: "outline", name: "Outline" },
  { id: "solid", name: "Solid" },
  { id: "minimal", name: "Minimal" },
];

export const WALLS: Choice[] = [
  { id: "art", name: "Album art" },
  { id: "video", name: "Music video" },
  { id: "cover", name: "Cover" },
  { id: "water", name: "Water" },
  { id: "frost", name: "Frost" },
  { id: "halftone", name: "Halftone" },
  { id: "mosaic", name: "Mosaic" },
  { id: "silk", name: "Silk" },
  { id: "dots", name: "Dots" },
];
