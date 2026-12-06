export type Video = {
  id: string;
  kind: "short" | "video";
  title: string;
  settings?: string[];
};

export function videoUrl(video: Video): string {
  return video.kind === "short"
    ? `https://www.youtube.com/shorts/${video.id}`
    : `https://www.youtube.com/watch?v=${video.id}`;
}

export const videos: Video[] = [
  {
    id: "2nCTa-3D9vM",
    kind: "short",
    title: "Reactions in Moblin",
  },
  {
    id: "LvI8mal2Rk4",
    kind: "short",
    title: "Widget in the same place in every scene",
    settings: ["scene"],
  },
  {
    id: "Gr7XZjh0Mts",
    kind: "video",
    title: "10,000 commits of Moblin",
  },
  {
    id: "biypDyBuCzw",
    kind: "video",
    title: "Use your iPhone as a webcam in OBS on Windows and Mac",
  },
  {
    id: "QWYT2eC-cio",
    kind: "short",
    title: "Find quick buttons fast in Moblin",
    settings: ["quick-buttons"],
  },
  {
    id: "qJaUdIUuIhM",
    kind: "short",
    title: "Sound board in Moblin!",
  },
  {
    id: "_4ISwYTKV3s",
    kind: "short",
    title: "Use your iPhone as a webcam in OBS!",
  },
  {
    id: "MHUT8al6Wg8",
    kind: "short",
    title: "Chat snapshots to Discord!",
    settings: ["snapshot", "moblin-snapshot-optional-message"],
  },
  {
    id: "r-60-f4prss",
    kind: "short",
    title: "Twitch raid",
    settings: ["twitch"],
  },
  {
    id: "5v07BwaDe0s",
    kind: "short",
    title: "Zoom and scene controls layouts!",
    settings: ["zoom-and-scene-controls"],
  },
];
