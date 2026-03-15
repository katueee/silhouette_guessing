import { animals, type AnimalDef } from "./animals";

export interface Question {
  id: string;
  category: "animals";
  answer: AnimalDef;
  choices: AnimalDef[];
  difficulty: "easy" | "normal";
}

// 形が似ている動物グループ（ふつう難易度用）
const similarGroups: string[][] = [
  ["dog", "bear"], // 丸い耳
  ["cat", "rabbit"], // 耳が立ってる
  ["chick", "dog"],
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickDistractors(
  answer: AnimalDef,
  count: number,
  difficulty: "easy" | "normal"
): AnimalDef[] {
  const others = animals.filter((a) => a.id !== answer.id);

  if (difficulty === "normal") {
    // 似ている動物を優先的に含める
    const similarIds = similarGroups
      .filter((g) => g.includes(answer.id))
      .flat()
      .filter((id) => id !== answer.id);
    const similar = others.filter((a) => similarIds.includes(a.id));
    const rest = others.filter((a) => !similarIds.includes(a.id));
    const pool = [...shuffle(similar), ...shuffle(rest)];
    return pool.slice(0, count);
  }

  // easy: できるだけ違う形の動物を選ぶ
  const avoidIds = similarGroups
    .filter((g) => g.includes(answer.id))
    .flat()
    .filter((id) => id !== answer.id);
  const dissimilar = others.filter((a) => !avoidIds.includes(a.id));
  const fallback = others.filter((a) => avoidIds.includes(a.id));
  const pool = [...shuffle(dissimilar), ...shuffle(fallback)];
  return pool.slice(0, count);
}

let lastAnswerIds: string[] = [];

export function generateQuestion(difficulty: "easy" | "normal"): Question {
  // 直近と被らないようにする
  const available = animals.filter((a) => !lastAnswerIds.includes(a.id));
  const pool = available.length >= 2 ? available : animals;
  const answer = shuffle(pool)[0];

  lastAnswerIds.push(answer.id);
  if (lastAnswerIds.length > 3) lastAnswerIds.shift();

  const distractors = pickDistractors(answer, 2, difficulty);
  const choices = shuffle([answer, ...distractors]);

  return {
    id: `${Date.now()}-${answer.id}`,
    category: "animals",
    answer,
    choices,
    difficulty,
  };
}
