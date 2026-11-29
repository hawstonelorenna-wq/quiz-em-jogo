import { useEffect, useState } from "react";

export type Question = {
  text: string;
  options: string[];
  marks: string[];
};

const KEY = "quiz-questions-v2";

export const OPTION_COUNT = 3;
/** Evaluation shown for the 1st, 2nd and 3rd option of every question. */
export const OPTION_MARKS = ["❤️", "🤔", "⚠️"];

export const RESULT_GROUPS = [
  { title: "Sou amigo Verdadeiro", mark: "❤️" },
  { title: "Preciso melhorar", mark: "🤔" },
  { title: "Preciso Mudar", mark: "⚠️" },
];

export type PlayerResult = {
  name: string;
  groups: number[];
};

/** Groups follow option positions, independently of editable option emojis. */
export function majorityGroups(answers: (number | null)[]): number[] {
  const counts = Array.from({ length: OPTION_COUNT }, (_, option) =>
    answers.filter((answer) => answer === option).length,
  );
  const maximum = Math.max(...counts);
  if (maximum === 0) return [];
  const winners = counts.flatMap((count, option) => count === maximum ? [option] : []);
  return winners.length > 1 ? [1] : winners;
}

export const MARK_LEGEND: { mark: string; label: string }[] = [
  { mark: "❤️", label: "postura que edifica" },
  { mark: "🤔", label: "em crescimento" },
  { mark: "⚠️", label: "vale refletir" },
];

const MARK_NOTES: Record<string, { title: string; note: string }> = {
  "❤️": { title: "Muito bem!", note: "Sua resposta mostra uma postura que edifica." },
  "🤔": { title: "Bom caminho!", note: "Há boa vontade — e ainda dá para crescer." },
  "⚠️": { title: "Vale refletir.", note: "Que esta resposta incentive sua caminhada." },
};

export const DEFAULT_QUESTIONS: Question[] = [
  {
    text: "Quando um irmão recebe uma oportunidade que eu desejava, fico feliz ou sinto inveja?",
    options: [
      "Fico feliz e celebro com ele",
      "Fico feliz, mas também sinto certa comparação",
      "Sinto inveja e tenho dificuldade de celebrar",
    ],
    marks: [...OPTION_MARKS],
  },
  {
    text: "Quando um integrante erra durante o louvor, procuro ajudá-lo ou faço comentários sobre ele?",
    options: [
      "Procuro ajudar com amor e discrição",
      "Fico em silêncio, mas não ofereço ajuda",
      "Faço comentários ou críticas sobre o erro",
    ],
    marks: [...OPTION_MARKS],
  },
  {
    text: "Quando percebo que alguém está desanimado, procuro me aproximar?",
    options: [
      "Sim, procuro ouvir e apoiar",
      "Às vezes me aproximo",
      "Geralmente espero que outra pessoa ajude",
    ],
    marks: [...OPTION_MARKS],
  },
  {
    text: "Sou uma pessoa confiável para meus companheiros de ministério?",
    options: [
      "Sim, cumpro o que assumo e guardo confidências",
      "Estou aprendendo a ser mais constante",
      "Frequentemente falho com a confiança dos outros",
    ],
    marks: [...OPTION_MARKS],
  },
  {
    text: "Tenho facilidade para pedir perdão?",
    options: [
      "Sim, reconheço meu erro e peço perdão",
      "Tenho dificuldade, mas procuro dar o primeiro passo",
      "Tenho dificuldade em admitir meus erros",
    ],
    marks: [...OPTION_MARKS],
  },
  {
    text: "Minha amizade aproxima as pessoas de Deus?",
    options: [
      "Sim, procuro incentivar e dar bom exemplo",
      "Às vezes, mas posso ser mais intencional",
      "Ainda não tenho buscado influenciar positivamente",
    ],
    marks: [...OPTION_MARKS],
  },
];

/** Keeps stored data usable: exactly three options and three marks per question. */
function normalize(raw: unknown): Question[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const out: Question[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") return null;
    const q = item as Partial<Question>;
    if (typeof q.text !== "string") return null;
    if (!Array.isArray(q.options) || q.options.length !== OPTION_COUNT) return null;
    const options = q.options.map((o) => (typeof o === "string" ? o : ""));
    const marks =
      Array.isArray(q.marks) && q.marks.length === OPTION_COUNT && q.marks.every((m) => typeof m === "string" && m.length > 0)
        ? q.marks.map((m) => (m === "❗" ? "⚠️" : m))
        : [...OPTION_MARKS];
    out.push({ text: q.text, options, marks });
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

/** The mark shown for each answer given so far; null when the question is still unanswered. */
export function answerMarks(questions: Question[], answers: (number | null)[]) {
  return answers.map((answer, qi) => {
    const q = questions[qi];
    if (!q || answer === null || answer < 0 || answer >= q.marks.length) return null;
    return q.marks[answer] ?? null;
  });
}

/** Short reflection shown right after a choice, keyed by the emoji of that option. */
export function markNote(mark: string, index: number) {
  const byMark = MARK_NOTES[mark];
  if (byMark) return byMark;
  return MARK_NOTES[OPTION_MARKS[index] ?? ""] ?? MARK_NOTES["🤔"]!;
}

/** Message for the final summary, based on how many answers earned the first option's mark. */
export function resultMessage(marks: (string | null)[]) {
  const answered = marks.filter((m): m is string => Boolean(m));
  const best = answered.filter((m) => m === OPTION_MARKS[0]).length;
  const total = answered.length;
  if (total > 0 && best === total) return "Perfeito! Seu jeito de servir edifica a todos.";
  if (total > 0 && best * 2 >= total) return "Mandou bem! Há boa vontade e ainda há o que crescer.";
  return "Vale refletir! Que este resultado incentive sua caminhada.";
}
