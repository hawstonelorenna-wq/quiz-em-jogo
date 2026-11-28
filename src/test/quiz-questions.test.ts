import { describe, expect, it } from "vitest";

import {
  DEFAULT_QUESTIONS,
  OPTION_POINTS,
  maxScore,
  totalScore,
} from "@/components/quiz-store";

describe("Quiz questions", () => {
  it("has six questions, each with exactly three options and three point values", () => {
    expect(DEFAULT_QUESTIONS).toHaveLength(6);
    for (const q of DEFAULT_QUESTIONS) {
      expect(q.text.trim().length).toBeGreaterThan(0);
      expect(q.options).toHaveLength(3);
      expect(q.options.every((o) => o.trim().length > 0)).toBe(true);
      expect(q.scores).toEqual(OPTION_POINTS);
    }
  });

  it("uses the requested options for every question", () => {
    expect(DEFAULT_QUESTIONS.map((q) => q.options)).toEqual([
      [
        "Fico feliz e celebro com ele",
        "Fico feliz, mas também sinto certa comparação",
        "Sinto inveja e tenho dificuldade de celebrar",
      ],
      [
        "Procuro ajudar com amor e discrição",
        "Fico em silêncio, mas não ofereço ajuda",
        "Faço comentários ou críticas sobre o erro",
      ],
      [
        "Sim, procuro ouvir e apoiar",
        "Às vezes me aproximo",
        "Geralmente espero que outra pessoa ajude",
      ],
      [
        "Sim, cumpro o que assumo e guardo confidências",
        "Estou aprendendo a ser mais constante",
        "Frequentemente falho com a confiança dos outros",
      ],
      [
        "Sim, reconheço meu erro e peço perdão",
        "Tenho dificuldade, mas procuro dar o primeiro passo",
        "Tenho dificuldade em admitir meus erros",
      ],
      [
        "Sim, procuro incentivar e dar bom exemplo",
        "Às vezes, mas posso ser mais intencional",
        "Ainda não tenho buscado influenciar positivamente",
      ],
    ]);
  });

  it("scores the first option of every question as the full total", () => {
    expect(maxScore(DEFAULT_QUESTIONS)).toBe(12);
    expect(totalScore(DEFAULT_QUESTIONS, [0, 0, 0, 0, 0, 0])).toBe(12);
  });

  it("scores the middle option as one point and the last as zero", () => {
    expect(totalScore(DEFAULT_QUESTIONS, [1, 1, 1, 1, 1, 1])).toBe(6);
    expect(totalScore(DEFAULT_QUESTIONS, [2, 2, 2, 2, 2, 2])).toBe(0);
  });

  it("adds only the points of the options actually chosen", () => {
    expect(totalScore(DEFAULT_QUESTIONS, [0, 1, null, 2, null, 0])).toBe(5);
    expect(totalScore(DEFAULT_QUESTIONS, [])).toBe(0);
  });
});
