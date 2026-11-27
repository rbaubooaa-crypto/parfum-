
"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase";

export default function Connexion() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [connected, setConnected] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      if (mode === "signup") {
       const { error } = await supabase.auth.signUp({
  email,
  password,
  options: {
    emailRedirectTo: "https://parfum-ryma4.vercel.app/connexion",
  },
});

        if (error) throw error;

        setMessage(
          "Inscription réussie ! Vérifiez votre boîte mail pour confirmer votre adresse."
        );
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        setConnected(true);
        setMessage("Vous êtes connecté(e) !");
      }
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Une erreur est survenue."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      setMessage(error.message);
      return;
    }

    setConnected(false);
    setMessage("Vous êtes déconnecté(e).");
  }

  return (
    <main className="auth-page">
      <div className="auth-box">
        <p className="eyebrow">PARFUMS DE MARLY · PARIS</p>

        <h1>
          {connected
            ? "Bienvenue"
            : mode === "login"
            ? "Connexion"
            : "Créer un compte"}
        </h1>

        <p>
          Retrouvez votre espace personnel et votre univers parfumé.
        </p>

        {connected ? (
          <button onClick={handleLogout}>SE DÉCONNECTER</button>
        ) : (
          <form onSubmit={handleSubmit}>
            <label>Adresse e-mail</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Votre adresse e-mail"
              required
            />

            <label>Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Votre mot de passe"
              minLength={6}
              required
            />

            <button type="submit" disabled={loading}>
              {loading
                ? "VEUILLEZ PATIENTER..."
                : mode === "login"
                ? "SE CONNECTER"
                : "CRÉER MON COMPTE"}
            </button>
          </form>
        )}

        {message && <p role="status">{message}</p>}

        {!connected && (
          <div className="auth-switch">
            {mode === "login"
              ? "Vous n'avez pas encore de compte ?"
              : "Vous avez déjà un compte ?"}

            <button
              type="button"
              onClick={() => {
                setMode(mode === "login" ? "signup" : "login");
                setMessage("");
              }}
            >
              {mode === "login" ? "Créer un compte" : "Se connecter"}
            </button>
          </div>
        )}

        <a href="/">← Retour à l'accueil</a>
      </div>
    </main>
  );
}
