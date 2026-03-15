import type { Difficulty } from "../hooks/useGame";
import { renderAnimalSvg, animals } from "../data/animals";
import styles from "./TitleScreen.module.css";

interface Props {
  difficulty: Difficulty;
  soundEnabled: boolean;
  onStart: () => void;
  onDifficultyChange: (d: Difficulty) => void;
  onToggleSound: () => void;
}

export function TitleScreen({
  difficulty,
  soundEnabled,
  onStart,
  onDifficultyChange,
  onToggleSound,
}: Props) {
  // タイトル画面に飾る動物
  const deco = [animals[0], animals[2], animals[4]]; // 犬、うさぎ、ひよこ

  return (
    <div className={styles.container}>
      <div className={styles.decoRow}>
        {deco.map((a) => (
          <svg
            key={a.id}
            viewBox="0 0 200 200"
            className={styles.decoAnimal}
            dangerouslySetInnerHTML={{ __html: renderAnimalSvg(a, "color") }}
          />
        ))}
      </div>

      <h1 className={styles.title}>
        かげあて
        <br />
        クイズ
      </h1>

      <p className={styles.subtitle}>かげをみて えらぼう！</p>

      <button className={styles.startButton} onClick={onStart}>
        はじめる
      </button>

      <div className={styles.settings}>
        <div className={styles.difficultyToggle}>
          <button
            className={`${styles.diffBtn} ${difficulty === "easy" ? styles.active : ""}`}
            onClick={() => onDifficultyChange("easy")}
          >
            かんたん
          </button>
          <button
            className={`${styles.diffBtn} ${difficulty === "normal" ? styles.active : ""}`}
            onClick={() => onDifficultyChange("normal")}
          >
            ふつう
          </button>
        </div>

        <button className={styles.soundBtn} onClick={onToggleSound}>
          {soundEnabled ? "🔊 おとON" : "🔇 おとOFF"}
        </button>
      </div>
    </div>
  );
}
