import { useEffect, useState } from "react";

export type Question = {
  text: string;
  options: string[];
  scores: number[];
};

const KEY = "quiz-questions-v2";

export const OPTION_COUNT = 3;
/** Points earned for the 1st, 2nd and 3rd option of a question. */
export const OPTION_POINTS = [2, 1, 0];

export const DEFAULT_QUESTIONS: Question[] = [
  {
    text: "Quando um irmão recebe uma oportunidade que eu desejava, fico feliz ou sinto inveja?",
    options: [
      "Fico feliz e celebro com ele",
      "Fico feliz, mas também sinto certa comparação",
      "Sinto inveja e tenho dificuldade de celebrar",
    ],
    scores: [2, 1, 0],
  },
  {
    text: "Quando um integrante erra durante o louvor, procuro ajudá-lo ou faço comentários sobre ele?",
    options: [
      "Procuro ajudar com amor e discrição",
      "Fico em silêncio, mas não ofereço ajuda",
      "Faço comentários ou críticas sobre o erro",
    ],
    scores: [2, 1, 0],
  },
  {
    text: "Quando percebo que alguém está desanimado, procuro me aproximar?",
    options: [
      "Sim, procuro ouvir e apoiar",
      "Às vezes me aproximo",
      "Geralmente espero que outra pessoa ajude",
    ],
    scores: [2, 1, 0],
  },
  {
    text: "Sou uma pessoa confiável para meus companheiros de ministério?",
    options: [
      "Sim, cumpro o que assumo e guardo confidências",
      "Estou aprendendo a ser mais constante",
      "Frequentemente falho com a confiança dos outros",
    ],
    scores: [2, 1, 0],
  },
  {
    text: "Tenho facilidade para pedir perdão?",
    options: [
      "Sim, reconheço meu erro e peço perdão",
      "Tenho dificuldade, mas procuro dar o primeiro passo",
      "Tenho dificuldade em admitir meus erros",
    ],
    scores: [2, 1, 0],
  },
  {
    text: "Minha amizade aproxima as pessoas de Deus?",
    options: [
      "Sim, procuro incentivar e dar bom exemplo",
      "Às vezes, mas posso ser mais intencional",
      "Ainda não tenho buscado influenciar positivamente",
    ],
    scores: [2, 1, 0],
  },
];

/** Keeps stored data usable: exactly three options and three point values per question. */
function normalize(raw: unknown): Question[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const out: Question[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") return null;
    const q = item as Partial<Question>;
    if (typeof q.text !== "string") return null;
    if (!Array.isArray(q.options) || q.options.length !== OPTION_COUNT) return null;
    const options = q.options.map((o) => (typeof o === "string" ? o : ""));
    const scores =
      Array.isArray(q.scores) && q.scores.length === OPTION_COUNT
        ? q.scores.map((s) => (typeof s === "number" && Number.isFinite(s) ? s : 0))
        : [...OPTION_POINTS];
    out.push({ text: q.text, options, scores });
  }
  return out;
}

export function loadQuestions(): Question[] {
  if (typeof window === "undefined") return DEFAULT_QUESTIONS;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = normalize(JSON.parse(raw));
      if (parsed) return parsed;
    }
  } catch {}
  return DEFAULT_QUESTIONS;
}

export function saveQuestions(q: Question[]) {
  localStorage.setItem(KEY, JSON.stringify(q));
}

export function useQuestions() {
  const [questions, setQuestions] = useState<Question[]>(DEFAULT_QUESTIONS);
  useEffect(() => setQuestions(loadQuestions()), []);
  return [questions, setQuestions] as const;
}

/** Highest total a player can reach: best option of every question. */
export function maxScore(questions: Question[]) {
  return questions.reduce((sum, q) => sum + Math.max(0, ...q.scores), 0);
}

/** Total of the answers given so far; unanswered questions add nothing. */
export function totalScore(questions: Question[], answers: (number | null)[]) {
  return answers.reduce<number>((sum, answer, qi) => {
    const q = questions[qi];
    if (!q || answer === null || answer < 0 || answer >= q.scores.length) return sum;
    const points = q.scores[answer];
    return sum + (typeof points === "number" ? points : 0);
  }, 0);
}
