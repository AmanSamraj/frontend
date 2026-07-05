import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-paper p-4 text-center dark:bg-slate-950">
      <section>
        <p className="text-sm font-semibold text-brand">404</p>
        <h1 className="mt-2 text-3xl font-bold">Page not found</h1>
        <Link className="btn-primary mt-5" to="/">Go to dashboard</Link>
      </section>
    </main>
  );
}
