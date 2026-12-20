import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";
import { site, pageHead, infoWhatsapp, CANADA_WHATSAPP, whatsappUrl } from "@/config/site";
import { PageIntro } from "@/components/catalog";
import { SocialLinks, WhatsAppIcon } from "@/components/site-layout";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact & accès",
      "Contactez Lina Hair à Dakar, Route de Parcelles, Rond Point Unité 26. Adresse, itinéraire et réservation WhatsApp au +221 78 174 35 77.",
      "/contact",
    ),
  component: ContactPage,
});
function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="PARLONS BEAUTÉ"
        title="Restons en contact"
        text="Une question, une envie ou simplement besoin d’un conseil ? Nous sommes là pour vous."
      />
      <section className="container section contact-grid">
        <article className="contact-card">
          <span className="location-label">🇸🇳 SÉNÉGAL</span>
          <h2>Rendez-vous à Dakar</h2>
          <p className="icon-line">
            <MapPin />
            {site.address}
          </p>
          <a className="icon-line" href="tel:+221781743577">
            <Phone />
            {site.phone}
          </a>
          <a className="icon-line" href={`mailto:${site.email}`}>
            <Mail />
            {site.email}
          </a>
          <p className="icon-line">
            <Clock />
            {site.hours}
          </p>
          <a
            href={infoWhatsapp()}
            target="_blank"
            rel="noopener noreferrer"
            className="pink-button"
          >
            <WhatsAppIcon />
            Écrire sur WhatsApp
          </a>
          <div className="contact-socials">
            <p>Retrouvez-nous aussi sur</p>
            <SocialLinks />
          </div>
        </article>
        <div className="map-card">
          <iframe
            sandbox="allow-scripts allow-popups"
            src={site.mapEmbed}
            title="Emplacement du salon Lina Hair à Dakar"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a href={site.maps} target="_blank" rel="noopener noreferrer" className="pink-button">
            Itinéraire <ArrowUpRight size={18} />
          </a>
        </div>
        <article className="canada-panel">
          <span className="location-label">🇨🇦 CANADA</span>
          <h2>Ottawa-Gatineau</h2>
          {CANADA_WHATSAPP ? (
            <>
              <p>{site.canadaAddress}</p>
              <a
                href={whatsappUrl("Bonjour Lina Hair Ottawa-Gatineau", CANADA_WHATSAPP)}
                target="_blank"
                rel="noopener noreferrer"
                className="pink-button"
              >
                Écrire sur WhatsApp
              </a>
            </>
          ) : (
            <>
              <span className="coming-badge">Bientôt disponible</span>
              <p>
                La beauté Lina Hair s’apprête à traverser les frontières. Nos coordonnées seront
                bientôt disponibles ici.
              </p>
            </>
          )}
        </article>
      </section>
    </>
  );
}
