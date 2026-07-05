// store.js
// Couche de donnees locale (localStorage) qui remplace le backend PHP.
// Expose une API globale: window.Stock
//   Stock.getAll()          -> [produits]
//   Stock.getById(id)       -> produit | null
//   Stock.create(data)      -> produit cree
//   Stock.update(id, patch) -> produit mis a jour | null
//   Stock.remove(id)        -> true/false
//   Stock.getActivity()     -> [activites]
//   Stock.exportAll()       -> { exportedAt, total, produits }

(function () {
  'use strict';

  const PRODUCTS_KEY = 'stock_products';
  const ACTIVITY_KEY = 'stock_activity';
  const SEED_FLAG = 'stock_seeded';

  const readJson = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      const val = raw ? JSON.parse(raw) : fallback;
      return Array.isArray(val) ? val : fallback;
    } catch {
      return fallback;
    }
  };

  const writeJson = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  };

  // Genere un identifiant unique et croissant
  const nextId = (produits) => {
    const maxId = produits.reduce((m, p) => Math.max(m, Number(p.id) || 0), 0);
    return maxId + 1;
  };

  // Journalise une action dans l'activite recente (max 30 entrees)
  const logActivity = (title, subtitle) => {
    const activity = readJson(ACTIVITY_KEY, []);
    activity.unshift({ title, subtitle, at: new Date().toISOString() });
    writeJson(ACTIVITY_KEY, activity.slice(0, 30));
  };

  // Donnees de demonstration au premier lancement (pour que le site ne soit pas vide)
  const seedIfEmpty = () => {
    if (localStorage.getItem(SEED_FLAG)) return;
    if (readJson(PRODUCTS_KEY, []).length > 0) {
      localStorage.setItem(SEED_FLAG, '1');
      return;
    }
    const now = new Date().toISOString();
    const demo = [
      { id: 1, nom: 'Ordinateur Portable', description: 'PC 15 pouces, 8 Go RAM', prix: 350000, quantite: 12, categorie: 'Electronique', createdAt: now, updatedAt: now },
      { id: 2, nom: 'Souris sans fil', description: 'Souris optique Bluetooth', prix: 7500, quantite: 3, categorie: 'Accessoires', createdAt: now, updatedAt: now },
      { id: 3, nom: 'Clavier mecanique', description: 'Clavier retro-eclaire AZERTY', prix: 25000, quantite: 0, categorie: 'Accessoires', createdAt: now, updatedAt: now },
      { id: 4, nom: 'Casque audio', description: 'Casque a reduction de bruit', prix: 45000, quantite: 8, categorie: 'Audio', createdAt: now, updatedAt: now }
    ];
    writeJson(PRODUCTS_KEY, demo);
    writeJson(ACTIVITY_KEY, [
      { title: 'Bienvenue', subtitle: 'Donnees de demonstration chargees', at: now }
    ]);
    localStorage.setItem(SEED_FLAG, '1');
  };

  const sanitizeProduct = (data) => ({
    nom: String(data.nom || '').trim(),
    description: String(data.description || '').trim(),
    prix: Number(data.prix) || 0,
    quantite: Math.max(0, Math.trunc(Number(data.quantite) || 0)),
    categorie: String(data.categorie || '').trim()
  });

  window.Stock = {
    getAll() {
      seedIfEmpty();
      return readJson(PRODUCTS_KEY, []);
    },

    getById(id) {
      return this.getAll().find((p) => String(p.id) === String(id)) || null;
    },

    create(data) {
      const produits = this.getAll();
      const clean = sanitizeProduct(data);
      const now = new Date().toISOString();
      const produit = {
        id: nextId(produits),
        ...clean,
        createdAt: now,
        updatedAt: now
      };
      produits.push(produit);
      writeJson(PRODUCTS_KEY, produits);
      logActivity('Ajout', produit.nom);
      return produit;
    },

    update(id, patch) {
      const produits = this.getAll();
      const index = produits.findIndex((p) => String(p.id) === String(id));
      if (index === -1) return null;
      const clean = sanitizeProduct({ ...produits[index], ...patch });
      produits[index] = {
        ...produits[index],
        ...clean,
        updatedAt: new Date().toISOString()
      };
      writeJson(PRODUCTS_KEY, produits);
      logActivity('Mise a jour', produits[index].nom);
      return produits[index];
    },

    remove(id) {
      const produits = this.getAll();
      const produit = produits.find((p) => String(p.id) === String(id));
      const restants = produits.filter((p) => String(p.id) !== String(id));
      if (restants.length === produits.length) return false;
      writeJson(PRODUCTS_KEY, restants);
      logActivity('Suppression', produit ? produit.nom : ('#' + id));
      return true;
    },

    getActivity() {
      return readJson(ACTIVITY_KEY, []);
    },

    exportAll() {
      const produits = this.getAll();
      return {
        exportedAt: new Date().toISOString(),
        total: produits.length,
        produits
      };
    }
  };
})();
