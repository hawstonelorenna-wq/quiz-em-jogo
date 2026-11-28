import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { QuizNav } from "../components/QuizNav";
import {
  MARK_LEGEND,
  OPTION_MARKS,
  answerMarks,
  markNote,
  resultMessage,
  useQuestions,
} from "../components/quiz-store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "QuizMania — Jogar" },
      { name: "description", content: "Seis perguntas de reflexão para levitas e ministérios: responda e veja seu resumo." },
      { property: "og:title", content: "QuizMania — Jogar" },
      { property: "og:description", content: "Seis perguntas de reflexão para levitas e ministérios: responda e veja seu resumo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Player,
});

function Player() {
  const [questions] = useQuestions();
  const [name, setName] = useState("");
  const [started, setStarted] = useState(false);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);

  const done = started && i >= questions.length;
  const q = questions[i];
  const picked = answers[i] ?? null;
  const marks = answerMarks(questions, answers);

  const start = () => {
    setAnswers(questions.map(() => null));
    setI(0);
    setStarted(true);
  };

  const restart = () => {
    setI(0);
    setAnswers([]);
    setStarted(false);
  };

  const pick = (idx: number) => {
    if (answers[i] !== null && answers[i] !== undefined) return;
    setAnswers(answers.map((a, k) => (k === i ? idx : a)));
  };

  const mark = q && picked !== null ? (q.marks[picked] ?? OPTION_MARKS[picked] ?? "") : "";
  const fb = markNote(mark, picked ?? 0);

  return (
    <div className="min-h-screen bg-background">
      <QuizNav />
      <main className="mx-auto max-w-3xl px-6 pb-16">
        {!started && (
          <section className="rounded-3xl bg-card p-10 text-center shadow-lg">
            <h1 className="font-display text-5xl font-black text-foreground">Pronto pro desafio?</h1>
            <p className="mt-3 text-muted-foreground">{questions.length} perguntas. Uma chance em cada.</p>
            <form className="mx-auto mt-8 flex max-w-sm flex-col gap-3" onSubmit={(e) => { e.preventDefault(); start(); }}>
              <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Seu nome" aria-label="Seu nome" className="rounded-xl border-2 border-border bg-background px-4 py-3 text-lg outline-hidden focus:border-primary" />
              <button className="rounded-xl bg-primary px-4 py-3 text-lg font-bold text-primary-foreground hover:opacity-90">Começar</button>
            </form>
          </section>
        )}

        {started && !done && q && (
          <section className="rounded-3xl bg-card p-8 shadow-lg">
            <div className="mb-6 h-2 overflow-hidden rounded-full bg-secondary">
              <div className="h-full bg-primary transition-all" style={{ width: `${(i / questions.length) * 100}%` }} />
            </div>
            <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Pergunta {i + 1} de {questions.length}</p>
            <h2 className="mt-2 font-display text-3xl font-black text-foreground">{q.text}</h2>
            <div className="mt-6 grid gap-3">
              {q.options.map((opt, idx) => {
                const state = picked === null ? "" : idx === picked ? "border-primary bg-primary/10" : "opacity-50";
                return (
                  <button key={idx} disabled={picked !== null} onClick={() => pick(idx)}
                    className={`flex items-center gap-3 rounded-2xl border-2 border-border bg-background p-4 text-left font-semibold text-foreground transition hover:border-primary ${state}`}>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-lg leading-none text-accent-foreground">{q.marks[idx] ?? OPTION_MARKS[idx]}</span>
                    <span className="min-w-0">{opt}</span>
                  </button>
                );
              })}
            </div>
            {picked !== null && (
              <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl bg-secondary/70 p-4">
                <div>
                  <p className="font-bold text-foreground">{fb.title}</p>
                  <p className="text-sm text-muted-foreground">{fb.note}</p>
                </div>
                <p className="shrink-0 text-4xl leading-none" aria-label={`Avaliação: ${mark}`}>{mark}</p>
              </div>
            )}
            <div className="mt-6 flex items-center justify-between gap-3">
              <button onClick={() => setI(i - 1)} disabled={i === 0} className="rounded-xl border-2 border-border px-6 py-3 font-bold text-foreground hover:bg-secondary disabled:opacity-40">
                Voltar
              </button>
              <button onClick={() => setI(i + 1)} disabled={picked === null} className="rounded-xl bg-primary px-6 py-3 font-bold text-primary-foreground hover:opacity-90 disabled:opacity-40">
                {i + 1 < questions.length ? "Próxima" : "Ver resultado"}
              </button>
            </div>
          </section>
        )}

        {done && (
          <section className="rounded-3xl bg-card p-10 text-center shadow-lg">
            <p className="text-muted-foreground">Fim de jogo, {name}!</p>
            <h2 className="mt-2 font-display text-4xl font-black text-foreground">Sua caminhada</h2>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {marks.map((m, k) => (
                <div key={k} className="w-16 rounded-2xl border-2 border-border bg-background px-2 py-3">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">P{k + 1}</p>
                  <p className="mt-1 text-3xl leading-none">{m ?? "—"}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              {MARK_LEGEND.map((l, k) => (
                <span key={l.mark}>{k > 0 && <span className="px-2">·</span>}{l.mark} {l.label}</span>
              ))}
            </p>
            <p className="mt-3 text-lg text-foreground">{resultMessage(marks)}</p>
            <button onClick={restart} className="mt-8 rounded-xl bg-primary px-6 py-3 font-bold text-primary-foreground hover:opacity-90">Jogar novamente</button>
          </section>
        )}
      </main>
    </div>
  );
}
