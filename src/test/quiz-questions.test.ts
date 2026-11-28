import { describe, expect, it } from "vitest";

import {
  DEFAULT_QUESTIONS,
  OPTION_MARKS,
  answerMarks,
  markNote,
  resultMessage,
} from "@/components/quiz-store";

describe("Quiz questions", () => {
  it("has six questions, each with exactly three options and three marks", () => {
    expect(DEFAULT_QUESTIONS).toHaveLength(6);
    for (const q of DEFAULT_QUESTIONS) {
      expect(q.text.trim().length).toBeGreaterThan(0);
      expect(q.options).toHaveLength(3);
      expect(q.options.every((o) => o.trim().length > 0)).toBe(true);
      expect(q.marks).toEqual(OPTION_MARKS);
    }
  });

  it("maps the first option to a heart, the second to a thinking face and the third to a warning sign", () => {
    expect(OPTION_MARKS).toEqual(["❤️", "🤔", "⚠️"]);
    expect(DEFAULT_QUESTIONS.map((q) => q.marks)).toEqual([
      OPTION_MARKS,
      OPTION_MARKS,
      OPTION_MARKS,
      OPTION_MARKS,
      OPTION_MARKS,
      OPTION_MARKS,
    ]);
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

  it("turns the chosen options into the matching emojis, leaving unanswered questions empty", () => {
    expect(answerMarks(DEFAULT_QUESTIONS, [0, 1, null, 2, null, 0])).toEqual([
      "❤️",
      "🤔",
      null,
      "⚠️",
      null,
      "❤️",
    ]);
    expect(answerMarks(DEFAULT_QUESTIONS, [])).toEqual([]);
  });

  it("shows a different reflection for each emoji", () => {
    expect(markNote("❤️", 0).title).toBe("Muito bem!");
    expect(markNote("🤔", 1).title).toBe("Bom caminho!");
    expect(markNote("⚠️", 2).title).toBe("Vale refletir.");
  });

  it("summarizes the final combination without a numeric score", () => {
    expect(resultMessage(answerMarks(DEFAULT_QUESTIONS, [0, 0, 0, 0, 0, 0]))).toBe(
      "Perfeito! Seu jeito de servir edifica a todos.",
    );
    expect(resultMessage(answerMarks(DEFAULT_QUESTIONS, [0, 0, 0, 1, 1, 0]))).toBe(
      "Mandou bem! Há boa vontade e ainda há o que crescer.",
    );
    expect(resultMessage(answerMarks(DEFAULT_QUESTIONS, [2, 2, 1, 2, 2, 2]))).toBe(
      "Vale refletir! Que este resultado incentive sua caminhada.",
    );
  });
});
