import data from "./settings.json";

export type SettingItem = {
  type: "page" | "setting" | "toggle" | "picker" | "variable" | "note" | "button";
  label: string;
  page?: string;
  options?: string[];
  default?: string;
  range?: string;
  description?: string;
  only?: string;
  group?: number;
};

export type SettingsSection = {
  header: string | null;
  footer: string | null;
  items: SettingItem[];
};

export type SettingsPage = {
  id: string;
  title: string;
  path: string[];
  parent: string | null;
  sections: SettingsSection[];
};

export const settings = data as { commit: string; date: string; pages: SettingsPage[] };

export const settingsPages = new Map(settings.pages.map((page) => [page.id, page]));

export const rootPage = settings.pages[0];

export function childPages(page: SettingsPage): SettingsPage[] {
  const seen = new Set<string>();
  const children: SettingsPage[] = [];
  for (const section of page.sections) {
    for (const item of section.items) {
      const child = item.page ? settingsPages.get(item.page) : undefined;
      if (child && child.parent === page.id && !seen.has(child.id)) {
        seen.add(child.id);
        children.push(child);
      }
    }
  }
  return children;
}

export function ancestors(page: SettingsPage): SettingsPage[] {
  const result: SettingsPage[] = [];
  let current = page.parent ? settingsPages.get(page.parent) : undefined;
  while (current) {
    result.unshift(current);
    current = current.parent ? settingsPages.get(current.parent) : undefined;
  }
  return result;
}

export function settingCount(page: SettingsPage): number {
  let count = 0;
  for (const section of page.sections) {
    count += section.items.filter((item) => item.type !== "note" && item.type !== "page").length;
  }
  for (const child of childPages(page)) {
    count += settingCount(child);
  }
  return count;
}

const pagesByParent = new Map<string, SettingsPage[]>();
for (const page of settings.pages) {
  if (page.parent) {
    pagesByParent.set(page.parent, [...(pagesByParent.get(page.parent) ?? []), page]);
  }
}

export function splitSettingsPaths(
  text: string,
): (string | { text: string; page: SettingsPage })[] {
  const parts: (string | { text: string; page: SettingsPage })[] = [];
  const root = `${rootPage.title} → `;
  let rest = text;
  for (let start = rest.indexOf(root); start !== -1; start = rest.indexOf(root)) {
    let page = rootPage;
    let end = start + rootPage.title.length;
    for (;;) {
      const tail = rest.slice(end);
      if (!tail.startsWith(" → ")) {
        break;
      }
      const segment = tail.slice(3);
      const own = /^<your ([^>]+)>/.exec(segment);
      const children = pagesByParent.get(page.id) ?? [];
      const child = own
        ? children.find((child) => ` ${own[1]}`.endsWith(` ${child.title.toLowerCase()}`))
        : children
            .filter(
              (child) =>
                segment.startsWith(child.title) &&
                !/[\p{L}\p{N}]/u.test(segment[child.title.length] ?? ""),
            )
            .sort((a, b) => b.title.length - a.title.length)[0];
      if (!child) {
        break;
      }
      page = child;
      end += 3 + (own ? own[0].length : child.title.length);
    }
    if (page === rootPage) {
      parts.push(rest.slice(0, end));
    } else {
      parts.push(rest.slice(0, start), { text: rest.slice(start, end), page });
    }
    rest = rest.slice(end);
  }
  parts.push(rest);
  return parts;
}
