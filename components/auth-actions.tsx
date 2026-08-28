"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

function GithubIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="github-icon"><path fill="currentColor" d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.26c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.84 1.23 1.84 1.23 1.07 1.83 2.8 1.3 3.48.99.11-.77.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.4 11.4 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.6-2.8 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5" /></svg>;
}

export default function AuthActions({ isLoggedIn }: { isLoggedIn: boolean }) {
  const [isLoading, setIsLoading] = useState(false);
  async function handleSignIn() { setIsLoading(true); await authClient.signIn.social({ provider: "github", callbackURL: "/" }); }
  async function handleSignOut() { setIsLoading(true); await authClient.signOut({ fetchOptions: { onSuccess: () => window.location.reload() } }); }
  return isLoggedIn ? <button className="auth-button" onClick={handleSignOut} disabled={isLoading}>{isLoading ? "Saindo..." : "Sair"}</button> : <button className="auth-button" onClick={handleSignIn} disabled={isLoading}><GithubIcon />{isLoading ? "Abrindo GitHub..." : "Entrar com GitHub"}</button>;
}