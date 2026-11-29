import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { QuizNav } from "@/components/QuizNav";

export const Route = createFileRoute("/reset-password")({
  head: () => ({ meta: [
    { title: "QuizMania — Redefinir senha" },
    { name: "description", content: "Redefina a senha da sua conta QuizMania com um link seguro." },
    { property: "og:title", content: "QuizMania — Redefinir senha" },
    { property: "og:description", content: "Redefina a senha da sua conta QuizMania com um link seguro." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: ResetPassword,
});

function ResetPassword() {
  const [valid, setValid] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [complete, setComplete] = useState(false);
  useEffect(() => {
    if (new URLSearchParams(window.location.hash.slice(1)).get("type") !== "recovery") return;
    void supabase.auth.getUser().then(({ data }) => setValid(Boolean(data.user)));
  }, []);
  return <div className="min-h-screen bg-background"><QuizNav /><main className="mx-auto max-w-md px-6 pb-16">
    <h1 className="font-display text-3xl font-black">Redefinir senha</h1>
    {complete ? <p className="mt-6" role="status">Senha atualizada. <Link to="/auth" className="text-primary underline">Voltar ao login</Link></p>
      : valid ? <form className="mt-6 flex flex-col gap-4" onSubmit={async (event) => {
        event.preventDefault();
        if (password !== confirmation) { setMessage("As senhas não coincidem."); return; }
        setBusy(true); setMessage("");
        try {
          const { error } = await supabase.auth.updateUser({ password });
          if (error) setMessage("Não foi possível atualizar a senha. Solicite um novo link ou escolha uma senha mais forte.");
          else { setComplete(true); setPassword(""); setConfirmation(""); }
        } catch { setMessage("Não foi possível atualizar a senha. Tente novamente."); }
        finally { setBusy(false); }
      }}>
        <label>Nova senha<input type="password" autoComplete="new-password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 w-full rounded-xl border-2 border-border bg-card px-4 py-3" /></label>
        <label>Confirmar senha<input type="password" autoComplete="new-password" required minLength={8} value={confirmation} onChange={(e) => setConfirmation(e.target.value)} className="mt-2 w-full rounded-xl border-2 border-border bg-card px-4 py-3" /></label>
        {message && <p role="alert" className="text-destructive">{message}</p>}
        <Button disabled={busy}>{busy ? "Aguarde…" : "Salvar senha"}</Button>
      </form> : <p className="mt-6">Abra o link de recuperação recebido por email. <Link to="/auth" className="text-primary underline">Voltar ao login</Link></p>}
  </main></div>;
}