import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Scissors, Gem, MessageCircle, Heart, MapPin } from "lucide-react";
import { site, pageHead } from "@/config/site";
import { SectionHeading, ServiceCard, ProductCard, FinalCTA } from "@/components/catalog";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Coiffure afro & beauté naturelle",
      "Tresses africaines à Dakar, box braids, knotless braids, mèches naturelles et maquillage professionnel. Découvrez Lina Hair et réservez via WhatsApp.",
      "/",
    ),
  component: HomePage,
});
function HomePage() {
  const icons = [Scissors, Gem, MessageCircle, Heart];
  return (
    <>
      <section className="home-hero">
        <img
          className="hero-photo"
          src={site.images.home}
          alt="Une mise en beauté élégante, cheveux ondulés et maquillage lumineux"
          fetchPriority="high"
        />
        <div className="hero-overlay" />
        <div className="hero-content">
          <img className="hero-logo" src={site.images.logo} alt="Lina Hair" />
          <div className="hero-location">
            <span /> SALON DE COIFFURE & BOUTIQUE BEAUTÉ · DAKAR
          </div>
          <h1>
            Sublimez votre
            <br />
            <em>beauté naturelle</em>
          </h1>
          <p>{site.subtitle}</p>
          <div className="hero-actions">
            <Link to="/reservation" className="pink-button">
              Prendre rendez-vous <ArrowRight size={18} />
            </Link>
            <Link to="/boutique" className="outline-button">
              Voir la boutique <ShoppingIcon />
            </Link>
          </div>
          <div className="hero-note">
            <MapPin size={15} /> À Dakar, et bientôt à Ottawa-Gatineau
          </div>
        </div>
        <div className="hero-scroll">
          DÉCOUVRIR LINA HAIR <span>↓</span>
        </div>
      </section>
      <section className="reassurance">
        <div className="container">
          {site.reassurance.map((text, i) => {
            const Icon = icons[i] ?? Heart;
            return (
              <div key={text}>
                <Icon size={25} strokeWidth={1.4} />
                <span>{text}</span>
              </div>
            );
          })}
        </div>
      </section>
      <section className="section container reveal">
        <SectionHeading
          eyebrow="L’ART DE VOUS SUBLIMER"
          title={site.copy.servicesTitle}
          to="/services"
        />
        <p className="section-subtitle">
          Des gestes experts, des styles qui vous ressemblent. Découvrez nos essentiels.
        </p>
        <div className="card-grid">
          {site.services.slice(0, 4).map((s) => (
            <ServiceCard key={s.name} service={s} />
          ))}
        </div>
      </section>
      <section className="shop-section section reveal">
        <div className="container">
          <SectionHeading
            eyebrow="LA BOUTIQUE LINA HAIR"
            title={site.copy.shopTitle}
            to="/boutique"
          />
          <p className="section-subtitle">
            Mèches naturelles, textures afro et soins : vos essentiels beauté, sélectionnés avec
            soin.
          </p>
          <div className="card-grid">
            {[site.products[0], site.products[2], site.products[4], site.products[8]]
              .filter((p) => p !== undefined)
              .map((p) => (
                <ProductCard key={p.name} product={p} />
              ))}
          </div>
          <p className="shop-note">
            <Sparkles size={16} /> Un conseil, une envie ? Chaque commande commence par une
            conversation.
          </p>
        </div>
      </section>
      <section className="section container reveal">
        <SectionHeading
          eyebrow="NOTRE SAVOIR-FAIRE EN IMAGES"
          title={site.copy.galleryTitle}
          to="/galerie"
          link="Voir toute la galerie"
        />
        <p className="section-subtitle">
          Des finitions soignées, de la personnalité et beaucoup de passion.
        </p>
        <div className="gallery-preview">
          {site.gallery.map((photo) => (
            <Link key={photo.src} to="/galerie" className="gallery-preview-item">
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <div>
                <span>{photo.name}</span>
                <ArrowRight size={18} />
              </div>
            </Link>
          ))}
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
function ShoppingIcon() {
  return <Gem size={17} />;
}
