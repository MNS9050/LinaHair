# Lina Hair

Site vitrine de **Lina Hair**, salon de coiffure et boutique beauté à Dakar (bientôt à Ottawa-Gatineau).

7 pages : Accueil, À propos, Services, Boutique, Galerie, Réservation, Contact. Toute la prise de contact passe par WhatsApp, sans backend ni paiement en ligne.

## Modifier le contenu

Tout le contenu (numéros WhatsApp, adresse, horaires, réseaux sociaux, services, produits, photos de la galerie) se modifie dans `src/config/site.ts`.
Pour activer le Canada, renseigner `CANADA_WHATSAPP` (format international sans « + »).
Les images sont dans `src/assets/`.

## Lancer le projet

```bash
npm install
npm run dev     # développement
npm run build   # version de production
```

Stack : React, TanStack Start / Router, Tailwind CSS, shadcn/ui, react-hook-form + zod.
