
"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";

const products = [
  {
    name: "Delina",
    category: "Femme",
    description: "FLORAL · FRUITÉ",
    price: 285,
    image:
      "https://parfums-de-marly.com/cdn/shop/files/DELINA-PERFUME-75-PACK1-1X1_CENTERED_1_4a6d11a8-5b19-4ffb-950b-15dda6043b65.png?v=1759501486&width=900",
  },
  {
    name: "Valaya",
    category: "Femme",
    description: "FLORAL · MUSQUÉ",
    price: 285,
    image:
      "https://parfums-de-marly.com/cdn/shop/files/VALAYA-PERFUME-75-PACK1-1X1_CENTERED_1_9aa255c2-4dcf-4cab-bfa7-9e47af2760f0.png?v=1759501408&width=900",
  },
  {
    name: "Delina Exclusif",
    category: "Femme",
    description: "ORIENTAL · FLORAL",
    price: 305,
    image:
      "https://parfums-de-marly.com/cdn/shop/files/DELINA-PERFUME-75-PACK1-1X1_CENTERED_1_4a6d11a8-5b19-4ffb-950b-15dda6043b65.png?v=1759501486&width=900",
  },
  {
    name: "Layton",
    category: "Homme",
    description: "ÉPICÉ · BOISÉ",
    price: 225,
    image:
      "https://parfums-de-marly.com/cdn/shop/files/LAYTON-PERFUME-125-PACK1-1X1_CENTERED_3_ff589b84-1e01-491c-a2da-2b46bad5df52.png?v=1759501471&width=900",
  },
  {
    name: "Althaïr",
    category: "Homme",
    description: "AMBRÉ · VANILLÉ",
    price: 225,
    image:
      "https://parfums-de-marly.com/cdn/shop/files/ALTHAIR-PERFUME-125-PACK1-1X1_CENTERED_1_bcd238cb-aba9-49a0-b846-7282708cf0ad.png?v=1759501405&width=900",
  },
  {
    name: "Haltane",
    category: "Homme",
    description: "BOISÉ · AROMATIQUE",
    price: 275,
    image:
      "https://parfums-de-marly.com/cdn/shop/files/ALTHAIR-PERFUME-125-PACK1-1X1_CENTERED_1_bcd238cb-aba9-49a0-b846-7282708cf0ad.png?v=1759501405&width=900",
  },
];

