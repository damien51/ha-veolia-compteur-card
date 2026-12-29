# Veolia Compteur Card

La carte compagnon de l’[intégration Veolia Compteur](https://github.com/damien51/ha-veolia-compteur) pour Home Assistant. Consultez votre consommation d’eau, vos coûts, vos prévisions et vos factures, en litres, en m³ ou en euros.

> [!IMPORTANT]
> **Cette carte est maintenant incluse dans l’[intégration Veolia Compteur](https://github.com/damien51/ha-veolia-compteur), à partir de la version 1.23.0.** Ce dépôt n’est plus mis à jour.
>
> 1. Mettez l’intégration à jour, puis redémarrez Home Assistant.
> 2. Retirez **Veolia Compteur Card** du Marketplace, redémarrez, puis rechargez votre navigateur.
>
> Vos tableaux de bord ne changent pas. [Marche à suivre détaillée](https://github.com/damien51/ha-veolia-compteur/blob/main/docs/carte.md#ancienne-carte) · [Signaler un problème](https://github.com/damien51/ha-veolia-compteur/issues)
>
> **English:** this card now ships with the [Veolia Compteur integration](https://github.com/damien51/ha-veolia-compteur) (v1.23.0 or later). Update the integration, restart, remove this card from the Marketplace, restart again and refresh your browser. Your dashboards stay as they are. This repository is no longer updated.

La suite décrit la dernière version séparée, la 1.8.1.

![Semaine du dernier relevé comparée à la semaine précédente](images/semaine.png)

*Toutes les captures utilisent des données fictives.* [English quick start](#english-quick-start)

## Il faut d’abord l’intégration

Le projet comporte deux parties :

1. **[Veolia Compteur](https://github.com/damien51/ha-veolia-compteur)**, l’intégration, se connecte à votre espace client et récupère les relevés.
2. **Veolia Compteur Card**, cette carte, les affiche dans vos tableaux de bord. Elle ne demande aucun identifiant Veolia.

Il vous faut Home Assistant 2026.12.0 ou ultérieur et l’intégration **v1.12.0 ou ultérieure**, avec au moins un compteur configuré.

## Aperçu

### Jour, thème sombre

<img src="images/jour.png" width="380" alt="Dernière journée publiée, sept derniers jours et prévision mensuelle sur mobile">

### Périodes passées

Les flèches à côté de la date remontent jusqu’au premier relevé enregistré dans Home Assistant.

![Mois de novembre en euros, avec le coût de chaque jour](images/mois-passe.png)

### Finances

Cet onglet apparaît si vous activez **Factures et mensualisation** dans l’intégration (v1.15.0 ou ultérieure).

![Prochain prélèvement, échéancier, dernière facture et comparaison annuelle](images/finances.png)

Sur téléphone, les panneaux se replient derrière leur chiffre clé :

<img src="images/finances-mobile.png" width="380" alt="Prochain prélèvement, mensualisation et panneaux repliés sur mobile">

### Vue compacte

Le bouton à côté de l’actualisation passe d’une vue à l’autre. Dans la vue complète, touchez le titre d’une section pour la replier.

<img src="images/compact.png" width="380" alt="Carte compacte du mois en cours, avec mini graphique">

### Thème Home Assistant

La carte peut reprendre les couleurs et les arrondis de votre thème : choisissez **Thème Home Assistant** dans **Apparence**.

<img src="images/theme.png" width="380" alt="Carte aux couleurs du thème Home Assistant par défaut">

[Comprendre chaque valeur affichée](docs/affichage.md)

## Installation

1. Installez et configurez l’[intégration Veolia Compteur](https://github.com/damien51/ha-veolia-compteur), puis attendez la première synchronisation.
2. Ouvrez le lien d’installation ci-dessus ou ajoutez le dépôt personnalisé `https://github.com/damien51/ha-veolia-compteur-card` dans la catégorie **Tableau de bord / Dashboard** (`plugin`).
3. Installez **Veolia Compteur Card**, puis rechargez le navigateur.
4. Modifiez le tableau de bord, choisissez **Ajouter une carte → Veolia Compteur** et sélectionnez votre compteur si nécessaire.

<details>
<summary>Installation manuelle</summary>

Téléchargez [ha-veolia-compteur-card.js](https://github.com/damien51/ha-veolia-compteur-card/releases/latest/download/ha-veolia-compteur-card.js) et copiez-le dans `www/` du dossier de configuration. Dans **Paramètres → Tableaux de bord → ⋮ → Ressources**, ajoutez un **Module JavaScript** :

```text
/local/ha-veolia-compteur-card.js?v=1.8.1
```

Rechargez la page. Pour les mises à jour manuelles, remplacez le fichier et adaptez `?v=`. Ne chargez qu’une seule copie du module, y compris si vous utilisiez déjà `frontend.extra_module_url`.

</details>

## Configuration

L’éditeur graphique suffit : la carte détecte automatiquement un compteur unique. En YAML, par exemple pour afficher le mois en euros :

```yaml
type: custom:veolia-compteur-card
period: "month"
unit: "€"
```

| Option | Valeurs | Par défaut |
| --- | --- | --- |
| `title` | Texte | Eau / Water |
| `meter` | Identifiant du compteur tel qu’affiché dans l’éditeur, entre guillemets | Automatique si un seul compteur |
| `period` | `day`, `week`, `month`, `year`, `finances` (si activé) | `day` |
| `unit` | `L`, `m³`, `€` | L pour le jour, m³ pour les autres périodes |
| `theme` | `auto`, `light`, `dark`, `home-assistant` (couleurs de votre thème) | `auto` |
| `compact` | `true` ou `false` : vue affichée au départ | `false` |
| `privacy` | Mode discret pour les écrans partagés | `false` |

Avec plusieurs abonnements, ajoutez une carte par compteur et choisissez le numéro correspondant dans chaque éditeur. Les libellés suivent la langue de Home Assistant (français ou anglais).

### Mode discret

Sur une tablette partagée, activez **Mode discret** dans l’éditeur ou ajoutez `privacy: true` à la configuration de la carte. La carte masque les montants, le tarif, l’onglet Finances et l’alerte Vacances. Elle demande uniquement les statistiques de volume. Si vous aviez sélectionné Finances ou l’euro, la carte revient à la consommation ou à une unité de volume.

Ce réglage concerne uniquement cette carte. Les droits Home Assistant, la collecte et les autres vues restent inchangés. Le titre personnalisé, les volumes, l’index et les alertes de fuite et de surconsommation restent visibles.

L’affichage des finances et le bouton d’actualisation nécessitent que Home Assistant permette de rattacher les entités au même appareil. Si le registre est indisponible, les volumes restent consultables lorsque les noms permettent de reconnaître le compteur.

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

This is the companion card for the [Veolia Compteur](https://github.com/damien51/ha-veolia-compteur) integration, which fetches the readings. Install and configure the integration (v1.12.0 or later) first.

1. Add this repository as a custom **Dashboard** plugin in the Marketplace, install it, then refresh your browser.
2. Select **Veolia Compteur** in the card picker or use `type: custom:veolia-compteur-card`. With multiple subscriptions, pick a meter in the visual editor.

Labels follow your Home Assistant language (English or French). The arrows next to the date browse past periods. The optional **Finances** tab requires integration v1.15.0 or later, with **Invoices and instalments** enabled. Unconfirmed does not mean unpaid, and estimated prices are not contractual tariffs. The card shows published daily readings, not live ones.

[Historique des versions](CHANGELOG.md) · [Signaler un problème](https://github.com/damien51/ha-veolia-compteur/issues) · [Licence MIT](LICENSE)

Projet communautaire indépendant, sans affiliation avec Veolia.
