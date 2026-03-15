import { type AnimalDef, renderAnimalSvg } from "../data/animals";
import styles from "./AnimalCard.module.css";

interface Props {
  animal: AnimalDef;
  mode: "color" | "silhouette";
  size?: number;
  onClick?: () => void;
  disabled?: boolean;
  highlight?: "correct" | "wrong" | null;
}

export function AnimalCard({ animal, mode, size = 120, onClick, disabled, highlight }: Props) {
  const svgContent = renderAnimalSvg(animal, mode);

  const cardClass = [
    styles.card,
    mode === "silhouette" ? styles.silhouette : styles.color,
    highlight === "correct" ? styles.correct : "",
    highlight === "wrong" ? styles.wrong : "",
    disabled ? styles.disabled : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      className={cardClass}
      onClick={onClick}
      disabled={disabled}
      aria-label={mode === "color" ? animal.name : "シルエット"}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 200 200"
        width={size * 0.75}
        height={size * 0.75}
        dangerouslySetInnerHTML={{ __html: svgContent }}
      />
      {mode === "color" && <span className={styles.name}>{animal.name}</span>}
    </button>
  );
}
