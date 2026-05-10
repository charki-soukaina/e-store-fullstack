import "./About.css";
import { Link } from "react-router-dom";
import { BadgeCheck, Sparkles, Truck, ShieldCheck, HeartHandshake } from "lucide-react";

export default function About() {
  return (
    <div className="about-page">
      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-overlay" />
        <div className="about-hero-content">
          <div className="about-tag">✦ Qui sommes-nous</div>
          <h1 className="about-title">
            L’art de transformer
            <span> chaque intérieur</span>
          </h1>
          <p className="about-subtitle">
            Chez E.STORE, nous croyons que la décoration ne se limite pas à embellir un espace.
            Elle raconte une histoire, révèle une personnalité et crée une atmosphère unique.
          </p>

          <div className="about-hero-actions">
            <Link to="/catalogue" className="about-btn-primary">
              Découvrir la collection
            </Link>
            <Link to="/" className="about-btn-secondary">
              Retour à l’accueil
            </Link>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="about-story">
        <div className="about-story-left">
          <div className="about-section-tag">Notre vision</div>
          <h2>
            Une décoration pensée
            <span> avec goût, émotion et exigence</span>
          </h2>
          <p>
            E.STORE est né d’une passion pour les espaces qui inspirent. Notre ambition est simple :
            proposer une sélection de pièces décoratives, de mobilier et d’accessoires qui allient
            raffinement, modernité et chaleur.
          </p>
          <p>
            Nous choisissons chaque produit avec soin pour offrir bien plus qu’un objet : une présence,
            une ambiance, une signature visuelle qui sublime votre quotidien.
          </p>
        </div>

        <div className="about-story-right">
          <div className="about-card about-card-top">
            <img src="/src/assets/images/about1.jpeg" alt="Ambiance intérieure élégante" />
          </div>
          <div className="about-card about-card-bottom">
            <img src="/src/assets/images/about2.jpeg" alt="Décoration premium" />
          </div>
          <div className="about-floating-badge">
            <span>5+</span>
            <small>ans d’inspiration</small>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="about-values">
        <div className="about-values-head">
          <div className="about-section-tag">Nos engagements</div>
          <h2>Ce qui définit notre univers</h2>
          <p>
            Chaque détail compte. C’est pourquoi nous plaçons la qualité, l’esthétique et l’expérience
            client au cœur de tout ce que nous faisons.
          </p>
        </div>

        <div className="about-values-grid">
          <div className="about-value-card">
            <div className="about-value-icon">
              <Sparkles size={30} strokeWidth={1.7} />
            </div>
            <h3>Sélection inspirée</h3>
            <p>
              Des pièces choisies pour leur élégance, leur caractère et leur capacité à transformer un intérieur.
            </p>
          </div>

          <div className="about-value-card">
            <div className="about-value-icon">
              <BadgeCheck size={30} strokeWidth={1.7} />
            </div>
            <h3>Qualité soignée</h3>
            <p>
              Nous privilégions des produits aux finitions travaillées, durables et adaptés à un usage quotidien.
            </p>
          </div>

          <div className="about-value-card">
            <div className="about-value-icon">
              <Truck size={30} strokeWidth={1.7} />
            </div>
            <h3>Livraison fiable</h3>
            <p>
              Une expérience simple, rapide et rassurante, pour recevoir vos coups de cœur dans les meilleures conditions.
            </p>
          </div>

          <div className="about-value-card">
            <div className="about-value-icon">
              <ShieldCheck size={30} strokeWidth={1.7} />
            </div>
            <h3>Achat sécurisé</h3>
            <p>
              Des transactions protégées et un parcours d’achat pensé pour être fluide, clair et serein.
            </p>
          </div>

          <div className="about-value-card">
            <div className="about-value-icon">
              <HeartHandshake size={30} strokeWidth={1.7} />
            </div>
            <h3>Relation de confiance</h3>
            <p>
              Nous voulons créer une relation durable avec nos clients, fondée sur l’écoute, la qualité et l’authenticité.
            </p>
          </div>
        </div>
      </section>

      {/* QUOTE / EXPERIENCE */}
      <section className="about-experience">
        <div className="about-experience-box">
          <p className="about-quote">
            “Un intérieur réussi n’est pas seulement beau.
            Il doit aussi être vivant, harmonieux et profondément personnel.”
          </p>
          <div className="about-quote-line" />
          <p className="about-quote-author">E.STORE — Maison & Décoration</p>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="about-cta-content">
          <div className="about-section-tag">Explorez notre monde</div>
          <h2>Prêt à révéler le style de votre intérieur ?</h2>
          <p>
            Découvrez notre catalogue et trouvez les pièces qui donneront du caractère,
            de la douceur et de l’élégance à votre maison.
          </p>

          <Link to="/catalogue" className="about-btn-primary">
            Voir nos produits
          </Link>
        </div>
      </section>
    </div>
  );
}