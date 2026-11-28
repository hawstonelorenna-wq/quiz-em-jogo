import { useEffect, useState } from "react";

export type Question = { text: string; options: string[]; correct: number };

const KEY = "quiz-questions-v1";

export const DEFAULT_QUESTIONS: Question[] = [
  { text: "Qual é a capital do Brasil?", options: ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador"], correct: 2 },
  { text: "Quantos planetas há no Sistema Solar?", options: ["7", "8", "9", "10"], correct: 1 },
  { text: "Quem pintou a Mona Lisa?", options: ["Van Gogh", "Picasso", "Michelangelo", "Leonardo da Vinci"], correct: 3 },
  { text: "Qual é o maior oceano da Terra?", options: ["Pacífico", "Atlântico", "Índico", "Ártico"], correct: 0 },
  { text: "Qual é o símbolo químico da água?", options: ["O2", "H2O", "CO2", "HO"], correct: 1 },
  { text: "Em que ano o Brasil foi descoberto?", options: ["1492", "1500", "1822", "1889"], correct: 1 },
];

export function loadQuestions(): Question[] {
  if (typeof window === "undefined") return DEFAULT_QUESTIONS;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as Question[];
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
