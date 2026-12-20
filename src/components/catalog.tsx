import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Sparkles,
  Scissors,
  Droplets,
  ShoppingBag,
  Flower2,
  WandSparkles,
} from "lucide-react";
import { site, whatsappUrl, infoWhatsapp } from "@/config/site";
import { WhatsAppIcon } from "./site-layout";
export function SectionHeading({
  eyebrow,
  title,
  to,
  link = "Voir tout",
}: {
  eyebrow: string;
  title: string;
  to: "/" | "/services" | "/boutique" | "/galerie";
  link?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      <Link to={to}>
        {link} <ArrowRight size={17} />
      </Link>
    </div>
  );
}
export function Placeholder({ type = "braids", label }: { type?: string; label: string }) {
  const Icon =
    type === "makeup"
      ? WandSparkles
      : type === "Shampoings" || type === "Huiles et sérums"
        ? Droplets
        : type === "Accessoires beauté"
          ? ShoppingBag
          : type === "Perruques"
            ? Flower2
            : Scissors;
  return (
    <div
      className={`visual-placeholder ${type === "makeup" ? "makeup-visual" : ""}`}
      role="img"
      aria-label={`Visuel à venir : ${label}`}
    >
      <span className="placeholder-ring">
        <Icon size={43} strokeWidth={1} />
      </span>
      <span className="visual-sparkle">✧</span>
      <span className="placeholder-label">LINA HAIR</span>
    </div>
  );
}
export function ServiceCard({ service }: { service: (typeof site.services)[number] }) {
  return (
    <article className="catalog-card">
      <Placeholder type={service.icon} label={service.name} />
      <div className="card-body">
        <h3>{service.name}</h3>
        <p>{service.description}</p>
        <span className="price-label">Tarif sur demande</span>
        <Link to="/reservation" search={{ service: service.name }} className="card-link">
          Réserver ce service <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}
export function ProductCard({ product }: { product: (typeof site.products)[number] }) {
  return (
    <article className="catalog-card product-card">
      <div className="product-visual">
        <Placeholder type={product.category} label={product.name} />
        <span className="product-badge">{product.category}</span>
      </div>
      <div className="card-body">
        <h3>{product.name}</h3>
        <span className="price-label">Prix sur demande</span>
        <a
          href={whatsappUrl(`Bonjour Lina Hair, je suis intéressée par : ${product.name}`)}
          target="_blank"
          rel="noopener noreferrer"
          className="product-order"
        >
          <WhatsAppIcon size={18} />
          Commander sur WhatsApp
        </a>
      </div>
    </article>
  );
}
export function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="container">
        <Sparkles className="gold-text" size={30} />
        <p className="eyebrow">VOTRE PROCHAIN MOMENT BEAUTÉ</p>
        <h2>{site.copy.ctaTitle}</h2>
        <p>{site.copy.ctaText}</p>
        <a className="pink-button" href={infoWhatsapp()} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          Discutons sur WhatsApp <ArrowRight size={18} />
        </a>
        <span className="cta-decoration">✧</span>
      </div>
    </section>
  );
}
export function PageIntro({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <section className="page-intro">
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <div className="gold-rule" />
        <p>{text}</p>
      </div>
    </section>
  );
}