type Product = (typeof products)[number];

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

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [email, setEmail] = useState("");
  const [newsletterMessage, setNewsletterMessage] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!feedback) return;

    const timeout = setTimeout(() => setFeedback(""), 2200);

    return () => clearTimeout(timeout);
  }, [feedback]);

  const addToCart = (product: Product) => {
    setCart((current) => {
      const existing = current.find(
        (item) => item.name === product.name
      );

      if (existing) {
        return current.map((item) =>
          item.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...current,
        {
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1,
        },
      ];
    });

    setFeedback(product.name + " ajouté au panier");
    setCartOpen(true);
  };

  const changeQuantity = (name: string, change: number) => {
    setCart((current) =>
      current
        .map((item) =>
          item.name === name
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (name: string) => {
    setCart((current) =>
      current.filter((item) => item.name !== name)
    );
  };

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleNewsletter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setNewsletterMessage(
      "Merci ! Votre inscription a bien été prise en compte dans cette démonstration."
    );

    setEmail("");
  };

  const goToCheckout = () => {
    if (cart.length === 0) {
      setFeedback("Votre panier est vide.");
      return;
    }

    sessionStorage.setItem("parfums-cart", JSON.stringify(cart));
    window.location.href = "/commande";
  };

  return (
    <>
      <header>
        <nav className="nav">
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Ouvrir le menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <a href="#accueil" className="logo">
            PARFUMS DE MARLY
            <small>PARIS</small>
          </a>

          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            <a href="#accueil" onClick={() => setMenuOpen(false)}>
              Accueil
            </a>
            <a href="#femme" onClick={() => setMenuOpen(false)}>
              Pour elle
            </a>
            <a href="#homme" onClick={() => setMenuOpen(false)}>
              Pour lui
            </a>
            <a href="#maison" onClick={() => setMenuOpen(false)}>
              La Maison
            </a>
            <a href="/contact" onClick={() => setMenuOpen(false)}>
              Contact
            </a>
          </div>

          <div className="nav-actions">
            <a href="/connexion" className="connection-button">
              ♙ CONNEXION
            </a>

            <button
              className="cart-button"
              onClick={() => setCartOpen(true)}
            >
              PANIER <span className="cart-count">{totalQuantity}</span>
            </button>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero" id="accueil">
          <div className="hero-image" />

          <div className="hero-content">
            <div className="eyebrow">
              L'art de la haute parfumerie
            </div>

            <h1>
              L'élégance
              <br />
              en héritage.
            </h1>

            <p>
              Découvrez un univers où l'histoire rencontre la modernité.
              Des créations olfactives singulières, inspirées par l'art
              de vivre à la française et le raffinement des grandes époques.
            </p>

            <a href="#femme" className="button">
              Découvrir les collections
            </a>
          </div>

          <div className="hero-scroll">
            <span />
            DÉFILER POUR EXPLORER
          </div>
        </section>

        <section className="intro reveal" id="maison">
          <div className="eyebrow">L'esprit de la Maison</div>

          <h2>
            Une histoire de passion
            <br />
            et de distinction
          </h2>

          <p>
            La parfumerie est un art, une émotion et une signature.
            Chaque fragrance raconte une histoire, évoque un souvenir
            et révèle une personnalité. À travers des compositions
            raffinées et des matières soigneusement sélectionnées,
            laissez-vous transporter dans un univers de caractère
            et d'élégance intemporelle.
          </p>
        </section>

        <section className="collection" id="femme">
          <div className="section-heading reveal">
            <div className="eyebrow">La collection féminine</div>
            <h2>Pour Elle</h2>
            <p>
              Des créations délicates, audacieuses et inoubliables.
            </p>
          </div>

          <div className="products">
            {products
              .filter((product) => product.category === "Femme")
              .map((product, index) => (
                <article
                  className="product reveal"
                  key={product.name}
                >
                  <div className="product-image">
                    <span className="product-number">
                      0{index + 1}
                    </span>

                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />
                  </div>

                  <h3>{product.name}</h3>
                  <p>{product.description}</p>

                  <div className="price">
                    {formatPrice(product.price)}
                  </div>

                  <button onClick={() => addToCart(product)}>
                    AJOUTER AU PANIER ↗
                  </button>
                </article>
              ))}
          </div>
        </section>

        <section className="editorial reveal">
          <div className="editorial-image" />

          <div className="editorial-content">
            <div className="eyebrow">L'art du parfum</div>

            <h2>
              Une signature qui ne ressemble à aucune autre.
            </h2>

            <p>
              Bien plus qu'une fragrance, un parfum est une empreinte.
              Il accompagne les instants précieux et devient le reflet
              de celles et ceux qui le portent. Explorez des univers
              olfactifs uniques et trouvez votre signature.
            </p>

            <a href="#homme" className="button">
              Explorer l'univers
            </a>
          </div>
        </section>

        <section className="collection" id="homme">
          <div className="section-heading reveal">
            <div className="eyebrow">La collection masculine</div>
            <h2>Pour Lui</h2>
            <p>
              Des fragrances puissantes, raffinées et pleines de caractère.
            </p>
          </div>

          <div className="products">
            {products
              .filter((product) => product.category === "Homme")
              .map((product, index) => (
                <article
                  className="product reveal"
                  key={product.name}
                >
                  <div className="product-image">
                    <span className="product-number">
                      0{index + 1}
                    </span>

                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />
                  </div>

                  <h3>{product.name}</h3>
                  <p>{product.description}</p>

                  <div className="price">
                    {formatPrice(product.price)}
                  </div>

                  <button onClick={() => addToCart(product)}>
                    AJOUTER AU PANIER ↗
                  </button>
                </article>
              ))}
          </div>
        </section>

        <section className="quote-section reveal">
          <div className="quote-line" />

          <div className="eyebrow">
            PARFUMS DE MARLY · PARIS
          </div>

          <h2>
            Le parfum est une émotion
            <br />
            qui traverse le temps.
          </h2>

          <div className="quote-line" />
        </section>

        <section className="newsletter reveal" id="newsletter">
          <div className="eyebrow">Restez informé</div>
          <h2>Entrez dans notre univers.</h2>

          <p>
            Inscrivez-vous à notre newsletter et recevez nos actualités,
            nos nouveautés et nos inspirations autour de l'art de la parfumerie.
          </p>

          <form
            className="newsletter-form"
            onSubmit={handleNewsletter}
          >
            <input
              type="email"
              placeholder="Votre adresse e-mail"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <button type="submit">S'inscrire →</button>
          </form>

          <div id="newsletter-message" role="status">
            {newsletterMessage}
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-main">
          <div>
            <div className="footer-brand">
              PARFUMS DE MARLY
            </div>

            <p>
              Un univers de parfumerie inspiré par l'élégance,
              le savoir-faire et l'art de vivre à la française.
            </p>
          </div>

          <div className="footer-links">
            <h4>COLLECTIONS</h4>
            <a href="#femme">Pour Elle</a>
            <a href="#homme">Pour Lui</a>
            <a href="#maison">La Maison</a>
          </div>

          <div className="footer-links">
            <h4>INFORMATIONS</h4>
            <a href="#newsletter">Newsletter</a>
            <a href="#accueil">Retour en haut</a>

            <button
              className="footer-cart-link"
              onClick={() => setCartOpen(true)}
            >
              Mon panier
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          SITE DE DÉMONSTRATION — PROJET PERSONNEL NON OFFICIEL
          <br />
          Les produits et visuels présentés appartiennent à leurs propriétaires respectifs.
        </div>
      </footer>

      <div
        className={`cart-overlay ${cartOpen ? "active" : ""}`}
        onClick={() => setCartOpen(false)}
      />

      <aside className={`cart-drawer ${cartOpen ? "active" : ""}`}>
        <div className="cart-header">
          <h2>Votre panier</h2>

          <button
            className="close-cart"
            onClick={() => setCartOpen(false)}
            aria-label="Fermer le panier"
          >
            ×
          </button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart">
              Votre panier est encore vide.
              <br />
              Laissez-vous tenter par une fragrance.
            </div>
          ) : (
            cart.map((item) => (
              <div className="cart-item" key={item.name}>
                <img src={item.image} alt={item.name} />

                <div>
                  <h3>{item.name}</h3>

                  <div className="cart-item-price">
                    {formatPrice(item.price)}
                  </div>

                  <div className="quantity-controls">
                    <button
                      onClick={() =>
                        changeQuantity(item.name, -1)
                      }
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        changeQuantity(item.name, 1)
                      }
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="remove-item"
                    onClick={() => removeFromCart(item.name)}
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="cart-subtotal">
            <span>Sous-total</span>
            <strong>{formatPrice(totalPrice)}</strong>
          </div>

          <p className="cart-note">
            Les frais de livraison seront calculés lors de la prochaine étape.
          </p>

          <button
            className="checkout-button"
            onClick={goToCheckout}
          >
            PASSER À LA COMMANDE
          </button>
        </div>
      </aside>

      <div
        className={`cart-feedback ${feedback ? "show" : ""}`}
        role="status"
      >
        {feedback}
      </div>
    </>
  );
}
