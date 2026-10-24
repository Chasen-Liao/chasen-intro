export const FPS = 30;

export const SCENES = [
  { id: "boot", from: 0, duration: 120, label: "BOOT", nav: "INTRO" },
  { id: "thesis", from: 120, duration: 180, label: "THESIS", nav: "WHAT I DO" },
  { id: "stats", from: 300, duration: 270, label: "REACH", nav: "REACH" },
  { id: "pillars", from: 570, duration: 270, label: "CONTENT", nav: "CONTENT" },
  { id: "posts", from: 840, duration: 240, label: "SELECTED", nav: "LOGS" },
  { id: "follow", from: 1080, duration: 180, label: "FOLLOW", nav: "FOLLOW" },
  { id: "collab", from: 1260, duration: 150, label: "COLLAB", nav: "COLLAB" },
  { id: "contact", from: 1410, duration: 150, label: "CONTACT", nav: "CONTACT" },
] as const;

export const TOTAL_FRAMES = SCENES.reduce(
  (total, scene) => Math.max(total, scene.from + scene.duration),
  0,
);

export const CUT_FRAMES = SCENES.slice(1).map((scene) => scene.from);
