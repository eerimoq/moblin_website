import { createMemo, createRoot } from "solid-js";
import { links } from "./links";

export type StreamerPlatform = "twitch" | "youtube" | "kick";

export type StreamerChannel = {
  platform: StreamerPlatform;
  name: string;
  avatar: string | null;
  displayName: string | null;
  live: boolean;
  category: string | null;
  title: string | null;
  thumbnail: string | null;
};

export const channelLabel = ({ displayName, name }: StreamerChannel) => displayName ?? name;

export const channelUrl = ({ platform, name }: StreamerChannel) => {
  const encodedName = encodeURIComponent(name);
  switch (platform) {
    case "twitch":
      return `https://www.twitch.tv/${encodedName}`;
    case "youtube":
      return `https://www.youtube.com/@${encodedName}`;
    case "kick":
      return `https://kick.com/${encodeURIComponent(name.replaceAll("_", "-"))}`;
  }
};

export type Streamer = {
  channels: StreamerChannel[];
  page: { url: string; name: string; verified: boolean } | null;
};

export const snapshotUrl = ({ channels }: Streamer) =>
  channels.find((channel) => channel.live && channel.thumbnail)?.thumbnail ?? null;

async function fetchStreamers(): Promise<Streamer[]> {
  const res = await fetch(`${links.api}/streamers`);
  if (!res.ok) throw new Error(`fetching streamers failed with status ${res.status}`);
  const body: { streamers: Streamer[] } = await res.json();
  return body.streamers;
}

export const streamers = createRoot(() => createMemo(() => fetchStreamers()));
