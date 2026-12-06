import { For, Show } from "solid-js";
import { asset } from "../asset";
import { downloads } from "../data/downloads";
import { pages } from "../data/links";
import Button from "./Button";
import Icon from "./Icon";
import { t } from "../i18n";

export default function Download() {
  return (
    <section id="download" class="pt-10 pb-24">
      <div class="mx-auto flex max-w-[1120px] flex-col gap-10 px-5 sm:px-8">
        <div class="flex flex-col gap-2.5">
          <span class="font-display text-[15px] font-semibold uppercase tracking-[0.08em] text-leaf">
            {t("Download")}
          </span>
          <h2 class="text-4xl font-bold sm:text-[46px]">{t("Moblin and its companions.")}</h2>
        </div>
        <ul class="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          <For each={downloads}>
            {(d) => (
              <li class="flex flex-col gap-3.5 rounded-3xl border-[1.5px] border-line bg-card p-7">
                <Icon name={d.icon} class="size-7 text-leaf" />
                <h3 class="text-[23px] font-semibold">{d.title}</h3>
                <p class="text-base text-ink-2">{d.text}</p>
                <div class="mt-auto flex flex-col items-start gap-3 pt-1">
                  <Show when={d.guide}>
                    <a
                      href={`${asset(pages.docs)}#guides/${d.guide}`}
                      class="font-bold text-leaf hover:text-leaf-bright"
                    >
                      {t("Guide")} →
                    </a>
                  </Show>
                  <Button href={d.href} size="sm" class="max-w-full">
                    {d.button}
                  </Button>
                </div>
              </li>
            )}
          </For>
        </ul>
      </div>
    </section>
  );
}
