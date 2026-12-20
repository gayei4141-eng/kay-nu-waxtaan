# Kay Ñu Waxtaan 🇸🇳

Une application gratuite de discussion aléatoire entre personnes au Sénégal. Elle ne demande ni nom réel, ni numéro de téléphone, ni inscription. Le pseudonyme est facultatif. Le choix Français/Wolof change la langue de l’interface.

## Lancer l’application

Prérequis : Node.js 20 ou plus récent. Aucune dépendance externe à installer.

```sh
npm start
```

Ouvre ensuite [http://localhost:3000](http://localhost:3000). Pour le développement avec redémarrage automatique : `npm run dev`. Pour exécuter les tests du serveur : `npm test`.

Deux sessions de navigateur (ou deux téléphones) peuvent se retrouver en ouvrant l’adresse du serveur. Pour un vrai déploiement, exécute le serveur Node sur une plateforme accessible aux deux participants et active HTTPS. Le serveur utilise Server-Sent Events pour livrer les nouveaux messages en temps réel.

## Publier sur Render

Le dépôt contient `render.yaml` pour configurer le serveur. Après avoir importé ce dépôt dans Render, crée un **Blueprint** : Render reconnaîtra cette configuration, installera le projet et démarrera le serveur. L’adresse HTTPS fournie par Render sera accessible aux visiteurs, et le forfait gratuit peut mettre le service en veille après une période d’inactivité.

## Fonctionnalités et données

- Mise en relation aléatoire, changement de personne, blocage et signalement.
- Messages privés en direct, pseudo facultatif, et interface en français ou en wolof.
- Les messages et les sessions sont conservés en mémoire et ne survivent pas au redémarrage du serveur. Une session hors ligne expire après une minute. Les signalements sont enregistrés dans `data/reports.jsonl` afin qu’un responsable du service puisse les examiner; ils contiennent des identifiants de session aléatoires, un motif et l’heure, mais pas de contenu de discussion ni de coordonnées personnelles.
- Le stockage du forfait gratuit Render étant éphémère, les signalements locaux peuvent disparaître lors d’un redémarrage ou d’un nouveau déploiement. Le serveur limite la fréquence des messages et signalements. Il ne fournit pas encore d’authentification opérateur pour consulter les signalements, ni de stockage durable des conversations.

Le dossier `data/` peut contenir des signalements privés : protège l’accès au serveur et à son système de fichiers en production.
