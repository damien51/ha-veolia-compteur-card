# Veolia Compteur Card

Une carte Lovelace pour suivre l’eau dans Home Assistant. Passez du dernier relevé à la consommation annuelle, comparez deux semaines et consultez vos prévisions en litres, en m³ ou en euros.

**Prérequis :** Home Assistant 2026.12.0 ou ultérieur et [Veolia Compteur](https://github.com/damien51/ha-veolia-compteur) **v1.12.0 ou ultérieure**, avec au moins un compteur configuré. La carte ne demande aucun identifiant Veolia. Elle lit les entités et les statistiques de Home Assistant.

<!-- ha-marketplace:exclude-start -->
[![Installer Veolia Compteur Card depuis le Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=damien51&repository=ha-veolia-compteur-card&category=plugin)
<!-- ha-marketplace:exclude-end -->

## Aperçu

Jour sur mobile, thème sombre. Les captures utilisent uniquement des données fictives.

![Consommation du jour, historique sur sept jours et prévision mensuelle](images/veolia-mobile.png)

Mois en euros sur ordinateur, thème clair.

![Coût mensuel, histogramme des coûts journaliers et prévision](images/veolia-desktop.png)

Finances sur ordinateur, avec un prélèvement sans confirmation, une échéance hors total, les prix estimés et leur fiabilité.

![Échéancier, dernière facture, prix estimés et moyennes annuelles avec leur fiabilité](images/finances-desktop.png)

[Finances sur mobile](images/finances-mobile.png) · [Version compacte](images/finances-compact.png)

## Installation

### Marketplace / HACS

1. Installez et configurez d’abord l’[intégration Veolia Compteur](https://github.com/damien51/ha-veolia-compteur). Attendez la première synchronisation.
2. Ouvrez le lien d’installation ci-dessus ou ajoutez le dépôt personnalisé `https://github.com/damien51/ha-veolia-compteur-card` dans la catégorie **Tableau de bord / Dashboard** (`plugin`).
3. Installez **Veolia Compteur Card**, puis rechargez le navigateur.
4. Modifiez le tableau de bord, choisissez **Ajouter une carte → Veolia Compteur** et sélectionnez votre compteur si nécessaire.

### Installation manuelle

Téléchargez [ha-veolia-compteur-card.js](https://github.com/damien51/ha-veolia-compteur-card/releases/latest/download/ha-veolia-compteur-card.js) et copiez-le dans `www/` du dossier de configuration. Dans **Paramètres → Tableaux de bord → ⋮ → Ressources**, ajoutez un **Module JavaScript** :

```text
/local/ha-veolia-compteur-card.js?v=1.5.0
```

Rechargez la page. Pour les mises à jour manuelles, remplacez le fichier et adaptez `?v=`. Ne chargez qu’une seule copie du module, y compris si vous utilisiez déjà `frontend.extra_module_url`.

## Configuration

La carte détecte automatiquement un compteur unique. Vous pouvez utiliser l’éditeur graphique ou une carte manuelle :

```yaml
type: custom:veolia-compteur-card
```

Exemple pour afficher le mois en euros :

```yaml
type: custom:veolia-compteur-card
title: "Eau"
period: "month"
unit: "€"
theme: "dark"
compact: false
```

| Option | Valeurs | Par défaut |
| --- | --- | --- |
| `title` | Texte | Eau / Water |
| `meter` | Identifiant du compteur tel qu’affiché dans l’éditeur, entre guillemets | Automatique si un seul compteur |
| `period` | `day`, `week`, `month`, `year`, `finances` (si activé) | `day` |
| `unit` | `L`, `m³`, `€` | L pour le jour, m³ pour les autres périodes |
| `theme` | `auto`, `light`, `dark` | `auto` |
| `compact` | `true` ou `false` | `false` |
| `privacy` | Mode discret pour les écrans partagés | `false` |

Avec plusieurs abonnements, ajoutez une carte par compteur et choisissez le numéro correspondant dans chaque éditeur. Les libellés suivent la langue de Home Assistant (français ou anglais).

### Mode discret

Sur une tablette partagée, activez **Mode discret** dans l’éditeur ou ajoutez `privacy: true` à la configuration de la carte. La carte masque les montants, le tarif, l’onglet Finances et l’alerte Vacances. Elle demande uniquement les statistiques de volume. Si vous aviez sélectionné Finances ou l’euro, la carte revient à la consommation ou à une unité de volume.

Ce réglage concerne uniquement cette carte. Les droits Home Assistant, la collecte et les autres vues restent inchangés. Le titre personnalisé, les volumes, l’index et les alertes de fuite et de surconsommation restent visibles.

L’affichage des finances et le bouton d’actualisation nécessitent que Home Assistant permette de rattacher les entités au même appareil. Si le registre est indisponible, les volumes restent consultables lorsque les noms permettent de reconnaître le compteur.

## Comprendre l’affichage

La carte lit l’unité des capteurs d’eau avant de convertir les volumes en litres ou en m³. Les statistiques journalières Veolia sont déjà en litres. Si une unité de capteur est inconnue, la valeur est remplacée par un tiret.

Au changement de mois, la carte attend les nouveaux cumuls en utilisant le fuseau horaire de Home Assistant. Avec les versions de l’intégration qui exposent `mois_reference` et `mois_manquants`, l’onglet Année indique les mois dont le cumul officiel manque. Le graphique continue d’afficher les relevés journaliers disponibles. Avec une ancienne version, la carte utilise la dernière synchronisation ou, à défaut, la date du relevé ou de mise à jour de l’entité.

- **Jour** : le dernier relevé publié et les sept derniers jours. La goutte représente le pourcentage du seuil de surconsommation.
- **Semaine** : du lundi au dimanche de la semaine du relevé. La ligne pointillée montre la semaine précédente si les données sont disponibles. La goutte compare les deux volumes hebdomadaires.
- **Mois et année** : consommation et coût estimé de la période, avec projection en fin de période. La goutte compare la consommation à la projection, pas à un budget.
- **Finances** (intégration v1.15.0 ou ultérieure) : activez **Configurer → Factures et mensualisation** sur l’abonnement concerné. Les dates et montants deviennent visibles aux utilisateurs ayant accès aux entités de la carte. Avec l’intégration v1.17.0 ou ultérieure, la carte affiche aussi les prix estimés, les moyennes annuelles et leur fiabilité. Les versions antérieures conservent l’affichage précédent, et sans les capteurs financiers la carte garde ses quatre onglets de consommation.
- **Périodes passées** : les flèches à côté de la date remontent jour par jour, semaine par semaine, mois par mois ou année par année, jusqu’au premier relevé enregistré dans Home Assistant. **Actuel** ramène à la période en cours. Les valeurs passées additionnent les statistiques journalières : elles peuvent différer du total officiel de Veolia, et la carte indique les jours sans relevé. La prévision, l’évolution et le pourcentage de la goutte ne concernent que la période actuelle. Les alertes, l’index et le tarif restent toujours les plus récents. Les flèches sont absentes du format compact.
- **Graphiques de consommation** : touchez une barre ou utilisez les flèches du clavier pour lire le détail. Les variations en pourcentage concernent les volumes, même si vous choisissez l’euro.
- **Lecture du graphique** — Un trait bleu indique un zéro publié. Un contour orange en pointillés signale une valeur absente dans les statistiques. Les jours après le dernier relevé restent vides. Les hachures orange indiquent des données partielles. En euros, une journée sans volume peut inclure la part fixe seule. Touchez la barre pour le vérifier.
- **Détails du compteur** — Consultez la dernière synchronisation réussie, la prochaine prévue si disponible, les jours manquants de l’année (les cinq dernières dates en aperçu), les moyennes et les records. Touchez une ligne pour ouvrir le capteur. Le graphique utilise les statistiques de Home Assistant, tandis que le nombre annuel de jours manquants vient du contrôle effectué par l’intégration.
- **Actualisation** — Si le compteur annonce un délai, le bouton indique quand réessayer sans relancer le service. Une demande envoyée est distincte d’une synchronisation réussie. Les heures suivent le fuseau de Home Assistant. Les messages détaillés dépendent de la version de l’intégration.
- **Alertes** : surconsommation, suspicion de fuite, vacances, retard et écarts de données. Le relevé peut avoir plusieurs jours de retard. Il ne s’agit pas d’une détection de fuite en temps réel.

### Lire l’onglet Finances

- **Prochain prélèvement** : le compte à rebours suit le calendrier de Home Assistant. La barre indique la part du montant total dont le paiement est confirmé. Le compteur, lui, indique le nombre d’échéances confirmées.
- **Échéancier** : touchez une pastille pour afficher sa date, son montant et son statut, ou dépliez la liste. Une coche indique un paiement confirmé, le point bleu la prochaine échéance, un cercle vide un prélèvement prévu. Le point d’exclamation indique une absence de confirmation, pas un impayé. Les lignes marquées d’une croix restent consultables mais ne comptent ni dans les totaux ni dans le nombre d’échéances.
- **Facturation** : la dernière facture et le dernier volume facturé peuvent concerner des périodes différentes. La carte reprend uniquement les écarts calculés par l’intégration. Le prix moyen inclut les frais fixes et ne remplace pas le tarif configuré. Un tiret indique une valeur inconnue. Dépliez **Pourquoi ces tirets ?** pour voir les conditions de calcul. Si l’intégration ignore des factures illisibles ou en double (attribut `ignored_invoices`), la carte en affiche le nombre ; les montants qui peuvent en dépendre restent inconnus.
- **Comparaison annuelle** : touchez une barre pour ouvrir le capteur correspondant. Les totaux portent sur les documents disponibles, par date d’émission pour les factures et date de fin de période pour les volumes. Sous les barres, la carte indique le montant ou le volume de référence de l’année précédente pour les seules périodes comparables. Par exemple, 120 € au premier semestre contre 100 € au premier semestre précédent donnent +20 %, même avec un total de 250 € pour toute l’année précédente. Si les périodes ne correspondent pas ou si l’intégration ne fournit pas encore `reference_total`, les totaux restent visibles sans pourcentage.
- **Prix de l’eau et prévisions** (intégration v1.17.0 ou ultérieure) : ce panneau reprend la fiabilité du dernier prix facturé, les deux prix TTC estimés et la source du tarif prévisionnel. **Prix moyen TTC estimé** inclut l’abonnement ; **Prix estimé hors abonnement** retire la part fixe configurée. Ce sont des estimations, pas des tarifs contractuels. Un tiret remplace une valeur indisponible.
- **Fiabilité et motif** : les badges **Confirmé**, **Estimé**, **Estimation globale** ou **Indisponible** reprennent les attributs des capteurs. Pour le dernier prix, le badge distingue un rapprochement par les dates de facturation, une estimation selon la date d’émission ou le motif d’indisponibilité. Le motif est aussi affiché sous une moyenne annuelle ou une évolution qui en expose un. Touchez une ligne pour ouvrir le capteur correspondant.
- **Moyennes annuelles et évolution** : le panneau Comparaison annuelle complète les totaux par les prix moyens TTC des périodes terminées pour chacune des deux années, puis par leur évolution. Une **Estimation globale** utilise les totaux calendaires. Dans ce cas, l’évolution du prix est masquée, faute de correspondance vérifiée entre factures et volumes. Les évolutions de prix sont affichées avec une flèche et deux décimales.
- **Tarif des prévisions dès demain** : la ligne indique si les prévisions utilisent le tarif manuel ou automatique, ou pourquoi elles reviennent au tarif manuel. La carte ne modifie jamais ce réglage. Avec une intégration antérieure à la v1.17.0, les blocs de prix ne sont pas affichés ; un attribut ou un capteur absent n’empêche pas le reste de l’onglet de fonctionner.

Le format compact masque le graphique de consommation, le bloc de prévision et la ligne index/tarif. Dans Finances, il résume les prélèvements et la dernière facture. **Voir les détails** redonne accès à l’échéancier, aux prix, à leur fiabilité et aux comparaisons. La carte ne nécessite aucune autre carte personnalisée.

## Dépannage

| Symptôme | À vérifier |
| --- | --- |
| `Custom element doesn't exist` | Vérifiez le chargement du module et rechargez le navigateur. Le type Lovelace est `custom:veolia-compteur-card`, sans préfixe `ha-`. |
| Compteur absent | Vérifiez que l’intégration est chargée et que les entités du compteur sont activées. Les identifiants générés par l’intégration permettent la détection. |
| Graphique vide | Vérifiez Recorder et les statistiques externes `veolia_compteur:eau_<abonnement>` et `veolia_compteur:cout_<abonnement>`. |
| Coût inconnu | Configurez le tarif dans l’intégration et vérifiez les données disponibles sur la période. |
| Écart entre graphique et total | L’histogramme utilise les statistiques journalières de Home Assistant. Les totaux officiels Veolia peuvent être corrigés ou publiés à un autre moment. |

Le bouton d’actualisation demande une synchronisation à l’intégration. Il ne force pas la publication d’un nouveau relevé par Veolia.

## English quick start

The optional **Finances** tab requires Veolia Compteur v1.15.0 or later. Enable **Invoices and instalments** for the selected subscription. Tap a dot to inspect a payment or a bar to open an annual total. Unconfirmed does not mean unpaid. Excluded instalments are not counted. Annual totals cover available records only and may span different periods. In compact mode, select **Show details** for the full schedule and comparisons. If the integration ignores unreadable or duplicate invoices, the card shows how many. Earlier versions retain the four consumption tabs.

With Veolia Compteur v1.17.0 or later, the same tab adds estimated prices with and without the fixed fee, the reliability and reason of the billed price, annual average prices, their change and the forecast price source. Estimates are not contractual tariffs. Reliability, reasons and sources are shown in the card’s language; rows open the matching sensor. Earlier integration versions hide these blocks and keep the previous view, and missing values never break the rest of the tab.

Use the arrows next to the date to browse earlier days, weeks, months or years, back to the first reading stored in Home Assistant. Past values add up daily statistics and may differ from the official Veolia totals. Arrows are not shown in compact mode.

Install [Veolia Compteur](https://github.com/damien51/ha-veolia-compteur) v1.12.0 or later first. Add this repository as a custom **Dashboard** plugin in the Marketplace, install it, then refresh your browser. Select **Veolia Compteur** in the card picker or use `type: custom:veolia-compteur-card`. With multiple subscriptions, pick a meter in the visual editor. The card uses Home Assistant's daily statistics, not live meter readings.

[Historique des versions](CHANGELOG.md) · [Signaler un problème](https://github.com/damien51/ha-veolia-compteur-card/issues) · [Licence MIT](LICENSE)

Projet communautaire indépendant, sans affiliation avec Veolia.
