import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Expand, ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { site, pageHead } from "@/config/site";
import { PageIntro, FinalCTA } from "@/components/catalog";
export const Route = createFileRoute("/galerie")({
  head: () =>
    pageHead(
      "Notre galerie",
      "Découvrez les réalisations Lina Hair à Dakar : coiffures afro, tresses et boucles. Trouvez votre inspiration et réservez votre prochain style.",
      "/galerie",
    ),
  component: GalleryPage,
});
function GalleryPage() {
  const [index, setIndex] = useState<number | null>(null);
  const photo = index === null ? undefined : site.gallery[index];
  const move = (direction: number) =>
    setIndex((i) => (i === null ? 0 : (i + direction + site.gallery.length) % site.gallery.length));
  return (
    <>
      <PageIntro
        eyebrow="L’INSPIRATION COMMENCE ICI"
        title="Notre galerie"
        text="Des styles uniques, des cheveux sublimés. Découvrez le savoir-faire Lina Hair en images."
      />
      <section className="container section">
        <div className="masonry">
          {site.gallery.map((p, i) => (
            <article key={p.src} className="gallery-card">
              <button onClick={() => setIndex(i)} aria-label={`Agrandir : ${p.name}`}>
                <img src={p.src} alt={p.alt} loading="lazy" />
                <span>
                  <Expand size={21} />
                </span>
              </button>
              <div>
                <h3>{p.name}</h3>
                <Link to="/reservation" search={{ service: p.service }} className="text-link">
                  Je veux ce style <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Dialog
        open={photo !== undefined}
        onOpenChange={(value) => {
          if (!value) setIndex(null);
        }}
      >
        <DialogContent
          className="gallery-dialog"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") move(-1);
            if (e.key === "ArrowRight") move(1);
          }}
        >
          <DialogTitle>{photo?.name}</DialogTitle>
          <DialogDescription>
            Réalisation Lina Hair · {(index ?? 0) + 1} / {site.gallery.length}
          </DialogDescription>
          <div className="lightbox-image">
            <button aria-label="Photo précédente" onClick={() => move(-1)}>
              <ChevronLeft />
            </button>
            {photo && <img src={photo.src} alt={photo.alt} />}
            <button aria-label="Photo suivante" onClick={() => move(1)}>
              <ChevronRight />
            </button>
          </div>
          <Link
            to="/reservation"
            search={{ service: photo?.service ?? "" }}
            className="pink-button"
            onClick={() => setIndex(null)}
          >
            Je veux ce style <ArrowRight size={18} />
          </Link>
        </DialogContent>
      </Dialog>
      <FinalCTA />
    </>
  );
}
