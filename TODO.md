# TODO - Gestion de stock (fichiers JS)

- [x] Comprendre les pages HTML existantes (index.html, listeproduit.html, ajouterproduit.html).
- [x] Créer `script.js` :
  - [x] Objet `Messages.show()` pour afficher les notifications.
  - [x] Fonction `exportData()` appelée par le dashboard.
  - [x] Gestion optionnelle overlay loading & helpers.
  - [x] Fallback `localStorage` si backend indisponible.
- [x] Créer `dashboard.js` : implémenter `refreshDashboard()` + calcul statistiques.
- [ ] Vérifier que les pages fonctionnent correctement avec backend :
  - [ ] `lister.php` retourne bien `{success:true, produits:[...]}`
  - [ ] `produit_manager.php?action=create` retourne `{success:true}`
- [ ] (Si nécessaire) ajouter support suppression/édition dans la page listeproduit (actuellement seulement rendu).
- [x] Créer `produit.html` pour gérer (modifier/supprimer) les produits déjà ajoutés.

