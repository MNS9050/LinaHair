import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import {
  Menu,
  X,
  ArrowUpRight,
  Home,
  Scissors,
  ShoppingBag,
  MapPin,
  Instagram,
  Facebook,
} from "lucide-react";
import { site, navigation, infoWhatsapp } from "@/config/site";
export function WhatsAppIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <path d="M20.5 11.6a8.5 8.5 0 0 1-12.8 7.3L3 20l1.2-4.6A8.5 8.5 0 1 1 20.5 11.6Z" />
      <path d="M8 7.3c-1.5 2 1.7 6.5 4.8 7.5 1.3.4 2.5-.4 2.8-1.3l-2.3-1.2-1 1c-1.4-.6-2.6-1.8-3.2-3.2l.8-1L8.8 7Z" />
    </svg>
  );
}
export function SocialLinks() {
  return (
    <div className="socials">
      {Object.entries(site.socials).map(([name, url]) => (
        <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}>
          {name === "Instagram" ? (
            <Instagram size={19} />
          ) : name === "Facebook" ? (
            <Facebook size={19} />
          ) : (
            <span className="tiktok">♪</span>
          )}
        </a>
      ))}
    </div>
  );
}
export function SiteLayout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const location = useLocation();
  useEffect(() => {
    setReady(true);
  }, []);
  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
              entry.target.animate(
                [
                  { opacity: 0.6, transform: "translateY(13px)" },
                  { opacity: 1, transform: "translateY(0)" },
                ],
                { duration: 600, easing: "ease-out" },
              );
            }
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);
  return (
    <div data-testid={ready ? "site-ready" : "site-loading"}>
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <header className="site-header">
        <div className="announcement">
          <span>✦</span> {site.announcement} <span>✦</span>
        </div>
        <div className="nav-wrap">
          <Link to="/" className="brand" aria-label="Lina Hair — Accueil">
            <img src={site.images.logo} alt="Lina Hair" />
          </Link>
          <nav className="desktop-nav" aria-label="Navigation principale">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={location.pathname === item.to ? "active" : ""}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link to="/reservation" className="gold-button header-book">
            Réserver <ArrowUpRight size={16} />
          </Link>
          <button
            className="menu-toggle"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav className="mobile-menu" aria-label="Menu mobile">
            {navigation.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </header>
      <main id="contenu" key={location.pathname}>
        {children}
      </main>
      <footer>
        <div className="container footer-grid">
          <div>
            <img className="footer-logo" src={site.images.logo} alt="Lina Hair" loading="lazy" />
            <p>{site.copy.footerText}</p>
            <SocialLinks />
          </div>
          <div>
            <h3>Explorez Lina Hair</h3>
            <div className="footer-links">
              {navigation.map((item) => (
                <Link key={item.to} to={item.to}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3>Rendez-vous à Dakar</h3>
            <p className="icon-line">
              <MapPin size={20} />
              {site.address}
            </p>
            <a href="tel:+221781743577">{site.phone}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <p>{site.hours}</p>
          </div>
          <div>
            <h3>Et bientôt au Canada</h3>
            <p>Ottawa-Gatineau</p>
            <span className="coming-badge">Bientôt disponible</span>
            <p>La même passion, de nouveaux horizons.</p>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 Lina Hair. Tous droits réservés.</span>
          <span>
            Fait avec soin, pour votre beauté <span className="gold-text">✦</span>
          </span>
        </div>
      </footer>
      <a
        className="floating-whatsapp"
        href={infoWhatsapp()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter Lina Hair sur WhatsApp"
      >
        <WhatsAppIcon size={30} />
      </a>
      <nav className="bottom-nav" aria-label="Navigation mobile">
        <Link to="/">
          <Home size={21} />
          Accueil
        </Link>
        <Link to="/services">
          <Scissors size={21} />
          Services
        </Link>
        <Link to="/boutique">
          <ShoppingBag size={21} />
          Boutique
        </Link>
        <a href={infoWhatsapp()} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          WhatsApp
        </a>
      </nav>
    </div>
  );
}
