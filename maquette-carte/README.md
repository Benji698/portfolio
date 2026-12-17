# Maquette « La tournée » du portfolio

Deuxième maquette, à côté de la maquette Prisma (`../maquette-prisma`). Elle garde le style sombre et crème de Prisma
et y ajoute une visite guidée en forme de carte, inspirée de la carte marine de mingshendu.com.
Le contenu est repris tel quel du vrai portfolio (`../index.html`), qui n'est pas modifié.

## L'idée

Le parcours devient un itinéraire : dix étapes, du Bac STMG aux projets BTS, posées comme des îles sur une carte.
En faisant défiler la page, un véhicule va d'une île à l'autre. C'est un camion de livraison sur le terrain (CARSO, GEODIS, TEA Lyon),
puis un ordinateur à partir de la Nexa Digital School : c'est le virage « Du terrain à l'informatique ».

- **Quatre régions** : les études, le terrain, l'informatique, les réalisations.
- **Une scène par île**, tirée des données : le tampon 2021 du bac, les 40 places du parc TEA Lyon qui se remplissent,
  les 14 compétences du BTS en 3 blocs, le rythme 3 jours / 2 jours de l'alternance, les 6 rubriques du portfolio,
  le bouclier et les 5 niveaux de CyberGarde, le chantier « À venir » des projets BTS.
- **Une fiche par étape** : titre, chiffre clé avec sa source, texte, compétences, liens.
- **Une quête** : les compétences mobilisées par les réalisations s'allument au fil des étapes visitées.
- **Une vue d'ensemble** (bouton « Carte ») et une liste complète en fin de page (« Dix étapes, une reconversion »).
- L'écran de chargement distribue les dix étapes comme un jeu de cartes autour d'une boussole.
- Les animations sont réduites si le système le demande.

## Technique

- React 18 + Vite + TypeScript + Tailwind CSS 3, framer-motion, lucide-react
- Le texte est dans `src/data.ts` ; la tournée (îles, positions, chiffres) est à la fin de ce fichier
- La carte est dans `src/tour/` : `Tour.tsx` (défilement, caméra, interface), `Carte.tsx` (le dessin), `Decor.tsx` (les scènes),
  `FicheArret.tsx` (la fiche), `Loader.tsx` (le chargement)

```bash
npm install
npm run dev
```

`npm run build` produit le site dans `dist/`, `npm run build:single` un seul fichier HTML dans `dist-single/`.
La vidéo d'accueil (`public/hero.mp4`) est la même que dans la maquette Prisma.

## Aperçus

Captures dans `apercus/` (ordinateur et mobile).
