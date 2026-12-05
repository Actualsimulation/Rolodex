# Liste de souhaits : Rolodex

*État au 2026-12-05. Compilée à partir du skill, du brief de passation et de cette conversation. Rien ici n'est codé sans ton feu vert.*

---

## 1. À faire

- [x] Publier sur GitHub la refonte (fiches, pied de page, pastille « Demain », noms sur plusieurs lignes, verso sans titre).
- [x] Choisir les couleurs des familles et les icônes des fiches.
- [x] Tester le rendu réel (testé ok le 2026-12-05).
- [x] Compte test pour Alice : testé ok. « Poser une question » testé ok aussi.
- [ ] Test concluant : créer les autres comptes (liste de 15 identifiants préparée, sans les décédés, les enfants de 12 ans ou moins et toi).

---

## 2. Souhaits confirmés (en attente de validation avant de coder)

- [ ] **Son de la tuile**, activé par défaut, avec un bouton muet.
- [ ] **Filtres bêta** : décédés, par famille/groupe (pas de filtre « 30 prochains jours », décidé le 2026-12-05).
- [ ] **Menu utilisateur / barre du haut** : regrouper thème, son, aide, mot de passe et déconnexion (refonte UI/UX à dessiner).
- [ ] **Nuage de relations** et tables `relations` et `groupes`.
- [ ] **Carnet de contacts complet** : évolution possible de l'appli au-delà des anniversaires.

### Ajoutés le 2026-12-05
- [x] **1. En-tête clean + onglet « Options »** : bandeau « Anniversaires » avec bouton « ? » à droite, onglets Liste / Calendrier / Options (à droite), recherche « Chercher... » centrée, espace vertical réduit (fait, à publier).
- [x] **2. « Groupe » au lieu de « Famille » dans l'affichage du verso** (fait, à publier). Le mot « famille » reste ailleurs (admin, base) pour l'instant.
- [ ] **3. Notes de l'admin + refonte de l'écran admin** pour plus de clarté et d'utilisabilité.
  - Inclure une **notification à l'admin quand une nouvelle demande est reçue**.
- [x] **4. « Demain » mis en évidence dans le décompte** : pastille arrondie (fait, à publier).
- [ ] **5. Signe du zodiaque au verso**, petite icône seulement. Peut-être un lien vers l'horoscope du jour (à discuter).
- [ ] **6. Amélioration de l'affichage du calendrier.**
- [ ] **9. Nom du groupe au verso cliquable** : plus tard, il ouvrira le nuage de relations (le titre « Groupe principal » est déjà retiré, seul le nom du groupe reste, en évidence).
- [x] **10. Refonte de l'aide** : bouton « ? » en haut à droite ; « Contacter l'administrateur » et « Mes demandes » sont dans l'onglet Options (fait, à publier).
- [x] **11. Alignement de l'en-tête « Date de naissance » au recto** : ajuster sa hauteur pour l'aligner avec le haut de la fiche (fait, à publier).
- [ ] **12. Renommer les familles depuis l'admin** (option pour l'admin).
- [ ] **13. Indicateur « C'est vous » sur la fiche** de l'utilisateur connecté (sa propre fiche, celle reliée à son compte).
- [ ] **14. Filtre pour voir seulement les personnes décédées** (le filtre actuel ajoute les décédés à la liste). À voir avant de le faire : ne pas encombrer l'interface, donc peut-être le ranger dans le menu Options plutôt que dans le haut de la page.
- [x] **15. Écran de connexion** : champ « Identifiant », lien magique retiré, note « Besoin d'aide ? Contactez l'administrateur. » (fait, à publier).
- [x] **16. Écran d'ajout d'une personne** : n'afficher les champs liés au décès que lorsque « Décédé » est coché.
- [x] **17. Genre « x » (iel)** : gardé, affiché « Iel (ou non précisé) » dans l'admin et dans le formulaire d'ajout (fait, à publier). Iel est le pronom à utiliser pour ces fiches si un pronom est requis.
- [x] **18. Renommer « Poser une question » en « Suggestions »** (dans le formulaire de demandes).
- [ ] **7. Mode anglais** : préférence d'utilisateur, au même endroit que le choix d'apparence (pied de page « Options », plus tard le menu Options).
- [ ] **8. Groupes d'accès** (précisions du 2026-12-05) :
  - Seul l'admin ajoute des fiches et les regroupe (les utilisateurs ne créent rien eux-mêmes).
  - Un groupe est visible par l'admin et par les utilisateurs cochés pour le voir.
  - Aujourd'hui tout le monde voit tout le monde : il faut granulariser.
  - À prendre en compte dans les demandes d'ajout de personne (un utilisateur demande, l'admin traite et choisit le groupe et qui le voit).

---

## 3. Idées proposées en cours de route (à confirmer ou à jeter)

- [ ] **Sélecteur limité à la palette de 12 couleurs** dans l'admin. Il manque les codes hex de la palette : à fournir, je n'invente rien.
- [ ] **Remettre des thèmes en plus** (anciens ou nouveaux), seulement si les utilisateurs en demandent.
- [ ] **Menu de thème d'`admin.html` en bas de page**, pour faire comme la page principale.
- [ ] **Voir le nom complet** d'une fiche quand il est très long (coupé après 3 lignes sur téléphone) : par exemple au verso.
- [ ] **Mettre à jour le skill `github-pages-de-cobra`**, qui parle encore d'un seul fichier `index.html` alors que le site en a trois.

---

## 4. Déjà livré (pour mémoire)

Fiches recto/verso avec flip, thèmes auto / clair / sombre, noms sur plusieurs lignes, pied de page « Options », âge en couleur neutre, icône et familles dans l'admin, couleurs de familles dans l'admin.

---

*Si d'autres souhaits traînent dans tes anciennes conversations ou dans ta tête, dis-les et je les ajoute.*
