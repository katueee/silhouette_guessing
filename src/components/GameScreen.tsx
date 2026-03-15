import { useState, useEffect, useCallback } from "react";
import type { Question } from "../data/questions";
import type { FeedbackState } from "../hooks/useGame";
import { AnimalCard } from "./AnimalCard";
import { renderAnimalSvg } from "../data/animals";
import { playCorrectSound, playWrongSound, playTapSound } from "../utils/sound";
import styles from "./GameScreen.module.css";

interface Props {
  question: Question;
  feedback: FeedbackState;
  score: number;
  questionCount: number;
  soundEnabled: boolean;
  onAnswer: (animalId: string) => void;
  onNext: () => void;
  onClearFeedback: () => void;
  onGoToTitle: () => void;
}

export function GameScreen({
  question,
  feedback,
  score,
  questionCount,
  soundEnabled,
  onAnswer,
  onNext,
  onClearFeedback,
  onGoToTitle,
}: Props) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showStars, setShowStars] = useState(false);

  // 新しい問題が来たらリセット
  useEffect(() => {
    setSelectedId(null);
    setShowStars(false);
  }, [question.id]);

  const handleChoice = useCallback(
    (animalId: string) => {
      if (feedback !== "none") return;
      if (soundEnabled) playTapSound();
      setSelectedId(animalId);
      onAnswer(animalId);
    },
    [feedback, soundEnabled, onAnswer]
  );

  // フィードバック時の音
  useEffect(() => {
    if (feedback === "correct" && soundEnabled) {
      playCorrectSound();
      setShowStars(true);
    }
    if (feedback === "wrong" && soundEnabled) {
      playWrongSound();
    }
  }, [feedback, soundEnabled]);

  // 不正解時、1.2秒後にフィードバック解除
  useEffect(() => {
    if (feedback === "wrong") {
      const t = setTimeout(() => {
        onClearFeedback();
        setSelectedId(null);
      }, 1200);
      return () => clearTimeout(t);
    }
  }, [feedback, onClearFeedback]);

  const silhouetteSvg = renderAnimalSvg(question.answer, "silhouette");

  return (
    <div className={styles.container}>
      {/* ヘッダー */}
      <div className={styles.header}>
        <button className={styles.homeBtn} onClick={onGoToTitle}>
          ← もどる
        </button>
        {questionCount > 0 && (
          <span className={styles.score}>
            ⭐ {score} / {questionCount}
          </span>
        )}
      </div>

      {/* 案内テキスト */}
      <p className={styles.prompt}>このかげは だれかな？</p>

      {/* シルエット */}
      <div className={styles.silhouetteArea}>
        <svg
          viewBox="0 0 200 200"
          className={styles.silhouetteSvg}
          dangerouslySetInnerHTML={{ __html: silhouetteSvg }}
        />
        {/* 正解時のキラキラ */}
        {showStars && (
          <div className={styles.stars}>
            {[...Array(6)].map((_, i) => (
              <span key={i} className={styles.star} style={{ animationDelay: `${i * 0.1}s` }}>
                ✨
              </span>
            ))}
          </div>
        )}
      </div>

      {/* 正解フィードバック */}
      {feedback === "correct" && (
        <div className={styles.feedbackCorrect}>
          <div className={styles.feedbackEmoji}>🎉</div>
          <p className={styles.feedbackText}>せいかい！</p>
          <p className={styles.feedbackAnimal}>
            {question.answer.emoji} {question.answer.name} だよ！
          </p>
          <button className={styles.nextBtn} onClick={onNext}>
            つぎへ →
          </button>
        </div>
      )}

      {/* 不正解フィードバック */}
      {feedback === "wrong" && (
        <div className={styles.feedbackWrong}>
          <p className={styles.feedbackTextWrong}>おしい！ もういちど！</p>
        </div>
      )}

      {/* 選択肢 */}
      <div className={styles.choices}>
        {question.choices.map((animal) => {
          let highlight: "correct" | "wrong" | null = null;
          if (selectedId === animal.id) {
            if (feedback === "correct") highlight = "correct";
            if (feedback === "wrong") highlight = "wrong";
          }
          return (
            <AnimalCard
              key={animal.id}
              animal={animal}
              mode="color"
              size={100}
              onClick={() => handleChoice(animal.id)}
              disabled={feedback === "correct"}
              highlight={highlight}
            />
          );
        })}
      </div>
    </div>
  );
}
