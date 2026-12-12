import { createSignal, onSettled } from "solid-js";
import { links } from "./data/links";
import { poll } from "./poll";

export function createTwitchLive(refreshMs = 5 * 60 * 1000) {
  const [live, setLive] = createSignal(false);

  const check = async () => {
    try {
      const res = await fetch(`${links.api}/twitch/live`, { cache: "no-store" });
      if (!res.ok) throw new Error(`checking Twitch live status failed with status ${res.status}`);
      const body: { live: boolean } = await res.json();
      setLive(body.live === true);
    } catch {
      setLive(false);
    }
  };

  onSettled(() => {
    void check();
    return poll(() => void check(), refreshMs);
  });

  return live;
}
