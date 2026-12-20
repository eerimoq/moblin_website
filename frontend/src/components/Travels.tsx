import { links } from "../data/links";
import Button from "./Button";
import Icon from "./Icon";
import { t } from "../i18n";

export default function Travels() {
  return (
    <section id="travels" class="pb-12">
      <div class="mx-auto flex max-w-[1120px] flex-col gap-10 px-5 sm:px-8">
        <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-6">
          <div class="flex max-w-[640px] flex-col gap-2.5">
            <span class="font-display text-[13px] font-black uppercase tracking-[0.08em] text-leaf">
              {t("Travels")}
            </span>
            <h2 class="text-3xl font-bold sm:text-4xl">{t("Where streamers have been.")}</h2>
          </div>
          <div class="flex flex-wrap gap-3 self-start md:self-auto">
            <Button href={links.travelsAdd}>
              <Icon name="location" class="size-[22px]" />
              {t("Add me")}
            </Button>
            <Button href={links.travels} variant="ghost">
              <Icon name="globe" class="size-[22px]" />
              {t("Open the map")}
            </Button>
          </div>
        </div>
        <iframe
          src={links.travelsEmbed}
          title={t("Map of streamers' travels")}
          loading="lazy"
          class="aspect-4/3 max-h-[min(70dvh,600px)] w-full rounded-2xl border border-line bg-card"
        />
      </div>
    </section>
  );
}
