# Veolia Compteur Card

## v1.8.1 — Vue compacte plus petite

- La page ne bouge plus quand on change d’onglet, de période ou de vue, ou qu’on replie une section, avec une carte placée en bas du tableau de bord. Un espace vide peut rester sous la carte ; il disparaît quand vous remontez.
- La vue compacte est environ un quart moins haute. L’évolution n’y affiche plus « vs veille » : survolez-la pour voir la période comparée.

Fonctionne avec les versions de l’intégration déjà prises en charge. Aucune reconfiguration nécessaire.

## v1.8.0 — Compacte ou complète, d’un toucher

- Un bouton en haut de la carte passe de la vue compacte à la vue complète, et inversement.
- Les deux vues partagent la même présentation : mêmes boutons, même ligne pour la période et l’unité, mêmes tailles de texte.
- Le graphique, la prévision, les détails du compteur et les panneaux de l’onglet Finances se replient et se rouvrent en touchant leur titre. Une section repliée garde son chiffre clé, sauf le graphique.
- Dans les vues Semaine, Mois et Année, une barre ouvre son jour ou son mois. À la souris, cliquez. Au doigt, touchez une fois pour le détail, puis **Ouvrir ce jour** ou **Ouvrir ce mois**. L’onglet de départ ramène à la période quittée.
- Le seuil de surconsommation apparaît dans le graphique, et les jours qui le dépassent sont en rouge.
- Les vues Mois et Année montrent l’année précédente en pointillés, si Home Assistant en a les relevés. La moyenne reste indiquée sous le graphique.
- La carte retient la vue et les sections repliées dans le navigateur utilisé. Modifier la configuration de la carte la ramène à ses réglages.
- L’index et le tarif rejoignent les détails du compteur. Dans Finances, la vue compacte n’a plus **Voir les détails** : passez en vue complète.

Fonctionne avec les versions de l’intégration déjà prises en charge. Aucune reconfiguration nécessaire.

## v1.7.0 — Lecture plus facile

- Une fuite suspectée s’affiche dans un bandeau en haut de la carte, sur tous les onglets, Finances compris.
- Le graphique est plus haut et gagne une échelle. Les vues Jour et Semaine affichent la valeur de chaque barre, les vues Jour, Mois et Année la moyenne.
- Sur téléphone, les panneaux de l’onglet Finances se replient et montrent leur chiffre clé. Touchez-les pour les ouvrir. Sur grand écran, tout reste ouvert.
- Le format compact est moins haut. Il affiche un mini graphique et les flèches des périodes passées, mais plus la goutte ni les détails du compteur. Les alertes n’y apparaissent que si elles sont actives.
- Les textes et les zones tactiles sont plus grands. Les vues Mois et Année n’affichent plus deux fois le même total.
- Nouvelle apparence **Thème Home Assistant**, à choisir dans l’éditeur : la carte reprend le fond, les couleurs et les arrondis de votre thème. L’apparence habituelle reste celle par défaut.

Fonctionne avec les versions de l’intégration déjà prises en charge. Aucune reconfiguration nécessaire.

## v1.6.0 — Périodes passées

- Des flèches à côté de la date permettent de remonter jour par jour, semaine par semaine, mois par mois ou année par année, jusqu’au premier relevé enregistré dans Home Assistant. **Actuel** ramène à la période en cours.
- Le volume, le coût et le graphique suivent la période choisie, avec le nombre de jours sans relevé. Les valeurs passées additionnent les statistiques journalières et peuvent différer du total officiel de Veolia.
- Le mode discret masque aussi les montants passés. Le format compact n’a pas de flèches.

Fonctionne avec les versions de l’intégration déjà prises en charge. Aucune reconfiguration nécessaire.

## v1.5.0 — Factures ignorées

- L’onglet Finances indique le nombre de factures illisibles ou en double que l’intégration a ignorées. Les montants qui peuvent en dépendre restent inconnus.
- Les moyennes annuelles et les évolutions précisent ce motif lorsqu’il les rend indisponibles.

Nécessite Veolia Compteur v1.19.0 pour ces indications. L’affichage reste inchangé avec les versions antérieures. Aucune reconfiguration nécessaire.

## v1.4.1 — Tests dans Chromium

GitHub Actions teste la carte dans Chromium sur ordinateur et écran tactile simulé. Les contrôles couvrent le mode discret, la navigation au clavier et les comparaisons hebdomadaires et annuelles.

Ces contrôles sont obligatoires avant fusion sur `main`. Aucun changement fonctionnel dans Home Assistant. Aucune reconfiguration nécessaire.

## v1.4.0 — Mode discret, graphiques et comparaison annuelle

- Sur grand écran, la comparaison annuelle occupe toute la largeur et présente côte à côte les factures et les volumes.
- Dans la vue Semaine, le détail au-dessus du graphique indique aussi la valeur du même jour de la semaine précédente, si disponible. Les coûts partiels sont signalés.
- Sur écran tactile, les boutons de période, d’unité et de synchronisation sont plus grands.

- Messages d’actualisation en français et anglais. Le bouton respecte le délai publié par le compteur.
- Graphique distinguant les valeurs nulles, absentes et partielles. Affichage des dates manquantes et des synchronisations dans les détails.

- La carte et l’éditeur réutilisent les compteurs repérés tant que le registre reste stable. Les entités dont l’état apparaît ou disparaît sont prises en compte.
- Les évolutions affichent la référence de l’année précédente sur les périodes comparables. Sans données de comparaison ou en cas de périodes incompatibles, les totaux restent visibles sans pourcentage.

- Conversion des volumes selon l’unité de chaque capteur d’eau dans Home Assistant.
- Masquage des anciens cumuls lors du changement de mois et indication des mois manquants dans la vue annuelle.

- Ajout du mode discret pour les écrans partagés, désactivé par défaut.
- Vérification du rattachement à l’appareil pour les finances et le bouton d’actualisation.
- Exécution des tests de la carte dans GitHub Actions.

## v1.3.0 — Prix de l’eau et fiabilité

- Affiche les sept capteurs financiers de l’intégration v1.17.0 : fiabilité du prix facturé, deux prix TTC estimés (avec et sans abonnement), deux moyennes annuelles, évolution annuelle et source du tarif des prévisions.
- Badges Confirmé, Estimé, Estimation globale et Indisponible, avec le motif d’indisponibilité ou d’estimation globale sous les moyennes et l’évolution.
- Panneau Prix de l’eau et prévisions et bloc Prix moyen TTC par année dans l’onglet Finances, en français et en anglais.
- Compatible avec les intégrations antérieures : les blocs de prix restent masqués sans les nouveaux capteurs, et une valeur ou un attribut absent n’empêche pas le reste de l’onglet de fonctionner.
- Tests Node étendus aux traductions, formats, motifs, données partielles et versions antérieures ; captures de démonstration actualisées avec des données fictives.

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
