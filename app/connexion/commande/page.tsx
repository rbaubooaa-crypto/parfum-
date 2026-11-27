
export default function MesCommandes() {
  return (
    <main className="orders-page">
      <header className="orders-header">
        <a href="/" className="checkout-logo">
          PARFUMS DE MARLY
          <span>PARIS</span>
        </a>
      </header>

      <section className="orders-container">
        <p className="checkout-eyebrow">VOTRE ESPACE PERSONNEL</p>
        <h1>Mes commandes</h1>

        <div className="orders-empty">
          <div className="orders-icon">♧</div>
          <h2>Votre histoire commence ici</h2>
          <p>
            Vous n'avez pas encore passé de commande.
            Retrouvez nos fragrances et laissez-vous séduire
            par votre prochain parfum.
          </p>
          <a href="/" className="orders-button">
            DÉCOUVRIR NOS PARFUMS
          </a>
        </div>

        <a href="/connexion" className="orders-back">
          ← Retour à mon profil
        </a>
      </section>
    </main>
  );
}
