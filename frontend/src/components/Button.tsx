import type { JSX } from "@solidjs/web";

type Props = {
  href: string;
  variant?: "primary" | "ghost" | "live";
  size?: "md" | "sm";
  class?: string;
  children: JSX.Element;
};

const isExternal = (href: string) => /^https?:/.test(href);

export default function Button(props: Props) {
  const variant = () => {
    switch (props.variant) {
      case "ghost":
        return "bg-ghost text-ink border border-ghost-line hover:bg-ghost-hover hover:text-ink";
      case "live":
        return "bg-twitch text-white hover:bg-twitch-bright";
      default:
        return "bg-moss text-white hover:bg-moss-bright";
    }
  };
  const size = () => (props.size === "sm" ? "h-10 px-4 text-[15px]" : "h-12 px-5 text-base");
  return (
    <a
      href={props.href}
      target={isExternal(props.href) ? "_blank" : undefined}
      rel={isExternal(props.href) ? "noopener" : undefined}
      class={[
        "inline-flex items-center justify-center gap-2.5 rounded-xl font-display font-semibold whitespace-nowrap transition-colors",
        variant(),
        size(),
        props.class,
      ]}
    >
      {props.children}
    </a>
  );
}
