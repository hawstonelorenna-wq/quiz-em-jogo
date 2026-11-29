import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { LockKeyhole } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { QuizNav } from "@/components/QuizNav";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [
    { title: "QuizMania — Login administrativo" },
    { name: "description", content: "Acesso seguro ao painel administrativo do QuizMania." },
    { property: "og:title", content: "QuizMania — Login administrativo" },
    { property: "og:description", content: "Acesso seguro ao painel administrativo do QuizMania." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Login,
});

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [reset, setReset] = useState(false);
  const [notice, setNotice] = useState("");
  const navigate = useNavigate();
  return <div className="min-h-screen bg-background"><QuizNav />
    <main className="mx-auto max-w-md px-6 pb-16">
      <LockKeyhole className="mb-4 size-9 text-primary" aria-hidden="true" />
      <h1 className="font-display text-3xl font-black text-foreground">{reset ? "Recuperar senha" : "Login do Admin"}</h1>
      <form className="mt-6 flex flex-col gap-4" onSubmit={async (event) => {
        event.preventDefault(); setBusy(true); setError(""); setNotice("");
        try {
          if (reset) {
            const result = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset-password` });
            if (result.error) setError("Não foi possível enviar o email. Tente novamente.");
            else setNotice("Se houver uma conta com esse email, você receberá um link para redefinir a senha.");
          } else {
            const result = await supabase.auth.signInWithPassword({ email: email.trim(), password });
            if (result.error) setError("Email ou senha inválidos.");
            else { setPassword(""); await navigate({ to: "/admin" }); }
          }
        } catch { setError("Não foi possível entrar. Tente novamente."); }
        finally { setBusy(false); }
      }}>
        <label className="font-semibold text-foreground">Email
          <input type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border-2 border-border bg-card px-4 py-3 outline-hidden focus:border-primary" />
        </label>
        {!reset && <label className="font-semibold text-foreground">Senha
          <input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 w-full rounded-xl border-2 border-border bg-card px-4 py-3 outline-hidden focus:border-primary" />
        </label>}
        {error && <p role="alert" className="text-destructive">{error}</p>}
        {notice && <p role="status" className="text-foreground">{notice}</p>}
        <Button disabled={busy} className="h-auto py-3 font-bold">{busy ? "Aguarde…" : reset ? "Enviar link" : "Entrar"}</Button>
        <Button type="button" variant="ghost" disabled={busy} onClick={() => { setReset(!reset); setError(""); setNotice(""); }}>{reset ? "Voltar ao login" : "Esqueci minha senha"}</Button>
      </form>
    </main>
  </div>;
}