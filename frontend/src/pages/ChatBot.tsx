import { createMemo, createSignal, For, Show } from "solid-js";
import CopyButton from "../components/CopyButton";
import Footer from "../components/Footer";
import Icon from "../components/Icon";
import Mascot from "../components/Mascot";
import Nav from "../components/Nav";
import { commandGroups } from "../data/chatBot";
import { links } from "../data/links";
import { t, tRich } from "../i18n";

function Command(props: { text: string }) {
  return (
    <span class="flex items-start gap-2">
      <code class="font-mono text-[15px] font-semibold text-ink">{props.text}</code>
      <CopyButton text={props.text} />
    </span>
  );
}

function FilterBox(props: { query: string; onInput: (query: string) => void }) {
  return (
    <label class="relative flex w-full items-center">
      <span class="sr-only">{t("Filter commands")}</span>
      <Icon name="search" class="pointer-events-none absolute left-4 size-5 text-muted" />
      <input
        type="text"
        enterkeyhint="search"
        value={props.query}
        onInput={(event) => props.onInput(event.currentTarget.value)}
        placeholder={t("Filter commands")}
        autocomplete="off"
        autocapitalize="off"
        spellcheck="false"
        class="h-14 w-full rounded-2xl border border-line bg-card pr-14 pl-12 text-[17px] text-ink placeholder:text-muted focus:border-leaf focus:outline-none"
      />
      <Show when={props.query}>
        <button
          type="button"
          class="absolute right-2 flex size-10 items-center justify-center rounded-xl text-muted hover:bg-ghost hover:text-ink"
          aria-label={t("Clear search")}
          onClick={() => props.onInput("")}
        >
          <Icon name="close" class="size-5" />
        </button>
      </Show>
    </label>
  );
}

export default function ChatBot() {
  const [query, setQuery] = createSignal("");
  const groups = createMemo(() => {
    const words = query().toLowerCase().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      return commandGroups;
    }
    return commandGroups
      .map((group) => ({
        ...group,
        commands: group.commands.filter((c) => {
          const haystack = `${group.title} ${c.command} ${c.text}`.toLowerCase();
          return words.every((word) => haystack.includes(word));
        }),
      }))
      .filter((group) => group.commands.length > 0);
  });
  return (
    <>
      <Nav />
      <main>
        <section class="mx-auto flex max-w-[1120px] flex-col gap-6 px-5 pt-12 pb-10 sm:px-8 lg:pt-18">
          <div class="flex items-start justify-between gap-6">
            <div class="flex max-w-[640px] flex-col gap-4">
              <span class="font-display text-[13px] font-black uppercase tracking-[0.08em] text-leaf">
                {t("Chat bot")}
              </span>
              <h1 class="text-[40px] leading-[1.05] font-bold text-balance sm:text-6xl">
                {t("Let chat run the show.")}
              </h1>
              <p class="text-lg text-ink-2 text-pretty sm:text-[21px]">
                {t(
                  "Viewers type commands in Twitch, YouTube or Kick chat and Moblin does the rest. " +
                    "Turn the bot on under Settings, Chat, Bot, and pick who may use each command: " +
                    "moderators, subscribers or everyone. You can always use them all.",
                )}
              </p>
              <p class="text-[15px] text-muted">
                {tRich(
                  "Replace placeholders like {placeholder} with your own text, in quotes when a " +
                    "name has spaces. Parts in square brackets are optional. Moblin only replies " +
                    "in Twitch and Kick chat.",
                  { placeholder: <code class="text-ink-2">&lt;name&gt;</code> },
                )}
              </p>
            </div>
            <Mascot
              variant="looking"
              class="hidden w-[150px] shrink-0 -rotate-[6deg] sm:block lg:w-[190px]"
            />
          </div>
        </section>

        <section class="bg-band py-10 lg:py-12">
          <div class="mx-auto flex max-w-[1120px] flex-col gap-6 px-5 sm:px-8">
            <FilterBox query={query()} onInput={setQuery} />
            <Show when={groups().length === 0}>
              <p class="text-ink-2" role="status">
                {t("No results for “{query}”", { query: query().trim() })}
              </p>
            </Show>
            <For each={groups()}>
              {(group) => (
                <div class="flex flex-col gap-4 rounded-2xl border border-line bg-card p-5 sm:p-6">
                  <h2 class="text-[23px] font-semibold">{group.title}</h2>
                  <Show
                    when={!group.compact}
                    fallback={
                      <ul class="flex flex-wrap gap-x-8 gap-y-2">
                        <For each={group.commands}>
                          {(c) => (
                            <li>
                              <Command text={c.command} />
                            </li>
                          )}
                        </For>
                      </ul>
                    }
                  >
                    <table class="w-full border-collapse text-base">
                      <thead class="sr-only">
                        <tr>
                          <th scope="col">{t("Command")}</th>
                          <th scope="col">{t("Description")}</th>
                        </tr>
                      </thead>
                      <tbody>
                        <For each={group.commands}>
                          {(c) => (
                            <tr class="block border-t border-line py-3 first:border-t-0 first:pt-0 last:pb-0 sm:table-row sm:py-0 sm:[&:first-child>td]:pt-0 sm:[&:last-child>td]:pb-0">
                              <td class="block pb-1 align-top break-words sm:table-cell sm:w-1/2 sm:py-3 sm:pr-6">
                                <Command text={c.command} />
                              </td>
                              <td class="block align-top text-ink-2 sm:table-cell sm:py-3">
                                {c.text}
                              </td>
                            </tr>
                          )}
                        </For>
                      </tbody>
                    </table>
                  </Show>
                  <Show when={group.footer}>
                    <p class="text-[15px] text-muted">{group.footer}</p>
                  </Show>
                </div>
              )}
            </For>
          </div>
        </section>

        <section class="mx-auto max-w-[1120px] px-5 py-12 sm:px-8">
          <p class="text-[15px] text-muted">
            {tRich("Something missing? Ask on {discord}.", {
              discord: (
                <a
                  href={links.discord}
                  target="_blank"
                  rel="noopener"
                  class="text-leaf hover:text-leaf-bright"
                >
                  Discord
                </a>
              ),
            })}
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
