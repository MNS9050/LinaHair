import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Heart, MapPin } from "lucide-react";
import { site, pageHead } from "@/config/site";
import { PageIntro, FinalCTA } from "@/components/catalog";
export const Route = createFileRoute("/a-propos")({
  head: () =>
    pageHead(
      "À propos",
      "Découvrez Lina Hair, un salon chaleureux à Dakar dédié à la coiffure afro, aux mèches naturelles et à votre beauté.",
      "/a-propos",
    ),
  component: AboutPage,
});
function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="LA PASSION DE LA BEAUTÉ AFRO"
        title="La beauté, à votre image"
        text="Un lieu chaleureux, un savoir-faire soigné et toute l’attention que vous méritez."
      />
      <section className="container section about-grid">
        <div className="about-symbol">
          <Heart size={65} strokeWidth={1} />
          <span>Lina Hair</span>
          <p>Votre beauté, notre passion.</p>
        </div>
        <div>
          <p className="eyebrow">BIENVENUE CHEZ NOUS</p>
          <h2>
            Plus qu’une coiffure,
            <br />
            <em>un moment pour vous.</em>
          </h2>
          <p className="about-text">{site.about}</p>
          <Link to="/reservation" className="pink-button">
            Prendre rendez-vous <ArrowRight size={18} />
          </Link>
        </div>
      </section>
      <section className="soft-section section">
        <div className="container">
          <p className="eyebrow">CE QUI NOUS ANIME</p>
          <h2>Nos valeurs, au quotidien</h2>
          <div className="values-grid">
            {site.values.map((v, i) => (
              <article key={v.name}>
                <span className="value-number">0{i + 1}</span>
                <h3>{v.name}</h3>
                <p>{v.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="container section">
        <div className="address-panel">
          <MapPin size={34} />
          <div>
            <h2>Où nous trouver</h2>
            <p>{site.address}</p>
          </div>
          <Link to="/contact" className="text-link">
            Nous rendre visite <ArrowRight size={18} />
          </Link>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
