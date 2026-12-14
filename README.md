# Portfolio FAYA Esso-Rong Lazare

Portfolio personnel construit avec React et Vite.

## Lancer le projet en local

1. Installer Node.js (version compatible avec Vite 8).
2. Dans le dossier du projet, exécuter `npm install`.
3. Démarrer le serveur avec `npm run dev`.
4. Créer la version de production avec `npm run build`.

## Personnalisation

- Les projets sont déclarés dans `src/data/projects.js`. Pour associer chaque carte à un dépôt précis, remplacer la propriété `github` de chaque projet par l'URL exacte de son dépôt GitHub.
- Les certifications initiales sont dans `src/data/certificationsData.js`. L'interface « Gérer les certifications » permet aussi d'ajouter, modifier et supprimer des fiches. Ces modifications sont enregistrées dans le `localStorage` du navigateur courant : elles ne sont pas partagées avec les autres visiteurs et ne mettent pas à jour le serveur. Une gestion commune en production nécessite un backend, une base de données et une authentification administrateur.
- Les images et le CV existants ont été conservés dans les dossiers `src/assets` et `src/public`.

## Publication

Cette archive est une copie de travail indépendante. Elle ne modifie aucun dépôt GitHub ni site hébergé automatiquement.

## Modifier les destinataires du formulaire de contact

Les coordonnées sont centralisées dans `src/config/contact.js` :

- `email` : adresse qui reçoit les demandes envoyées par e-mail ;
- `whatsappNumber` : numéro WhatsApp au format international, chiffres uniquement (ex. `22890000000`, sans `+`, espaces ni tirets).

Après modification de ces deux valeurs, relancez le projet pour tester, puis republiez le site pour appliquer les changements en ligne.

**Fonctionnement de l'envoi :** le choix e-mail ouvre le logiciel de messagerie du visiteur avec le destinataire, l'objet et le texte déjà renseignés. Le choix WhatsApp ouvre une conversation avec le numéro configuré et le message prérempli. Dans les deux cas, le visiteur doit confirmer lui-même l'envoi. Ce formulaire fonctionne sans serveur, mais ne transmet pas les messages silencieusement en arrière-plan.

## Configuration du contact et du CV

- **E-mail / WhatsApp** : modifier `src/config/contact.js`. Le bouton e-mail ouvre Gmail dans un nouvel onglet avec le message prérempli ; le visiteur confirme l'envoi dans Gmail.
- **CV** : placer le PDF dans `public/`, puis modifier `CV_FILE_PATH` dans `src/config/cv.js` si le nom change. Exemple : `public/mon-cv.pdf` correspond à `CV_FILE_PATH = "/mon-cv.pdf"`.
- **Couleurs diagonales** : modifier les couleurs dans `src/styles/globals.css`. L'ordre rouge/violet s'inverse automatiquement d'une section à l'autre.
