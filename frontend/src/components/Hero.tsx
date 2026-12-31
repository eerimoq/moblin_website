import { For } from "solid-js";
import { asset } from "../asset";
import { links } from "../data/links";
import Button from "./Button";
import Icon from "./Icon";
import Mascot from "./Mascot";
import { t } from "../i18n";

type Confetti = {
  shape: string;
  left: string;
  fall: number;
  delay: number;
  sway: number;
  rest: string;
};

const confetti: Confetti[] = [
  {
    shape: "size-[18px] bg-amber",
    left: "53%",
    fall: 13,
    delay: -2,
    sway: 2.6,
    rest: "8%",
  },
  {
    shape: "size-[14px] rounded-full bg-confetti-blue",
    left: "78%",
    fall: 11,
    delay: -7,
    sway: 3.4,
    rest: "4%",
  },
  {
    shape: "h-[26px] w-[12px] bg-confetti-red",
    left: "20%",
    fall: 15,
    delay: -11,
    sway: 2.2,
    rest: "18%",
  },
  {
    shape: "size-4 bg-confetti-purple",
    left: "94%",
    fall: 12,
    delay: -4,
    sway: 3.8,
    rest: "30%",
  },
  {
    shape: "size-[14px] rounded-full bg-amber",
    left: "37%",
    fall: 14,
    delay: -9,
    sway: 3,
    rest: "62%",
  },
  {
    shape: "h-6 w-3 bg-confetti-blue",
    left: "86%",
    fall: 10,
    delay: -1,
    sway: 2.8,
    rest: "70%",
  },
  {
    shape: "size-3 rounded-full bg-confetti-red",
    left: "6%",
    fall: 12,
    delay: -6,
    sway: 3.2,
    rest: "44%",
  },
  {
    shape: "h-5 w-[10px] bg-confetti-purple",
    left: "65%",
    fall: 16,
    delay: -13,
    sway: 2.4,
    rest: "54%",
  },
  {
    shape: "size-[13px] bg-amber",
    left: "100%",
    fall: 11,
    delay: -3,
    sway: 3.6,
    rest: "84%",
  },
  {
    shape: "h-[22px] w-[11px] bg-confetti-blue",
    left: "29%",
    fall: 14,
    delay: -10,
    sway: 2.9,
    rest: "90%",
  },
  {
    shape: "size-[15px] bg-confetti-purple",
    left: "12%",
    fall: 13,
    delay: -8,
    sway: 3.1,
    rest: "12%",
  },
  {
    shape: "h-5 w-[9px] bg-amber",
    left: "45%",
    fall: 15,
    delay: -5,
    sway: 2.5,
    rest: "36%",
  },
  {
    shape: "size-[12px] rounded-full bg-confetti-blue",
    left: "71%",
    fall: 11,
    delay: -12,
    sway: 3.3,
    rest: "50%",
  },
  {
    shape: "h-[24px] w-[12px] bg-confetti-red",
    left: "0%",
    fall: 16,
    delay: -2,
    sway: 2.7,
    rest: "76%",
  },
  {
    shape: "size-[13px] bg-amber",
    left: "59%",
    fall: 12,
    delay: -14,
    sway: 3.5,
    rest: "22%",
  },
  {
    shape: "size-3 rounded-full bg-confetti-purple",
    left: "90%",
    fall: 14,
    delay: -7,
    sway: 2.3,
    rest: "66%",
  },
];

export default function Hero() {
  return (
    <section id="top" class="overflow-hidden">
      <div class="mx-auto grid max-w-[1120px] items-center gap-12 px-5 pt-8 pb-10 sm:px-8 lg:grid-cols-2 lg:pt-12 lg:pb-12">
        <div class="flex flex-col gap-6">
          <span class="font-display text-[13px] font-black uppercase tracking-[0.08em] text-leaf">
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
        <div class="relative mx-auto w-full max-w-[600px] lg:flex lg:flex-col lg:justify-center lg:self-stretch">
          <div
            class="pointer-events-none absolute inset-0 overflow-hidden [container-type:size] lg:-top-18"
            aria-hidden="true"
          >
            <For each={confetti}>
              {(c) => (
                <span
                  class={["confetti", c.shape]}
                  style={{
                    left: c.left,
                    "--fall": `${c.fall}s`,
                    "--delay": `${c.delay}s`,
                    "--sway": `${c.sway}s`,
                    "--rest": c.rest,
                  }}
                />
              )}
            </For>
          </div>
          <div class="relative pt-6 pb-12 pl-10 sm:pl-16 lg:pl-20">
            <img
              src={asset("screenshots/moblin.webp")}
              srcset={`${asset("screenshots/moblin-800.webp")} 800w, ${asset("screenshots/moblin.webp")} 1146w`}
              sizes="(min-width: 1024px) 500px, 90vw"
              alt={t("Moblin streaming with chat, bitrate and controls on screen")}
              class="w-full -rotate-[4deg] drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)]"
              width="1146"
              height="557"
              fetchpriority="high"
            />
            <Mascot
              variant="party"
              sticker
              class="absolute -bottom-1 -left-1 w-[120px] rotate-[8deg] sm:w-[160px] lg:w-[190px]"
            />
          </div>
        </div>
      </div>
      <div class="mx-auto max-w-[1120px] px-5 pb-10 sm:px-8 lg:pb-12">
        <a
          href={links.cloud}
          target="_blank"
          rel="noopener"
          class="group flex flex-col gap-6 rounded-2xl border border-line bg-card p-7 transition-colors hover:border-leaf sm:p-9"
        >
          <div class="flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
            <div class="flex items-center gap-4">
              <img src={asset("logos/logo-cloud-small.png")} alt="" class="h-14 w-auto shrink-0" />
              <div>
                <h2 class="text-2xl font-bold text-ink">{t("Moblin Cloud")}</h2>
                <p class="text-base text-muted">{t("Moblin, beyond the phone.")}</p>
              </div>
            </div>
            <span class="shrink-0 text-lg font-bold text-leaf group-hover:underline">
              {t("Try Moblin Cloud")} →
            </span>
          </div>
          <ul class="grid gap-5 sm:grid-cols-3">
            <li class="flex gap-3">
              <Icon name="location" class="size-7 shrink-0 text-leaf" />
              <div>
                <h3 class="text-lg font-bold text-ink">{t("Travels")}</h3>
                <p class="text-base text-ink-2">
                  {t("A map of the places you streamed from, with clips and pictures.")}
                </p>
              </div>
            </li>
            <li class="flex gap-3">
              <Icon name="remote" class="size-7 shrink-0 text-leaf" />
              <div>
                <h3 class="text-lg font-bold text-ink">{t("Remote control")}</h3>
                <p class="text-base text-ink-2">
                  {t("Let a friend help run your stream from anywhere.")}
                </p>
              </div>
            </li>
            <li class="flex gap-3">
              <Icon name="sparkles" class="size-7 shrink-0 text-leaf" />
              <div>
                <h3 class="text-lg font-bold text-ink">{t("AI apps")}</h3>
                <p class="text-base text-ink-2">
                  {t("Ask Claude, Mistral or another AI app to switch scene or build one.")}
                </p>
              </div>
            </li>
          </ul>
        </a>
      </div>
    </section>
  );
}
