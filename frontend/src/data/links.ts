import { t } from "../i18n";

declare global {
  interface Window {
    config: { backendUrl: string; cloudUrl?: string };
  }
}

const cloud = window.config.cloudUrl ?? "https://cloud.moblin.app/";

export const links = {
  api: window.config.backendUrl,
  cloud,
  travels: `${cloud}travels/`,
  travelsEmbed: `${cloud}travels/embed/`,
  appStore: "https://apps.apple.com/app/id6466745933",
  testFlight: "https://testflight.apple.com/join/PDpxEaGh",
  macRelease: "https://github.com/eerimoq/moblin/releases/latest",
  moblinkAndroid: "https://play.google.com/store/apps/details?id=com.eerimoq.moblink",
  mobcamRelease: "https://github.com/eerimoq/mobcam/releases/latest",
  discord: "https://discord.gg/kh3KMng4JV",
  github: "https://github.com/eerimoq/moblin",
  chatBotHelp: "https://github.com/eerimoq/moblin/blob/main/docs/chat-bot-help.md",
  appPrivacyPolicy: "https://eerimoq.github.io/moblin/privacy-policy/en.html",
  sponsor: "https://github.com/sponsors/eerimoq",
  shop: "https://shop.moblin.app",
  paypal: "https://paypal.me/MoblinIRL?country.x=SE&locale.x=en_US",
  twitch: "https://www.twitch.tv/eerimoq",
  youtube: "https://www.youtube.com/@erimo144",
} as const;

/** Section links, anchored to the home page so they work from every page. */
export const navItems = [
  { label: t("Get started"), href: "/#get-started" },
  { label: t("Streamers"), href: "/#streamers" },
  { label: t("Videos"), href: "/#videos" },
  { label: t("Donate"), href: "/#donate" },
  { label: t("Merch"), href: links.shop },
  { label: t("Docs"), href: "/docs/" },
] as const;

/** Pages other than the home page, relative to the site root. */
export const pages = {
  chatBot: "/chat-bot/",
  docs: "/docs/",
  cards: "/cards/",
  privacy: "/privacy/",
} as const;

export const platforms = [
  { name: "Twitch", icon: "twitch" },
  { name: "YouTube", icon: "youtube" },
  { name: "Kick", icon: "kick" },
  { name: "Facebook", icon: "facebook" },
  { name: "OBS Studio", icon: "obs" },
] as const;
