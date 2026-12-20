# Ascension Club · Site et appli vitrine

Ouvre [la page de vente](public/index.html) ou [la version anglaise](public/en.html) dans un navigateur. Les photos et les polices sont locales. Le dossier [apercus](apercus/) contient les captures de la [page complète sur mobile](apercus/vente.png), du [défilement](apercus/defilement.png), des [prix à 320 px](apercus/prix-320.png) et de [l’accueil sur ordinateur](apercus/accueil-1440.png).

**Aucun achat ni compte réel.** « Voir l’appli » et « Essayer l’appli » ouvrent [la vitrine interactive](public/app.html). La première visite propose un test, un programme et des jours de séance. Utilise Moi puis Mon profil pour effacer les données de démonstration.

## Reprendre le projet

Avec Git et Node.js 22 ou plus récent, lance ces commandes dans un terminal.

```sh
git clone https://github.com/Kutadzn/Noe.git
cd Noe
npm run dev
```

Ouvre l’adresse affichée dans le terminal. Le projet utilise uniquement les modules fournis par Node.js. Tu peux démarrer sans installer de dépendances, créer de fichier `.env` ni configurer de compte Stripe ou Supabase.

Pour proposer une modification, crée une branche de travail. Après tes changements, lance `npm run build` et inclus les pages régénérées dans ton commit. Le dossier `public/` contient la version statique complète.

## Aperçu et partage depuis VS Code

Ouvre le dossier contenant `package.json` et lance la commande souhaitée dans le terminal intégré. Node.js 22 ou plus récent suffit sur Windows x64. Aucun `npm install` à faire.

- `npm run dev` ouvre un serveur local avec rechargement automatique. Clique sur l’adresse du terminal, normalement http://127.0.0.1:5173/.
- `npm run share` démarre son propre serveur et affiche un lien temporaire Cloudflare. Toute personne ayant le lien peut voir le site, y compris les mentions légales et la démo.
- `npm run share -- ami@exemple.fr` limite l’accès à l’adresse indiquée. Remplace-la par celle du destinataire. Tu peux ajouter d’autres adresses séparées par des espaces.

Garde le PC allumé et le terminal ouvert. Arrête le partage avec Ctrl+C dans ce terminal. Un nouveau lancement crée un nouveau lien. Le projet Cloudflare Pages en production reste inchangé.

Sur Windows x64, la première utilisation du partage télécharge le binaire officiel cloudflared dans `.tools` si nécessaire et vérifie son empreinte. Sur les autres systèmes, installe cloudflared dans le PATH.

## Modifier le site

Les pages de vente et les textes légaux sont générés depuis `src` et `build.mjs`. Modifie directement ces sources, le CSS ou le JavaScript. Les serveurs les surveillent. Pour régénérer les pages sans ouvrir de serveur, lance `npm run build`.

| Fichier | Rôle |
| --- | --- |
| [src/club.mjs](src/club.mjs) | Prix, liens vers la démo, domaine, programmes, formations et nombre de leçons. |
| [src/copy.mjs](src/copy.mjs) | Textes français et anglais. |
| [src/legal.mjs](src/legal.mjs) | CGV et mentions légales des deux langues. |
| [build.mjs](build.mjs) | Structure des pages et métadonnées de partage. |
| [public/style.css](public/style.css) et [public/site.js](public/site.js) | Présentation, animations, choix des offres et navigation. |
| [public/language.js](public/language.js) | Fondu de 220 ms entre langues, avec conservation de la position, de la formule et des rubriques ouvertes. Le changement est instantané en mode de mouvement réduit. |
| [PLAN.md](PLAN.md) et [DESIGN.md](DESIGN.md) | Étapes du projet et charte. |

## Application

Les écrans sont dans [app.html](public/app.html), [app.js](public/app.js) et [app.css](public/app.css). Le générateur produit également le catalogue bilingue à partir de [club.mjs](src/club.mjs).

Le test et les recommandations sont illustratifs. Les six programmes partagent une séance d’exemple. Les neuf formations et cinq masterclasses présentent des extraits de démonstration. Aucune leçon privée ni vidéo de membre n’est distribuée. Les recettes restent à fournir. Les photos, messages, records et séances restent dans le stockage local du navigateur, sans synchronisation ni protection par compte. Utilise des données fictives. Chaque adresse de partage temporaire dispose de son propre stockage.

## Vérifications

- Parcours de première ouverture, séance, validation des séries, repos, reprise, bilan, journal et records.
- Choix de formule, expiration et réactivation simulées. Aucun lien de paiement, aucun appel à Supabase.
- Navigation en français et anglais dans Chrome à 320, 375, 390 et 430 px et sur ordinateur. Test hors ligne après chargement en ligne.
- Le manifeste et le cache hors ligne nécessitent HTTPS ou localhost. Installation sur téléphone physique et synthèse vocale sur les appareils des visiteurs à vérifier.
- Pour toute publication commerciale, revoir les textes légaux, les avis et les prérequis, et remplacer les simulations par des services sécurisés. Ne jamais déposer de contenu réservé aux abonnés dans le dossier public.
