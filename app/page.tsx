import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import AuthActions from "@/components/auth-actions";

export default async function Home() {
  const session = await auth.api.getSession({ headers: await headers() });
  const user = session?.user;

  return (
    <main className="shell">
      <section className="hero-panel">
        <div className="eyebrow">BETTER AUTH / LOCAL DEMO</div>
        <h1>Hello World</h1>
        <p className="lede">
          Uma sessão simples, persistida localmente em SQLite e pronta para conectar ao GitHub.
        </p>
        <div className="status-panel">
          <span className={`status-dot ${user ? "is-online" : ""}`} />
          <div>
            <span className="status-label">Estado da sessão</span>
            <p>{user ? `Logado como ${user.name || user.email}` : "Você não está logado"}</p>
          </div>
        </div>
        <AuthActions isLoggedIn={Boolean(user)} />
      </section>
      <footer className="page-footer">Next.js · Better Auth · SQLite</footer>
    </main>
  );
}
