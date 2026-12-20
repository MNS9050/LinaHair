import { createFileRoute } from "@tanstack/react-router";
import { site, pageHead } from "@/config/site";
import { ServiceCard, FinalCTA } from "@/components/catalog";
export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      "Nos services",
      "Tresses africaines Dakar, box braids, knotless braids, cornrows, vanilles et maquillage mariage : découvrez les services Lina Hair.",
      "/services",
    ),
  component: ServicesPage,
});
function ServicesPage() {
  return (
    <>
      <section className="services-hero">
        <img
          src={site.images.services}
          alt="Les coiffeuses Lina Hair au travail dans le salon"
          fetchPriority="high"
        />
        <div />
        <header>
          <p className="eyebrow">DES MAINS EXPERTES, UN STYLE UNIQUE</p>
          <h1>Nos services</h1>
          <p>De la première tresse à la touche finale, votre beauté mérite le meilleur.</p>
        </header>
      </section>
      <section className="container section">
        <div className="center-heading">
          <p className="eyebrow">COIFFURE & MAQUILLAGE</p>
          <h2>À chaque envie, son style</h2>
          <p>
            Choisissez votre prestation. Nous vous conseillons et confirmons le tarif sur WhatsApp.
          </p>
        </div>
        <div className="card-grid">
          {site.services.map((s) => (
            <ServiceCard key={s.name} service={s} />
          ))}
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
