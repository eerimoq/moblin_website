import { cardBack } from "../cardArt";

type Props = {
  onOpen?: () => void;
};

export default function CardBack(props: Props) {
  const interactive = () => props.onOpen !== undefined;

  return (
    <div
      class={["tcard tcard-back", { "tcard-button": interactive() }]}
      role={interactive() ? "button" : "img"}
      tabindex={interactive() ? 0 : undefined}
      aria-label="Card back"
      innerHTML={cardBack()}
      onClick={() => props.onOpen?.()}
      onKeyDown={(e) => {
        if (interactive() && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          props.onOpen?.();
        }
      }}
    />
  );
}
