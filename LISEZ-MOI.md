# BLOOM BOUTIQUE — Version statique (sans build)

3 fichiers seulement : `index.html`, `style.css`, `script.js`.
Aucune installation, aucune compilation, aucun `npm install`.

## Ce que contient le site (v3)

- Bandeau défilant (livraison, avis, promo)
- Hero avec particules scintillantes, effet parallax, mots rotatifs et compteurs animés
- Section "Comment commander" en 3 étapes
- Recherche instantanée + 11 catégories filtrables (22 produits de démo)
- Badges Nouveau / Populaire / Tendance + barre de stock limité
- Fiche produit détaillée en modal (plusieurs photos, zoom plein écran)
- **Partage de lien produit** (bouton 🔗) : copie un lien unique vers le produit,
  utilisable hors du site (WhatsApp, SMS, réseaux...). Quand quelqu'un ouvre ce
  lien, la fiche du produit s'affiche automatiquement.
- Note moyenne + nombre d'avis calculés automatiquement
- Formulaire de commande → WhatsApp, avec confettis à l'envoi
- Avis clients avec ajout de commentaire + notation étoiles
- Skeleton loading à l'arrivée sur la page
- Bouton WhatsApp flottant

Tout fonctionne **sans backend et sans localStorage** : rien n'est
sauvegardé entre deux visites (avis ajoutés, recherche...), uniquement
le temps de la session en cours — exactement comme demandé.

## 📲 PWA — Installation comme application

Le site est maintenant une **Progressive Web App** : tes clientes peuvent
l'installer sur leur téléphone comme une vraie application (icône sur
l'écran d'accueil, ouverture en plein écran, fonctionnement hors-ligne
des pages déjà visitées).

**⚠️ Condition indispensable : le site doit être servi en HTTPS.**
Les PWA ne fonctionnent pas en `file://` (double-clic local) ni en HTTP
simple — il faut déployer sur Netlify/Vercel (qui donnent HTTPS
automatiquement) pour que l'installation fonctionne.

Une bannière "Installer BLOOM BOUTIQUE" apparaît automatiquement en bas
de l'écran (Chrome/Edge Android et desktop) quand le site est
installable. Sur iPhone (Safari), l'installation se fait manuellement :
bouton Partager → "Sur l'écran d'accueil".

**Si tu mets à jour le site plus tard**, pense à changer la ligne
`const VERSION = 'bloom-v1';` dans `service-worker.js` (ex: `'bloom-v2'`)
— sinon les visiteurs qui ont déjà visité le site garderont l'ancienne
version en cache et ne verront pas tes changements.

## Déployer en 30 secondes

Choisis n'importe laquelle de ces options :

**Netlify (le plus simple)**
1. Va sur https://app.netlify.com/drop
2. Glisse-dépose le dossier entier (avec les 3 fichiers) dans la zone
3. Ton site est en ligne immédiatement avec une URL `.netlify.app`

**Vercel**
1. Crée un compte sur vercel.com
2. "Add New Project" → glisse le dossier ou connecte-le à un repo GitHub
3. Aucune configuration de build nécessaire (laisse tout vide/par défaut)

**N'importe quel hébergeur classique (OVH, o2switch, etc.)**
1. Connecte-toi en FTP à ton hébergement
2. Dépose les 3 fichiers (+ le dossier assets/) à la racine du dossier `public_html` ou `www`
3. C'est en ligne, aucune autre configuration requise

## Avant de déployer, personnalise :

1. **Numéro WhatsApp** : ouvre `script.js`, modifie la ligne
   `const NUMERO_WHATSAPP = '237671772976';`
   (vérifie aussi le lien dans le footer de `index.html`)

2. **Photos produits** : dépose tes images dans `assets/images/`,
   puis dans `script.js`, remplace chaque `image: 'https://placehold.co/...'`
   par `image: 'assets/images/ton-fichier.jpg'`

3. **Produits** : ajoute/modifie/supprime des produits directement
   dans le tableau `PRODUITS` en haut de `script.js`

## Limite à connaître

Les avis ajoutés par les visiteurs et les commandes ne sont
**pas sauvegardés** (pas de base de données, ni de backend) —
ils redisparaissent au rechargement de la page, et chaque commande
passe uniquement par WhatsApp. C'est volontaire pour rester "sans
architecture" — si tu veux une vraie persistance plus tard, il faudra
ajouter un petit backend ou un service comme Firebase.

## Tester en local avant de déployer

Double-clique simplement sur `index.html` pour l'ouvrir dans ton
navigateur — ça fonctionne directement, aucun serveur requis.
