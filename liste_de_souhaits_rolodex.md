# Liste de souhaits : Rolodex

*État au 2026-12-09. Rien ici n'est codé sans ton feu vert.*

---

## 1. À faire de ton côté

- [ ] **Mobile « laid »** : deuxième lot prêt à publier (2026-12-09) : onglets de l'admin au même style que ceux de l'appli, onglets Ajouter et Gérer séparés, formulaire d'ajout strictement vertical avec libellés, « Famille » et « Affichage » séparés (« Masquer l'âge pour les autres comptes »), notes de l'admin tout en bas du formulaire (ajout et modification), thème de l'admin en bouton icône. Premier lot (déjà publié ?) : formulaire admin en une seule colonne, onglet Demandes sans compteur (texte en rouge s'il y a une notification, comme Options et le bouton « Mode administrateur » dans l'appli), bouton « ? » et aide de l'admin identiques à ceux de l'appli, famille affichée dans la liste des personnes, menus déroulants qui rétrécissent, aide de l'appli mise à jour (calendrier, sons, nom). À revérifier sur téléphone ; le reste du « laid » est à préciser (captures d'écran bienvenues).
- [ ] **Créer les 14 autres comptes** (identifiants préparés), puis les relier à leur fiche et cocher leurs accès. Prochain chantier choisi : rien à coder.
- [ ] **Étape 3 de la migration du nom**, après validation du mobile : rendre `prenom`, `surnom` et `initiale` obligatoires dans la base (une commande SQL, avec ton « go »).

---

## 2. Fait et publié (2026-12-08 et 09 ; vérifié sur ordinateur, sons OK ; mobile pas validé)

- **Nom en trois champs** (prénom, surnom, initiale) dans la base et les formulaires, tous obligatoires dans les formulaires ; affichage « Prénom « Surnom » I. » au recto, toujours avec des « ». Message de fête : « Bonne fête, [surnom]! ».
- **Verso** sans surnom (« Seb A. »), date de naissance à gauche, âge détaillé sous le nom à droite, signe du zodiaque avec son nom ; recto : « Naissance » ; « Vous » sur sa propre fiche.
- **Mise en page des fiches** : le nom et la famille rétrécissent pour tenir dans la fiche, famille sur 2 lignes au maximum, marges identiques recto/verso, icône ancrée en haut.
- **Menu des filtres** (Vivants / Tous / Décédés) sans crochet.
- **Sons des fiches** : interrupteur dans Options → Apparence, éteint par défaut, retenu par appareil ; clic bois au retournement, ta-da pour la fiche AUJOURD'HUI.
- **Calendrier** : jours de fête en surbrillance, prénom + pastille de famille dans les cases, vraies fiches recto/verso sous la grille quand on touche un jour.
- **Page admin refaite** : onglets Demandes / Personnes / Familles / Comptes, formulaire en quatre blocs, notes de l'admin (📝), compteur de demandes sur « MODE ADMINISTRATEUR (n) » et pastille sur l'onglet Options, manuel derrière un bouton « ? ». Le concept « nouveau-né » est retiré de l'admin.
- **Plus tôt** : fiches recto/verso avec flip, thèmes auto / clair / sombre, couleurs de familles et icônes, pastille « Demain », bandeau + bouton « ? », onglets Liste / Calendrier / recherche / Options, tombe 🪦, genre « Autre (iel) », « Suggestions », connexion sans lien magique, manuel en accordéon, renommer les familles, export .ics sous le calendrier, Options en liste de réglages.
- **Skills** à jour : `supabase-de-cobra` et `github-pages-de-cobra`.

---

## 3. Moyens

- [ ] **Filtre par groupe** (famille) dans la liste.

## 4. Gros chantiers

- [ ] **Groupes d'accès** : seul l'admin ajoute les fiches et les regroupe ; un groupe est visible par l'admin et les utilisateurs cochés ; aujourd'hui tout le monde voit tout le monde, il faut granulariser ; à prévoir dans les demandes d'ajout.
- [ ] **Nuage de relations** et tables `relations` et `groupes` ; le nom du groupe au verso deviendra un lien vers le nuage.
- [ ] **Mode anglais** : préférence d'utilisateur, avec le choix d'apparence dans l'onglet Options.
- [ ] **Préférences par compte** (sons, langue) dans la base, au lieu de l'appareil : à faire avec le mode anglais.
- [ ] **Carnet de contacts complet** (plus long terme).

---

## 5. Idées à confirmer ou à jeter

- [ ] Bouton « MODE ADMINISTRATEUR » avec les couleurs et le contour de tes autres boutons (variables du thème), au lieu du style actuel.
- [ ] Retirer la colonne `name` de la base quand plus rien ne la lit.
- [ ] Nettoyer la base du concept « nouveau-né » : colonne `origin` (vide pour les 25 fiches), sa contrainte, et la recréation de `liste_personnes()` sans `origin`. Sans urgence.
- [ ] Sélecteur limité à la palette de 12 couleurs dans l'admin (il manque les codes hex).
- [ ] Un fait intéressant sur la personne ou la date, le jour de la fête.
- [ ] Icône de profil par personne, selon son surnom.
- [ ] Blagues avec les notes, par le Konami code, plus tard.
- [ ] Menu de thème d'`admin.html` à la même place que sur la page principale.
- [ ] Voir le nom complet d'une fiche quand il est très long.

---

## 6. Écartées

- Lien vers l'horoscope du jour, infobulles (tombe 🪦, « Signaler »), autres thèmes (décidé le 2026-12-09).
- Type de fiche « rencontre », filtre « 30 prochains jours », compteur dans l'onglet, idées cadeaux, concept « nouveau-né » dans l'interface.
