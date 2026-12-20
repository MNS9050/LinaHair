import logo from "@/assets/logo-navbar.png";
import home from "@/assets/banniere-accueil.jpg";
import servicesImage from "@/assets/banniere-services.jpg";
import g1 from "@/assets/galerie-1.jpg";
import g2 from "@/assets/galerie-2.jpg";
import g3 from "@/assets/galerie-3.jpg";
import g4 from "@/assets/galerie-4.jpg";

export const SENEGAL_WHATSAPP = "221781743577";
export const CANADA_WHATSAPP: string = "";
export const site = {
  name: "Lina Hair",
  slogan: "Sublimez votre beauté naturelle",
  subtitle: "Tresses africaines, mèches naturelles et maquillage professionnel à Dakar",
  announcement: "Salon à Dakar • Réservation rapide via WhatsApp • Mèches 100 % naturelles",
  address: "Route de Parcelles, Rond Point Unité 26, à côté de la pharmacie Ceerno Yaal, Dakar",
  shortAddress: "Route de Parcelles · Unité 26, Dakar",
  canadaAddress: "",
  hours: "Horaires à confirmer",
  email: "linasellafrica@gmail.com",
  phone: "+221 78 174 35 77",
  maps: "https://maps.app.goo.gl/6fgBwPftNj9ZYLQD7?g_st=ic",
  mapEmbed:
    "https://www.google.com/maps?q=Route+de+Parcelles+Rond+Point+Unité+26+Dakar+Sénégal&output=embed",
  socials: {
    Instagram: "https://www.instagram.com/linasellafrica",
    Facebook: "https://www.facebook.com/linasell.africa",
    TikTok: "https://www.tiktok.com/@linahairdk",
  },
  images: { logo: logo, home: home, services: servicesImage },
  about:
    "Chez Lina Hair, la beauté afro se vit avec passion. Nous prenons le temps de vous écouter, de comprendre vos envies et de vous accompagner vers une coiffure qui vous ressemble. Des tresses aux mèches naturelles, jusqu’au maquillage de vos plus beaux moments, chaque détail compte. Notre ambition : vous offrir une parenthèse chaleureuse, un travail soigné et le plaisir de vous sentir pleinement vous-même.",
  values: [
    { name: "Qualité", description: "Des gestes précis et des produits choisis avec soin." },
    { name: "Élégance", description: "Une beauté qui révèle votre personnalité." },
    { name: "Écoute", description: "Vos envies, votre confort, votre style." },
    { name: "Professionnalisme", description: "Une attention sincère à chaque étape." },
  ],
  reassurance: [
    "Coiffeuses expertes",
    "Mèches naturelles de qualité",
    "Réponse rapide sur WhatsApp",
    "Service soigné",
  ],
  services: [
    {
      name: "Tresses africaines",
      description: "Un savoir-faire qui sublime la beauté de vos cheveux.",
      icon: "braids",
    },
    {
      name: "Box Braids",
      description: "Des tresses intemporelles, pour un style qui vous ressemble.",
      icon: "braids",
    },
    {
      name: "Knotless Braids",
      description: "Des tresses légères au rendu naturel et délicat.",
      icon: "braids",
    },
    {
      name: "Cornrows",
      description: "Des lignes soignées, des créations pleines de caractère.",
      icon: "braids",
    },
    {
      name: "Crochet Braids",
      description: "Volume et texture pour changer de look avec élégance.",
      icon: "braids",
    },
    {
      name: "Vanilles",
      description: "De jolies torsades pour mettre en valeur votre beauté afro.",
      icon: "braids",
    },
    {
      name: "Maquillage événementiel",
      description: "Une mise en beauté lumineuse pour vos occasions spéciales.",
      icon: "makeup",
    },
    {
      name: "Maquillage mariage",
      description: "Un maquillage raffiné pour sublimer votre grand jour.",
      icon: "makeup",
    },
  ],
  categories: [
    "Mèches naturelles",
    "Afro Kinky",
    "Perruques",
    "Shampoings",
    "Huiles et sérums",
    "Accessoires beauté",
  ],
  products: [
    { name: "Mèches naturelles ondulées", category: "Mèches naturelles" },
    { name: "Mèches naturelles lisses", category: "Mèches naturelles" },
    { name: "Afro Kinky — texture naturelle", category: "Afro Kinky" },
    { name: "Afro Kinky — volume intense", category: "Afro Kinky" },
    { name: "Perruque ondulée", category: "Perruques" },
    { name: "Perruque lisse", category: "Perruques" },
    { name: "Shampoing douceur", category: "Shampoings" },
    { name: "Shampoing hydratant", category: "Shampoings" },
    { name: "Huile nourrissante", category: "Huiles et sérums" },
    { name: "Sérum éclat", category: "Huiles et sérums" },
    { name: "Bonnet en satin", category: "Accessoires beauté" },
    { name: "Brosse démêlante", category: "Accessoires beauté" },
  ],
  gallery: [
    {
      src: g1,
      alt: "Réalisation de tresses aux finitions soignées chez Lina Hair",
      name: "La beauté du détail",
      service: "Vanilles",
    },
    {
      src: g2,
      alt: "Coiffure longue avec boucles au salon Lina Hair",
      name: "Des boucles pleines de vie",
      service: "Crochet Braids",
    },
    {
      src: g3,
      alt: "Tresses avec pointes bouclées réalisées chez Lina Hair",
      name: "Naturellement vous",
      service: "Vanilles",
    },
    {
      src: g4,
      alt: "Longues tresses et boucles au salon Lina Hair Dakar",
      name: "L’élégance au quotidien",
      service: "Tresses africaines",
    },
  ],
  copy: {
    servicesTitle: "Un savoir-faire, votre beauté",
    shopTitle: "Le meilleur pour vos cheveux",
    galleryTitle: "De belles histoires de cheveux",
    ctaTitle: "Prête à te faire belle ?",
    ctaText: "Une envie, une question ou un nouveau look ? Parlons-en ensemble.",
    shopHelp: "Tu ne trouves pas ce que tu cherches ?",
    shopHelpText: "On te le cherche sur WhatsApp.",
    footerText: "La beauté afro, avec passion. Votre salon de coiffure et boutique beauté à Dakar.",
  },
};
export const navigation = [
  { to: "/", label: "Accueil" },
  { to: "/a-propos", label: "À propos" },
  { to: "/services", label: "Services" },
  { to: "/boutique", label: "Boutique" },
  { to: "/galerie", label: "Galerie" },
  { to: "/reservation", label: "Réservation" },
  { to: "/contact", label: "Contact" },
] as const;
export function whatsappUrl(message: string, number = SENEGAL_WHATSAPP) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
export const infoWhatsapp = () =>
  whatsappUrl("Bonjour Lina Hair, j'aimerais avoir des informations.");
export function pageHead(title: string, description: string, path: string) {
  return {
    meta: [
      { title: `${title} | Lina Hair Dakar` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Lina Hair Dakar` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "fr_FR" },
      { property: "og:url", content: path },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: path }],
  };
}
