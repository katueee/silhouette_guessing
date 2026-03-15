import { useState, useCallback } from "react";
import { generateQuestion, type Question } from "../data/questions";

export type Screen = "title" | "game";
export type Difficulty = "easy" | "normal";
export type FeedbackState = "none" | "correct" | "wrong";

interface GameState {
  screen: Screen;
  difficulty: Difficulty;
  soundEnabled: boolean;
  question: Question | null;
  feedback: FeedbackState;
  score: number;
  questionCount: number;
}

export function useGame() {
  const [state, setState] = useState<GameState>({
    screen: "title",
    difficulty: "easy",
    soundEnabled: true,
    question: null,
    feedback: "none",
    score: 0,
    questionCount: 0,
  });

  const startGame = useCallback(() => {
    const q = generateQuestion(state.difficulty);
    setState((s) => ({
      ...s,
      screen: "game",
      question: q,
      feedback: "none",
      score: 0,
      questionCount: 0,
    }));
  }, [state.difficulty]);

  const nextQuestion = useCallback(() => {
    const q = generateQuestion(state.difficulty);
    setState((s) => ({
      ...s,
      question: q,
      feedback: "none",
    }));
  }, [state.difficulty]);

  const answerQuestion = useCallback((animalId: string) => {
    setState((s) => {
      if (!s.question || s.feedback !== "none") return s;
      const isCorrect = s.question.answer.id === animalId;
      return {
        ...s,
        feedback: isCorrect ? "correct" : "wrong",
        score: isCorrect ? s.score + 1 : s.score,
        questionCount: isCorrect ? s.questionCount + 1 : s.questionCount,
      };
    });
  }, []);

  const clearFeedback = useCallback(() => {
    setState((s) => ({ ...s, feedback: "none" }));
  }, []);

  const setDifficulty = useCallback((d: Difficulty) => {
    setState((s) => ({ ...s, difficulty: d }));
  }, []);

  const toggleSound = useCallback(() => {
    setState((s) => ({ ...s, soundEnabled: !s.soundEnabled }));
  }, []);

  const goToTitle = useCallback(() => {
    setState((s) => ({ ...s, screen: "title", question: null, feedback: "none" }));
  }, []);

  return {
    ...state,
    startGame,
    nextQuestion,
    answerQuestion,
    clearFeedback,
    setDifficulty,
    toggleSound,
    goToTitle,
  };
}
