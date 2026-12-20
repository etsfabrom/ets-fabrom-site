# ETS FABROM

Portail institutionnel React + TypeScript + Vite des Établissements Fabrice Oredy Musanda.

## Développement

```bash
npm install
npm run dev
```

## Production

```bash
npm run build
npm run preview
```

Le dossier `dist/` peut être publié sur un hébergement web classique.

## Logos

Les logos officiels sont placés dans `public/logos/`. Le logo officiel Fabrom Accademie n’était pas joint au projet : son emplacement est donc réservé sans redessin ni remplacement provisoire.

## Déploiement

Configurer l’hébergement pour rediriger les routes React vers `index.html`. Remplacer l’URL de base `https://www.etsfabrom.com` dans `public/robots.txt` et `public/sitemap.xml` si le domaine final diffère.

## Formulaires

Les formulaires ouvrent actuellement l’application de messagerie de l’utilisateur avec les informations saisies. Pour un envoi direct sans application locale, connecter les formulaires à une API ou à un service de formulaires validé côté serveur.

## Actualités WordPress

La page Actualités charge les articles depuis `https://etsfabrom.com/wp-json/wp/v2/posts?_embed&per_page=12`. L’API doit être activée sur l’installation WordPress et autoriser les requêtes cross-origin si nécessaire.
