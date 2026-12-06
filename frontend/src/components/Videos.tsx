import { For } from "solid-js";
import { links } from "../data/links";
import { videos } from "../data/videos";
import Button from "./Button";
import Icon from "./Icon";
import VideoCard from "./VideoCard";
import { t } from "../i18n";

export default function Videos() {
  return (
    <section id="videos" class="bg-band pt-10 pb-24">
      <div class="mx-auto flex max-w-[1120px] flex-col gap-10 px-5 sm:px-8">
        <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-6">
          <div class="flex max-w-[640px] flex-col gap-2.5">
            <span class="font-display text-[15px] font-semibold uppercase tracking-[0.08em] text-leaf">
              {t("Videos")}
            </span>
            <h2 class="text-4xl font-bold sm:text-[46px]">{t("Help and inspiration.")}</h2>
          </div>
          <Button href={links.youtube} variant="ghost" class="self-start md:self-auto">
            <Icon name="youtube" class="size-[22px]" />
            {t("More on YouTube")}
          </Button>
        </div>
        <For
          each={
            [
              { kind: "short", title: t("Shorts") },
              { kind: "video", title: t("Videos") },
            ] as const
          }
        >
          {(row) => (
            <div class="flex flex-col gap-4">
              <h3 class="text-2xl font-semibold">{row.title}</h3>
              <ul
                class={
                  row.kind === "short"
                    ? "grid grid-cols-2 gap-5 sm:grid-cols-4"
                    : "grid gap-5 sm:grid-cols-2"
                }
              >
                <For
                  each={videos
                    .filter((video) => video.kind === row.kind)
                    .slice(0, row.kind === "short" ? 4 : undefined)}
                >
                  {(video) => (
                    <li>
                      <VideoCard video={video} />
                    </li>
                  )}
                </For>
              </ul>
            </div>
          )}
        </For>
      </div>
    </section>
  );
}
