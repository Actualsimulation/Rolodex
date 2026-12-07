# Liste de souhaits : Rolodex

*État au 2026-12-07. Rien ici n'est codé sans ton feu vert.*

---

## 1. À faire de ton côté

- [ ] Publier les derniers fichiers (`index.html`, `admin.html` et `rolodex-commun.js` : « Vous », noms de familles, menu de la tombe, export dans le calendrier).
- [ ] Créer les 14 autres comptes (identifiants préparés), puis les relier à leur fiche et cocher leurs accès.

---

## 2. Fait (publié ou prêt à publier)

Fiches recto/verso avec flip, thèmes auto / clair / sombre, couleurs de familles et icônes, noms sur plusieurs lignes, pastille « Demain », âge en couleur neutre, « Groupe » au verso (nom seul), zodiaque au verso, alignement de « Date de naissance », bandeau + bouton « ? », onglets Liste / Calendrier / recherche / Options, tombe 🪦 dans la recherche, genre « Autre (iel) », champs de décès cachés sauf si décédé, « Suggestions », écran de connexion (sans lien magique), manuel en accordéon, compte test d'Alice ok.

**Prêt à publier :** « Vous » sur sa propre fiche (le recto affiche « Vous » à la place du nom ; le verso garde le nom normal) et renommer les familles depuis l'admin (nom + couleur dans « Familles : noms et couleurs »).

---

## 3. Prêt à publier (décidé avec toi le 2026-12-07)

- [x] **Filtre des décédés en petit menu** : un clic sur la tombe 🪦 ouvre trois choix (Vivants, Tous, Décédés). La tombe se colore quand le filtre n'est pas sur « Vivants ».
- [x] **Onglet Options en liste de réglages** (style iPhone) : cartes Apparence, Compte, Aide (contacter l'administrateur + « Mes demandes » dépliable) et Administration ; lignes avec flèche. Corrigé aussi : le petit décalage de largeur de la page (barre de défilement) et le nom du filtre (« Décédés »).
- [x] **Export (.ics) en lien discret sous la grille de l'onglet Calendrier** (retiré de l'onglet Options). L'export suit la recherche et le filtre en cours.

---

## 4. Moyens

- [ ] **Amélioration de l'affichage du calendrier** (à préciser).
- [ ] **Filtre par groupe** (famille) dans la liste.
- [ ] **Son de la tuile**, avec bouton muet.

## 5. Gros chantiers

- [ ] **Groupes d'accès** : seul l'admin ajoute les fiches et les regroupe ; un groupe est visible par l'admin et les utilisateurs cochés ; aujourd'hui tout le monde voit tout le monde, il faut granulariser ; à prévoir dans les demandes d'ajout.
- [ ] **Refonte de l'écran admin** : clarté, utilisabilité, **notes de l'admin**, **notification quand une nouvelle demande arrive**.
- [ ] **Nuage de relations** et tables `relations` et `groupes` ; le nom du groupe au verso deviendra un lien vers le nuage.
- [ ] **Mode anglais** : préférence d'utilisateur, avec le choix d'apparence dans l'onglet Options.
- [ ] **Carnet de contacts complet** (plus long terme).

---

## 6. Idées à confirmer ou à jeter

- [ ] Sélecteur limité à la palette de 12 couleurs dans l'admin (il manque les codes hex).
- [ ] Lien vers l'horoscope du jour (avec le zodiaque du verso).
- [ ] Infobulles au bon endroit (tombe 🪦, « Signaler »).
- [ ] Menu de thème d'`admin.html` à la même place que sur la page principale.
- [ ] Voir le nom complet d'une fiche quand il est très long (coupé après 3 lignes sur téléphone).
- [ ] Remettre d'autres thèmes, seulement si les utilisateurs en demandent.
- [ ] Mettre à jour le skill `github-pages-de-cobra` (il parle encore d'un seul fichier).
