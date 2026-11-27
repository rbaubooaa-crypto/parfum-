
"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase";
export default function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setSent(false);
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const { error } = await supabase
      .from("messages_contact")
      .insert({
        nom: formData.get("nom") as string,
        email: formData.get("email") as string,
        sujet: formData.get("sujet") as string,
        message: formData.get("message") as string,
      });

    setLoading(false);

    if (error) {
      console.error("Erreur Supabase :", error);
      setErrorMessage(`Erreur Supabase : ${error.message}`);
      return;
    }

    setSent(true);
    form.reset();
  }

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <p>PARFUMS DE MARLY</p>
        <h1>Contactez-nous</h1>
        <span>
          Notre équipe est à votre écoute pour répondre à toutes vos questions.
        </span>
      </section>

      <section className="contact-content">
        <div className="contact-info">
          <p className="contact-label">RESTONS EN CONTACT</p>
          <h2>Nous sommes à votre écoute.</h2>
          <p>
            Une question sur nos créations, une commande ou notre maison ?
            Notre équipe se fera un plaisir de vous accompagner.
          </p>

          <div className="contact-detail">
            <span>EMAIL</span>
            <p>contact@parfums-de-marly.com</p>
          </div>

          <div className="contact-detail">
            <span>HORAIRES</span>
            <p>Du lundi au vendredi · 9h00 – 18h00</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Envoyez-nous un message</h2>

          <label>Nom complet</label>
          <input name="nom" type="text" placeholder="Votre nom" required />

          <label>Adresse e-mail</label>
          <input name="email" type="email" placeholder="Votre adresse e-mail" required />

          <label>Sujet</label>
          <input name="sujet" type="text" placeholder="Objet de votre demande" required />

          <label>Votre message</label>
          <textarea name="message" rows={5} placeholder="Écrivez votre message..." required />

          <button type="submit" disabled={loading}>
            {loading ? "ENVOI EN COURS..." : "ENVOYER LE MESSAGE"}
          </button>

          {sent && (
            <p className="contact-success">
              Merci pour votre message !
            </p>
          )}

          {errorMessage && (
            <p className="contact-success">{errorMessage}</p>
          )}
        </form>
      </section>
    </main>
  );
}
