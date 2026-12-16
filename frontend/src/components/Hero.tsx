import { For } from "solid-js";
import { asset } from "../asset";
import { links, platforms } from "../data/links";
import Button from "./Button";
import BrandIcon from "./BrandIcon";
import Icon from "./Icon";
import Mascot from "./Mascot";
import { t } from "../i18n";

export default function Hero() {
  return (
    <section id="top" class="overflow-hidden">
      <div class="mx-auto grid max-w-[1120px] items-center gap-12 px-5 pt-8 pb-10 sm:px-8 lg:grid-cols-2 lg:pt-12 lg:pb-12">
        <div class="flex flex-col gap-6">
          <span class="font-display text-[13px] font-bold uppercase tracking-[0.08em] text-leaf">
            {t("Free · Open source · iPhone, iPad and Mac")}
          </span>
          <h1 class="text-[40px] leading-[1.08] font-bold text-balance sm:text-[52px] lg:text-[60px]">
            {t("Stream IRL straight from your iPhone.")}
          </h1>
          <p class="max-w-[520px] text-lg leading-normal text-ink-2 text-pretty sm:text-xl">
            {t(
              "Moblin is a free app for going live on Twitch, YouTube, Kick and more. Chat on your " +
                "screen and bonding for bad signal.",
            )}
          </p>
          <div class="mt-1 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <a href={links.appStore} target="_blank" rel="noopener" class="shrink-0">
              <img
                src={asset("badges/app-store.svg")}
                alt={t("Download on the App Store")}
                class="h-14 w-auto"
              />
            </a>
            <Button href={links.discord} variant="ghost" class="h-14">
              <Icon name="discord" class="size-[22px]" />
              {t("Join our Discord")}
            </Button>
          </div>
        </div>
        <div class="relative mx-auto w-full max-w-[600px]">
          <img
            src={asset("screenshots/moblin.webp")}
            srcset={`${asset("screenshots/moblin-800.webp")} 800w, ${asset("screenshots/moblin.webp")} 1146w`}
            sizes="(min-width: 1024px) 500px, 90vw"
            alt={t("Moblin streaming with chat, bitrate and controls on screen")}
            class="w-full drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
            width="1146"
            height="557"
            fetchpriority="high"
          />
          <Mascot
            variant="default"
            class="absolute -bottom-6 -left-2 w-14 drop-shadow-[0_8px_16px_rgba(0,0,0,0.35)] sm:-bottom-12 sm:-left-8 sm:w-24"
          />
        </div>
      </div>
      <div class="mx-auto flex max-w-[1120px] flex-wrap items-center gap-3 px-5 pb-10 sm:px-8 lg:pb-12">
        <span class="mr-1 text-[15px] font-bold text-muted">{t("Goes live on")}</span>
        <For each={platforms}>
          {(p) => (
            <span class="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-card pr-4 pl-2.5 text-[15px] font-bold text-ink-3">
              <BrandIcon name={p.icon} class="size-5" />
              {p.name}
            </span>
          )}
        </For>
        <span class="ml-1 text-[15px] text-muted">
          {t("and anything that speaks RTMP or SRT.")}
        </span>
      </div>
    </section>
  );
}
