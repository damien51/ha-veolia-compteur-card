# Veolia Compteur Card

## v1.2.0 — Finances

- Prochain prélèvement avec compte à rebours, dernier paiement confirmé, progression en montant et échéancier interactif.
- Les prélèvements sans confirmation sont distingués des échéances futures. Les échéances hors total restent visibles dans le détail.
- Dernier index facturé, conditions de calcul des écarts et comparaison graphique des montants et volumes facturés sur deux années.
- Vue compacte dépliable, deux colonnes sur les cartes larges et retour à l’onglet Finances après une indisponibilité temporaire.

## v1.1.1 — Compteurs et périodes

- La carte sépare les appareils avant de rattacher les factures. En cas d’ambiguïté, elle ne choisit plus le premier ou le dernier compteur reçu.
- Les graphiques Mois et Année suivent le calendrier de Home Assistant, même si le dernier relevé appartient encore à la période précédente.
- La carte et l’éditeur détectent l’arrivée et le retrait des compteurs même si le registre ne change pas.

## v1.1.0 — Finances

- Onglet conditionnel par abonnement, compatible avec Veolia Compteur v1.15.0 : dernière facture, paiements confirmés, échéancier détaillé, volumes et totaux annuels.
- Option `finances` dans le choix de l’onglet initial. Les quatre onglets de consommation restent accessibles avec les versions précédentes.
- Affichage français et anglais, thème clair ou sombre et mode compact.

## v1.0.1 — Première version publique

- Carte Lovelace autonome, compatible avec le Marketplace et HACS (catégorie **Dashboard**).
- Éditeur graphique, sélection du compteur et détection automatique en présence d’un seul compteur.
- Quatre périodes : jour, semaine, mois et année. Affichage en litres, mètres cubes ou euros.
- Goutte animée, histogramme interactif et comparaison avec la semaine précédente.
- Consommations, prévisions, coûts, alertes et panneau de statistiques détaillées.
- Thèmes clair, sombre et automatique, format compact et prise en compte de la réduction des animations.
- Interface en français et en anglais.

**Prérequis :** Home Assistant 2026.12.0 ou ultérieur et [Veolia Compteur](https://github.com/damien51/ha-veolia-compteur) v1.12.0 ou ultérieure.

[Guide d’installation et exemples YAML](https://github.com/damien51/ha-veolia-compteur-card#installation)
