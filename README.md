# FABROM ACADÉMIE

Application web de formation en ligne construite avec React, TypeScript, Vite et Tailwind CSS. Les cours, inscriptions et données étudiantes proviennent du plugin WordPress Oredy Class ; l’administration des formateurs reste sur WordPress.

## Développement

Prérequis : Node.js 18+ et npm.

```sh
npm ci
npm run dev
```

Le serveur Vite est disponible sur `http://localhost:5173`. Si ce port est occupé, Vite sélectionne automatiquement le suivant.

## Configuration WordPress

L’application utilise `https://acca.etsfabrom.com` par défaut. Pour viser une autre installation, copiez `.env.example` vers `.env` et définissez `VITE_WORDPRESS_API_URL`. Les fichiers `.env` locaux ne sont pas suivis par Git.

L’origine du site doit être autorisée dans les réglages CORS du plugin Oredy Class. Les appels authentifiés nécessitent notamment l’en-tête `Authorization` et la méthode `PATCH`. Les essais de connexion réels dépendent d’un compte étudiant et des réglages de l’hébergement.

## Vérifications

```sh
npm test
npm run lint
npm run build
```

Les tests couvrent le contexte d’authentification de l’académie et le client/configuration WordPress.
