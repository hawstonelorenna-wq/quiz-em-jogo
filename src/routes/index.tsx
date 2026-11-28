import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { QuizNav } from "../components/QuizNav";
import { useQuestions } from "../components/quiz-store";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "QuizMania — Jogar" }, { name: "description", content: "Responda 6 perguntas e teste seus conhecimentos." }] }),
  component: Player,
});

const LETTERS = ["A", "B", "C", "D"];

function Player() {
  const [questions] = useQuestions();
  const [name, setName] = useState("");
  const [started, setStarted] = useState(false);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const done = started && i >= questions.length;
  const q = questions[i];

  const restart = () => { setI(0); setScore(0); setPicked(null); setStarted(false); };

  return (
    <div className="min-h-screen bg-background">
      <QuizNav />
      <main className="mx-auto max-w-3xl px-6 pb-16">
        {!started && (
          <section className="rounded-3xl bg-card p-10 text-center shadow-lg">
            <h1 className="font-display text-5xl font-black text-foreground">Pronto pro desafio?</h1>
            <p className="mt-3 text-muted-foreground">{questions.length} perguntas. Uma chance em cada.</p>
            <form className="mx-auto mt-8 flex max-w-sm flex-col gap-3" onSubmit={(e) => { e.preventDefault(); setStarted(true); }}>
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
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {q.options.map((opt, idx) => {
                const state = picked === null ? "" : idx === q.correct ? "border-success bg-success/15" : idx === picked ? "border-destructive bg-destructive/15" : "opacity-50";
                return (
                  <button key={idx} disabled={picked !== null} onClick={() => { setPicked(idx); if (idx === q.correct) setScore((s) => s + 1); }}
                    className={`flex items-center gap-3 rounded-2xl border-2 border-border bg-background p-4 text-left font-semibold text-foreground transition hover:border-primary ${state}`}>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent font-black text-accent-foreground">{LETTERS[idx]}</span>
                    <span className="min-w-0">{opt}</span>
                  </button>
                );
              })}
            </div>
            {picked !== null && (
              <div className="mt-6 flex items-center justify-between">
                <p className="font-bold text-foreground">{picked === q.correct ? "Acertou! 🎉" : "Errou!"}</p>
                <button onClick={() => { setPicked(null); setI(i + 1); }} className="rounded-xl bg-primary px-6 py-3 font-bold text-primary-foreground hover:opacity-90">
                  {i + 1 < questions.length ? "Próxima" : "Ver resultado"}
                </button>
              </div>
            )}
          </section>
        )}

        {done && (
          <section className="rounded-3xl bg-card p-10 text-center shadow-lg">
            <p className="text-muted-foreground">Fim de jogo, {name}!</p>
            <h2 className="mt-2 font-display text-7xl font-black text-primary">{score}/{questions.length}</h2>
            <p className="mt-3 text-lg text-foreground">{score === questions.length ? "Perfeito!" : score >= questions.length / 2 ? "Mandou bem!" : "Tente de novo!"}</p>
            <button onClick={restart} className="mt-8 rounded-xl bg-primary px-6 py-3 font-bold text-primary-foreground hover:opacity-90">Jogar novamente</button>
          </section>
        )}
      </main>
    </div>
  );
}
