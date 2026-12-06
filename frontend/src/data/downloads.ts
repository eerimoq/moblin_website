import { t } from "../i18n";
import type { IconName } from "../components/Icon";
import { links } from "./links";

export type Download = {
  icon: IconName;
  title: string;
  text: string;
  button: string;
  href: string;
  guide?: string;
};

export const downloads: Download[] = [
  {
    icon: "phone",
    title: t("Moblin for iPhone and iPad"),
    text: t("The streaming app, free on the App Store."),
    button: t("App Store"),
    href: links.appStore,
    guide: "getting-started",
  },
  {
    icon: "laptop",
    title: t("Moblin for Mac"),
    text: t("The same app on your Mac. Download the installer from GitHub and open it."),
    button: t("Download for Mac"),
    href: links.macRelease,
  },
  {
    icon: "moblink",
    title: t("Moblink for Android"),
    text: t("Turns a spare Android phone into an extra bonding connection for Moblin."),
    button: t("Google Play"),
    href: links.moblinkAndroid,
    guide: "bonding",
  },
  {
    icon: "obs",
    title: t("Mobcam OBS plugin"),
    text: t("Your phone as a camera in OBS Studio over a USB cable. For macOS, Windows and Linux."),
    button: t("Download plugin"),
    href: links.mobcamRelease,
    guide: "mobcam",
  },
];
