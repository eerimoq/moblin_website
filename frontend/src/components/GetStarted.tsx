import { For } from "solid-js";
import { asset } from "../asset";
import { steps } from "../data/features";
import { pages } from "../data/links";
import Mascot from "./Mascot";
import { t, tRich } from "../i18n";

const tilt = ["rotate-[10deg]", "-rotate-[8deg]", "rotate-[12deg]"];

export default function GetStarted() {
  return (
    <section id="get-started" class="bg-band pt-10 pb-12">
      <div class="mx-auto flex max-w-[1120px] flex-col gap-10 px-5 sm:px-8">
        <div class="flex flex-col gap-2.5">
          <span class="font-display text-[13px] font-black uppercase tracking-[0.08em] text-leaf">
            {t("Get started")}
          </span>
          <h2 class="text-3xl font-bold sm:text-4xl">{t("Live in three steps.")}</h2>
        </div>
        <ol class="grid gap-7 md:grid-cols-3 md:gap-6">
          <For each={steps}>
            {(step, i) => (
              <li class="relative flex flex-col gap-3.5 rounded-2xl border border-line bg-card p-7">
                <Mascot
                  variant={step.mascot}
                  class={`absolute -top-7 right-6 w-[66px] ${tilt[i()]}`}
                />
                <span class="flex size-9 items-center justify-center rounded-full bg-moss text-base font-bold text-white">
                  {i() + 1}
                </span>
                <h3 class="text-xl font-bold">{step.title}</h3>
                <p class="text-ink-2">{step.text}</p>
              </li>
            )}
          </For>
        </ol>
        <p class="text-lg text-muted">
          {tRich(
            "Stuck on a setting? The {link} has step-by-step guides and every setting in the app.",
            {
              link: (
                <a href={asset(pages.docs)} class="font-bold text-leaf hover:text-leaf-bright">
                  {t("documentation")}
                </a>
              ),
            },
          )}
        </p>
      </div>
    </section>
  );
}
