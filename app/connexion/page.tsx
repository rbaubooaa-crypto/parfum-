
"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function Connexion() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [connected, setConnected] = useState(false);

  const redirectUrl = "https://parfum-ryma4.vercel.app/connexion";

  // Vérifie automatiquement si l'utilisateur est connecté
  useEffect(() => {
    async function checkSession() {
      const { data } = await supabase.auth.getSession();
      setConnected(!!data.session);
    }

    checkSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setConnected(!!session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Création de compte ou connexion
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
            emailRedirectTo: redirectUrl,
          },
        });

        if (error) throw error;

        setMessage(
          "Inscription réussie ! Consultez votre boîte mail pour confirmer votre adresse."
        );
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        setMessage("Connexion réussie !");
      }
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Une erreur est survenue."
      );
    } finally {
      setLoading(false);
    }
  }

  // Renvoyer l'e-mail de confirmation
  async function resendConfirmation() {
    if (!email) {
      setMessage("Veuillez saisir votre adresse e-mail.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const { error } = await supabase.auth.resend({
        type: "signup",
        email,
        options: {
          emailRedirectTo: redirectUrl,
        },
      });

      if (error) throw error;

      setMessage("Un nouvel e-mail de confirmation a été envoyé.");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Impossible d'envoyer l'e-mail."
      );
    } finally {
      setLoading(false);
    }
  }

  // Déconnexion
  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      setMessage(error.message);
      return;
    }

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

        <p>Retrouvez votre espace personnel et votre univers parfumé.</p>

        {connected ? (
          <button onClick={handleLogout}>
            SE DÉCONNECTER
          </button>
        ) : (
          <>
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

            <button
              type="button"
              onClick={resendConfirmation}
              disabled={loading}
            >
              RENVoyer L'E-MAIL DE CONFIRMATION
            </button>
          </>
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
