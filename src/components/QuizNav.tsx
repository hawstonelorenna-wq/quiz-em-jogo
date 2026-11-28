import { Link } from "@tanstack/react-router";

export function QuizNav() {
  const cls = "rounded-full px-4 py-1.5 text-sm font-semibold transition-colors";
  return (
    <nav className="mx-auto flex max-w-3xl items-center justify-between px-6 py-6">
      <span className="font-display text-2xl font-black tracking-tight text-primary">QuizMania</span>
      <div className="flex gap-2">
        <Link to="/" className={cls} activeOptions={{ exact: true }} activeProps={{ className: "bg-primary text-primary-foreground" }} inactiveProps={{ className: "text-foreground hover:bg-secondary" }}>Jogar</Link>
        <Link to="/admin" className={cls} activeProps={{ className: "bg-primary text-primary-foreground" }} inactiveProps={{ className: "text-foreground hover:bg-secondary" }}>Admin</Link>
      </div>
    </nav>
  );
}
