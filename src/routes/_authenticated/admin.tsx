import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { checkAdminAccess } from "@/lib/admin.functions";
import { Button } from "@/components/ui/button";
import { QuizNav } from "@/components/QuizNav";
import { DEFAULT_QUESTIONS, OPTION_MARKS, saveQuestions, useQuestions, type Question } from "@/components/quiz-store";

const adminAccessOptions = queryOptions({ queryKey: ["admin-access"], queryFn: () => checkAdminAccess() });

export const Route = createFileRoute("/_authenticated/admin")({
  loader: ({ context }) => context.queryClient.ensureQueryData(adminAccessOptions),
  head: () => ({
    meta: [
      { title: "QuizMania — Admin" },
      { name: "description", content: "Edite as seis perguntas do quiz, cada uma com três opções, e o emoji de cada opção." },
      { property: "og:title", content: "QuizMania — Admin" },
      { property: "og:description", content: "Edite as seis perguntas do quiz, cada uma com três opções, e o emoji de cada opção." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Admin,
});

function Admin() {
  const { data: access } = useSuspenseQuery(adminAccessOptions);
  const [questions, setQuestions] = useQuestions();
  const [saved, setSaved] = useState(false);

  const update = (qi: number, fn: (q: Question) => Question) => {
    setSaved(false);
    setQuestions(questions.map((q, i) => (i === qi ? fn(q) : q)));
  };

  if (!access.allowed) return <div className="min-h-screen bg-background"><QuizNav /><main className="mx-auto max-w-3xl px-6"><h1 className="font-display text-3xl font-black">Acesso não autorizado</h1><p className="mt-4 text-muted-foreground">Esta conta não tem permissão para acessar o painel administrativo.</p></main></div>;

  return (
    <div className="min-h-screen bg-background">
      <QuizNav />
      <main className="mx-auto max-w-3xl px-6 pb-16">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-4xl font-black text-foreground">Painel do Admin</h1>
            <p className="text-muted-foreground">Edite as 6 perguntas, cada uma com 3 opções, e o emoji de cada opção.</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={() => { setQuestions(DEFAULT_QUESTIONS); setSaved(false); }} className="rounded-xl border-2 border-border px-4 py-2 font-semibold text-foreground hover:bg-secondary">Restaurar</Button>
            <Button onClick={() => { saveQuestions(questions); setSaved(true); }} className="rounded-xl bg-primary px-5 py-2 font-bold text-primary-foreground hover:opacity-90">{saved ? "Salvo ✓" : "Salvar"}</Button>
          </div>
        </div>
        <div className="flex flex-col gap-5">
          {questions.map((q, qi) => (
            <div key={qi} className="rounded-3xl bg-card p-6 shadow-md">
              <label className="text-sm font-semibold uppercase tracking-widest text-muted-foreground" htmlFor={`q-${qi}`}>Pergunta {qi + 1}</label>
              <textarea id={`q-${qi}`} value={q.text} rows={2} onChange={(e) => update(qi, (x) => ({ ...x, text: e.target.value }))} className="mt-2 w-full resize-y rounded-xl border-2 border-border bg-background px-4 py-2 font-semibold text-foreground outline-hidden focus:border-primary" />
              <div className="mt-3 flex flex-col gap-2">
                {q.options.map((opt, oi) => (
                  <div key={oi} className="flex items-center gap-2">
                    <select
                      value={q.marks[oi] ?? OPTION_MARKS[oi] ?? OPTION_MARKS[0]}
                      aria-label={`Emoji da opção ${oi + 1} da pergunta ${qi + 1}`}
                      onChange={(e) => update(qi, (x) => ({ ...x, marks: x.marks.map((m, k) => (k === oi ? e.target.value : m)) }))}
                      className="shrink-0 rounded-lg border-2 border-border bg-background px-2 py-1.5 text-lg leading-none outline-hidden focus:border-primary"
                    >
                      {OPTION_MARKS.map((m) => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                    <input value={opt} aria-label={`Opção ${oi + 1} da pergunta ${qi + 1}`} onChange={(e) => update(qi, (x) => ({ ...x, options: x.options.map((o, k) => (k === oi ? e.target.value : o)) }))} className="min-w-0 flex-1 rounded-lg border-2 border-border bg-background px-3 py-1.5 text-foreground outline-hidden focus:border-primary" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
