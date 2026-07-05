# 📦 Gère bien ton stock

Application web simple de **gestion de stock**, 100 % dans le navigateur (aucun serveur requis).
Les données sont enregistrées localement grâce à `localStorage`.

## ✨ Fonctionnalités

- **Tableau de bord** (`index.html`) : statistiques (valeur du stock, produits en stock, stock faible, épuisés) et activité récente.
- **Ajouter un produit** (`ajouterproduit.html`)
- **Liste des produits** (`listeproduit.html`) : recherche + pagination.
- **Gérer les produits** (`produit.html`) : modifier / supprimer.
- **Export** des données en fichier JSON.

## 🗂️ Structure du projet

| Fichier | Rôle |
|---|---|
| `index.html` | Tableau de bord |
| `ajouterproduit.html` | Formulaire d'ajout |
| `listeproduit.html` | Liste (lecture seule) |
| `produit.html` | Gestion (édition / suppression) |
| `store.js` | Couche de données (localStorage) — le "cerveau" |
| `script.js` | Utilitaires partagés (messages, export…) |
| `dashboard.js` | Logique du tableau de bord |
| `style.css`, `dashboard.css` | Styles |

## 💻 Tester en local

Il suffit d'ouvrir `index.html` dans un navigateur (double-clic).

## 🌐 Mettre en ligne sur GitHub Pages

1. Crée un compte sur https://github.com (si ce n'est pas déjà fait).
2. Crée un nouveau dépôt (**New repository**), par exemple `gere-bien-ton-stock`, en **Public**.
3. Envoie les fichiers du projet dans le dépôt :
   - Option simple : bouton **Add file → Upload files**, puis glisse tous les fichiers du dossier.
4. Va dans **Settings → Pages**.
5. Section **Build and deployment → Source** : choisis **Deploy from a branch**.
6. Choisis la branche `main` et le dossier `/ (root)`, puis **Save**.
7. Attends 1 à 2 minutes : GitHub affiche l'URL publique de ton site
   (du type `https://TON-PSEUDO.github.io/gere-bien-ton-stock/`).

> ℹ️ Chaque visiteur a ses propres données (stockées dans son navigateur).
> Pour partager les mêmes données entre plusieurs personnes, il faudrait un vrai serveur + base de données.
