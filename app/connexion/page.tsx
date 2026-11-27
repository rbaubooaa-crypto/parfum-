
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "../../lib/supabase";

export default function Connexion() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [connected, setConnected] = useState(false);

  const redirectUrl = "https://parfum-ryma4.vercel.app/connexion";

  useEffect(() => {
    async function checkSession() {
      const { data } = await supabase.auth.getSession();

      setConnected(!!data.session);
      setUserEmail(data.session?.user.email || "");
    }

    checkSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setConnected(!!session);
      setUserEmail(session?.user.email || "");
    });

    return () => subscription.unsubscribe();
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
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
        {connected ? (
          <div className="account-dashboard">

            <p className="eyebrow">PARFUMS DE MARLY · PARIS</p>

            <h1>Mon espace personnel</h1>

            <p className="account-welcome">
              Bienvenue dans votre univers parfumé.
            </p>

            <div className="account-profile">
              <div className="account-avatar">✦</div>

              <div>
                <h2>Mon profil</h2>
                <p>{userEmail}</p>
                <span>Compte connecté</span>
              </div>
            </div>

            {/* LES TROIS CARTES DE L'ESPACE PERSONNEL */}
            <div className="account-sections">

              {/* CARTE 1 : MES INFORMATIONS */}
              <div className="account-card">
                <span className="account-icon">♙</span>
                <h3>Mes informations</h3>
                <p>Consultez les informations de votre compte.</p>
                <strong>{userEmail}</strong>
              </div>

              {/* CARTE 2 : MES COMMANDES */}
              <a
                href="/connexion/commande"
                className="account-card"
              >
                <span className="account-icon">♧</span>
                <h3>Mes commandes</h3>
                <p>Retrouvez ici vos futures commandes.</p>
                <span className="account-link">
                  CONSULTER MES COMMANDES →
                </span>
              </a>

              {/* CARTE 3 : MON ADRESSE */}
              <div className="account-card">
                <span className="account-icon">⌖</span>
                <h3>Mon adresse</h3>
                <p>
                  Votre adresse de livraison pourra être renseignée
                  lors d'une commande.
                </p>
              </div>

            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="account-logout"
            >
              SE DÉCONNECTER
            </button>

            <a href="/" className="account-home">
              ← Retour à l'accueil
            </a>

          </div>
        ) : (
          <>
            <p className="eyebrow">PARFUMS DE MARLY · PARIS</p>

            <h1>
              {mode === "login" ? "Connexion" : "Créer un compte"}
            </h1>

            <p>
              Retrouvez votre espace personnel et votre univers parfumé.
            </p>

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
              RENVOYER L'E-MAIL DE CONFIRMATION
            </button>

            {message && <p role="status">{message}</p>}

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

            <a href="/">← Retour à l'accueil</a>
          </>
        )}

        {connected && message && (
          <p role="status">{message}</p>
        )}
      </div>
    </main>
  );
}
