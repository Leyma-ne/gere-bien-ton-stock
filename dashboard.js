// dashboard.js
// Gère l'affichage dynamique du tableau de bord (statistiques + activité récente)
// Les données proviennent de localStorage via store.js (window.Stock).

(function () {
  'use strict';

  const byId = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  window.refreshDashboard = function refreshDashboard() {
    window.setLoadingOverlay?.(true);

    try {
      const produits = (window.Stock ? Stock.getAll() : []) || [];

      // Statistiques
      const total = produits.length;
      const valeurStock = produits.reduce((acc, p) => acc + (Number(p.prix) || 0) * (Number(p.quantite) || 0), 0);
      const enStock = produits.reduce((acc, p) => acc + (Number(p.quantite) > 0 ? 1 : 0), 0);
      const stockFaible = produits.reduce((acc, p) => acc + (Number(p.quantite) > 0 && Number(p.quantite) < 5 ? 1 : 0), 0);
      const epuise = produits.reduce((acc, p) => acc + (Number(p.quantite) === 0 ? 1 : 0), 0);

      const setText = (id, val) => {
        const el = byId(id);
        if (el) el.textContent = String(val);
      };

      setText('total-produits', total);
      setText('valeur-stock', new Intl.NumberFormat('fr-FR').format(valeurStock));
      setText('en-stock', enStock);
      setText('stock-faible', stockFaible);
      setText('epuise', epuise);

      // Activité récente
      const activityList = byId('activity-list');
      if (activityList) {
        const activity = window.Stock ? Stock.getActivity() : [];

        const activityToRender = activity.length
          ? activity
          : produits.slice(0, 5).map((p) => ({
              title: p.quantite === 0 ? 'Rupture' : (p.quantite < 5 ? 'Stock faible' : 'Mise à jour'),
              subtitle: p.nom,
              at: new Date().toISOString()
            }));

        activityList.innerHTML = '';

        if (!activityToRender.length) {
          activityList.innerHTML =
            '<div class="activity-empty"><p>Aucune activité récente</p><small>Les dernières actions apparaîtront ici</small></div>';
        } else {
          activityToRender.slice(0, 8).forEach((a) => {
            const item = document.createElement('div');
            item.className = 'activity-item';
            const lower = (a.title || '').toLowerCase();
            const icon = lower.includes('rupture') || lower.includes('suppression')
              ? '❌'
              : lower.includes('faible')
                ? '⚠️'
                : lower.includes('ajout')
                  ? '➕'
                  : '✅';

            const time = a.at ? new Date(a.at).toLocaleString('fr-FR') : '';

            item.innerHTML = `
              <div class="activity-icon">${icon}</div>
              <div class="activity-info">
                <div class="activity-title">${escapeHtml(a.title || 'Activité')}</div>
                <div class="activity-time">${escapeHtml(a.subtitle || '')}${time ? ' • ' + escapeHtml(time) : ''}</div>
              </div>
            `;

            activityList.appendChild(item);
          });
        }
      }
    } catch (err) {
      console.error(err);
      Messages.show('Erreur lors du rafraîchissement du tableau de bord', 'error');
    } finally {
      window.setLoadingOverlay?.(false);
      spinRefreshIcon?.();
    }
  };

  // Auto init
  document.addEventListener('DOMContentLoaded', () => {
    refreshDashboard();
  });
})();
