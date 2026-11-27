
"use client";

import { useEffect, useState, type FormEvent } from "react";

type CartItem = {
  name: string;
  price: number;
  image: string;
  quantity: number;
};

const formatPrice = (price: number) =>
  price.toLocaleString("fr-FR", {
    style: "currency",
    currency: "EUR",
  });

export default function Commande() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [confirmed, setConfirmed] = useState(false);

  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    address: "",
    postalCode: "",
    city: "",
    country: "France",
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  useEffect(() => {
    try {
      const savedCart = sessionStorage.getItem("parfums-cart");
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch {
      setCart([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const updateField = (field: string, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  function handlePayment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (cart.length === 0) return;

    // Simulation uniquement : aucune donnée bancaire n'est enregistrée.
    sessionStorage.removeItem("parfums-cart");
    setCart([]);
    setConfirmed(true);
  }

  if (loading) {
    return <main className="checkout-page">Chargement...</main>;
  }

  if (confirmed) {
    return (
      <main className="checkout-page">
        <header className="checkout-header">
          <a href="/" className="checkout-logo">
            PARFUMS DE MARLY
            <span>PARIS</span>
          </a>
        </header>

        <section className="checkout-success">
          <div className="success-icon">✓</div>
          <p className="checkout-eyebrow">PARFUMS DE MARLY · PARIS</p>
          <h1>Merci pour votre commande.</h1>
          <p>
            Votre commande de démonstration a bien été validée.
            Nous vous remercions pour votre confiance.
          </p>
          <a href="/" className="checkout-submit">
            RETOUR À LA BOUTIQUE
          </a>
        </section>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="checkout-page">
        <header className="checkout-header">
          <a href="/" className="checkout-logo">
            PARFUMS DE MARLY
            <span>PARIS</span>
          </a>
        </header>

        <section className="checkout-empty">
          <p className="checkout-eyebrow">VOTRE SÉLECTION</p>
          <h1>Votre panier est vide.</h1>
          <p>Découvrez nos créations parfumées.</p>
          <a href="/" className="checkout-submit">
            DÉCOUVRIR NOS PARFUMS
          </a>
        </section>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <header className="checkout-header">
        <a href="/" className="checkout-logo">
          PARFUMS DE MARLY
          <span>PARIS</span>
        </a>
        <span className="checkout-secure">PAIEMENT SÉCURISÉ · DÉMO</span>
      </header>

      <div className="checkout-layout">
        <section className="checkout-form-section">
          <a href="/" className="checkout-back">
            ← Continuer mes achats
          </a>

          <p className="checkout-eyebrow">FINALISER VOTRE ACHAT</p>
          <h1>Votre commande</h1>

          <form onSubmit={handlePayment}>
            <div className="checkout-step">
              <span className="step-number">01</span>
              <div>
                <h2>Informations de livraison</h2>
                <p>Où souhaitez-vous recevoir votre commande ?</p>
              </div>
            </div>

            <div className="checkout-fields">
              <label>
                Prénom
                <input
                  required
                  autoComplete="given-name"
                  value={form.firstname}
                  onChange={(e) => updateField("firstname", e.target.value)}
                  placeholder="Votre prénom"
                />
              </label>

              <label>
                Nom
                <input
                  required
                  autoComplete="family-name"
                  value={form.lastname}
                  onChange={(e) => updateField("lastname", e.target.value)}
                  placeholder="Votre nom"
                />
              </label>

              <label className="field-full">
                Adresse e-mail
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="exemple@email.com"
                />
              </label>

              <label className="field-full">
                Adresse
                <input
                  required
                  autoComplete="street-address"
                  value={form.address}
                  onChange={(e) => updateField("address", e.target.value)}
                  placeholder="Numéro et nom de rue"
                />
              </label>

              <label>
                Code postal
                <input
                  required
                  autoComplete="postal-code"
                  value={form.postalCode}
                  onChange={(e) => updateField("postalCode", e.target.value)}
                  placeholder="75000"
                />
              </label>

              <label>
                Ville
                <input
                  required
                  autoComplete="address-level2"
                  value={form.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  placeholder="Paris"
                />
              </label>

              <label className="field-full">
                Pays
                <select
                  value={form.country}
                  onChange={(e) => updateField("country", e.target.value)}
                >
                  <option>France</option>
                  <option>Belgique</option>
                  <option>Suisse</option>
                  <option>Luxembourg</option>
                </select>
              </label>
            </div>

            <div className="checkout-divider" />

            <div className="checkout-step">
              <span className="step-number">02</span>
              <div>
                <h2>Mode de livraison</h2>
                <p>Livraison standard à domicile</p>
              </div>
            </div>

            <div className="delivery-option">
              <span>◉</span>
              <div>
                <strong>Livraison à domicile</strong>
                <p>Livraison standard · Offerte</p>
              </div>
              <strong>0,00 €</strong>
            </div>

            <div className="checkout-divider" />

            <div className="checkout-step">
              <span className="step-number">03</span>
              <div>
                <h2>Paiement</h2>
                <p>Renseignez vos informations de paiement fictives.</p>
              </div>
            </div>

            <div className="payment-method">
              <div className="payment-method-title">
                <strong>Carte bancaire</strong>
                <span>VISA · Mastercard</span>
              </div>

              <label>
                Nom inscrit sur la carte
                <input
                  required
                  autoComplete="off"
                  value={form.cardName}
                  onChange={(e) => updateField("cardName", e.target.value)}
                  placeholder="NOM PRÉNOM"
                />
              </label>

              <label>
                Numéro de carte fictif
                <input
                  required
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={19}
                  value={form.cardNumber}
                  onChange={(e) =>
                    updateField(
                      "cardNumber",
                      e.target.value.replace(/\D/g, "").slice(0, 16)
                    )
                  }
                  placeholder="0000 0000 0000 0000"
                />
              </label>

              <div className="checkout-fields">
                <label>
                  Date d'expiration
                  <input
                    required
                    autoComplete="off"
                    maxLength={5}
                    value={form.expiry}
                    onChange={(e) => {
                      let value = e.target.value.replace(/\D/g, "").slice(0, 4);
                      if (value.length > 2) {
                        value = value.slice(0, 2) + "/" + value.slice(2);
                      }
                      updateField("expiry", value);
                    }}
                    placeholder="MM/AA"
                  />
                </label>

                <label>
                  Cryptogramme fictif
                  <input
                    required
                    inputMode="numeric"
                    autoComplete="off"
                    maxLength={4}
                    value={form.cvv}
                    onChange={(e) =>
                      updateField(
                        "cvv",
                        e.target.value.replace(/\D/g, "").slice(0, 4)
                      )
                    }
                    placeholder="123"
                  />
                </label>
              </div>

              <p className="payment-demo-note">
                Simulation de paiement pour un projet de démonstration.
                N'utilisez aucune véritable information bancaire.
                Aucune transaction ne sera effectuée.
              </p>
            </div>

            <button type="submit" className="checkout-submit">
              CONFIRMER MA COMMANDE · {formatPrice(total)}
            </button>

            <p className="checkout-legal">
              En validant, vous confirmez votre commande de démonstration.
            </p>
          </form>
        </section>

        <aside className="checkout-summary">
          <h2>Récapitulatif</h2>
          <p className="summary-subtitle">VOTRE SÉLECTION</p>

          {cart.map((item) => (
            <div className="summary-product" key={item.name}>
              <img src={item.image} alt={item.name} />
              <div className="summary-product-info">
                <h3>{item.name}</h3>
                <p>Quantité : {item.quantity}</p>
                <strong>
                  {formatPrice(item.price * item.quantity)}
                </strong>
              </div>
            </div>
          ))}

          <div className="summary-line">
            <span>Sous-total</span>
            <strong>{formatPrice(total)}</strong>
          </div>

          <div className="summary-line">
            <span>Livraison</span>
            <strong>Offerte</strong>
          </div>

          <div className="summary-total">
            <span>Total à payer</span>
            <strong>{formatPrice(total)}</strong>
          </div>

          <p className="summary-note">
            Une expérience parfumée, pensée dans les moindres détails.
          </p>
        </aside>
      </div>

      <footer className="checkout-footer">
        PARFUMS DE MARLY · PARIS
        <span>PROJET DE DÉMONSTRATION NON OFFICIEL</span>
      </footer>
    </main>
  );
}
