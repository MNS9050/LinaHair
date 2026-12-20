import { createFileRoute } from "@tanstack/react-router";
import { site, pageHead, infoWhatsapp } from "@/config/site";
import { ProductCard, PageIntro } from "@/components/catalog";
import { WhatsAppIcon } from "@/components/site-layout";
export const Route = createFileRoute("/boutique")({
  validateSearch: (search: Record<string, unknown>): { categorie?: string } =>
    typeof search["categorie"] === "string" ? { categorie: search["categorie"] } : {},
  head: () =>
    pageHead(
      "Notre boutique",
      "Mèches naturelles, Afro Kinky, perruques et soins capillaires à Dakar. Découvrez la boutique Lina Hair et commandez sur WhatsApp, sans paiement en ligne.",
      "/boutique",
    ),
  component: ShopPage,
});
function ShopPage() {
  const { categorie } = Route.useSearch();
  const navigate = Route.useNavigate();
  const active = site.categories.includes(categorie ?? "") ? categorie : undefined;
  const products = site.products.filter((p) => !active || p.category === active);
  return (
    <>
      <PageIntro
        eyebrow="VOS ESSENTIELS BEAUTÉ"
        title="La boutique Lina Hair"
        text="De belles matières, des textures naturelles et des soins pour prendre soin de vous."
      />
      <section className="container section">
        <div className="filters" aria-label="Catégories de produits">
          {["Tout voir", ...site.categories].map((c) => (
            <button
              key={c}
              className={c === (active ?? "Tout voir") ? "selected" : ""}
              onClick={() =>
                navigate({ to: ".", search: c === "Tout voir" ? {} : { categorie: c } })
              }
              aria-pressed={c === (active ?? "Tout voir")}
            >
              {c}
            </button>
          ))}
        </div>
        <p className="results-count">{products.length} produits à découvrir · Prix sur demande</p>
        <div className="card-grid">
          {products.map((p) => (
            <ProductCard key={p.name} product={p} />
          ))}
        </div>
      </section>
      <section className="final-cta">
        <div className="container">
          <p className="eyebrow">NOUS SOMMES À VOTRE ÉCOUTE</p>
          <h2>{site.copy.shopHelp}</h2>
          <p>{site.copy.shopHelpText}</p>
          <a
            className="pink-button"
            href={infoWhatsapp()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            Parlons de tes envies
          </a>
        </div>
      </section>
    </>
  );
}
