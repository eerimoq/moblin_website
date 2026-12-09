import { links } from "../data/links";
import Button from "./Button";
import Icon from "./Icon";
import { t } from "../i18n";

export default function Travels() {
  return (
    <section id="travels" class="pb-24">
      <div class="mx-auto flex max-w-[1120px] flex-col gap-10 px-5 sm:px-8">
        <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-6">
          <div class="flex max-w-[640px] flex-col gap-2.5">
            <span class="font-display text-[15px] font-semibold uppercase tracking-[0.08em] text-leaf">
              {t("Travels")}
            </span>
            <h2 class="text-4xl font-bold sm:text-[46px]">{t("Where streamers have been.")}</h2>
            <p class="text-lg text-muted">
              {t(
                "Places streamers have put on their Moblin Cloud map. Pick a pin to see its videos and images.",
              )}
            </p>
          </div>
          <Button href={links.travels} variant="ghost" class="self-start md:self-auto">
            <Icon name="globe" class="size-[22px]" />
            {t("Open the map")}
          </Button>
        </div>
        <iframe
          src={links.travelsEmbed}
          title={t("Map of streamers' travels")}
          loading="lazy"
          class="aspect-square max-h-[min(70dvh,600px)] w-full rounded-3xl border-[1.5px] border-line bg-card"
        />
      </div>
    </section>
  );
}
