# IKAM SARL — site vitrine

Astro 7 + Tailwind CSS 4. Une page d'accueil (Accueil, À propos, Activités, Pourquoi nous, Partenariats, Contact) et une page Mentions légales.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # sortie statique dans dist/
```

## À modifier

- **Coordonnées** (adresse, téléphone, e-mail) : `src/data/site.ts`, champ `contact`. Tant que l'e-mail est vide, le formulaire de contact affiche un message d'attente.
- **Tous les textes** (activités, valeurs, engagements) sont dans `src/data/site.ts`.
- **Police Neue Power** (titres de la charte) : sous licence, non incluse. Ajoutez le fichier dans `public/fonts/` avec un `@font-face` dans `src/styles/global.css` ; la variable `--font-display` l'utilise déjà. Sinon, Montserrat (police primaire) est utilisée.

## Charte

Couleurs dans `src/styles/global.css` (`navy #092A3B`, `gold #D9A75A`, `emerald #06644B`, `coral #FF5722`, `cream #FDFEEC`, `marine #000080`).
Logo vectorisé depuis le PDF de la charte : `src/components/Logo.astro` (variantes `horizontal`, `symbol`, `wordmark`).
