# AJI Réappro

Application HTML autonome de pilotage du réapprovisionnement pour une agence de négoce de matériaux.

## Démarrage

1. Télécharger le dépôt ou uniquement `index.html`.
2. Ouvrir `index.html` dans Chrome ou Edge.
3. Cliquer sur **Importer** et sélectionner un export CSV, JSON ou XLSX.
4. Contrôler la prévisualisation avant de valider l'import.
5. Vérifier les propositions, les quantités et les conditions fournisseurs.
6. Créer les brouillons puis les valider humainement avant toute saisie ou transmission dans l'outil officiel.

L'application fonctionne sans serveur, sans compte et sans dépendance distante. Les données restent dans IndexedDB sur l'appareil utilisé.

## Sources de vérité

1. ERP TFI/MTX : stock et données métier officiels.
2. Excel SharePoint contrôlé : base métier V1 lorsqu'il est mis en place.
3. AJI Réappro : interface locale d'analyse, de préparation et d'export.
4. Sauvegarde JSON : transport ou restauration technique, jamais vérité centrale.

L'application ne transmet aucune commande et n'écrit pas dans l'ERP.

## Fonctions incluses

- cockpit avec ruptures, urgences, valeur proposée et brouillons ;
- calcul de couverture à partir des ventes sur 30 jours ;
- prise en compte du stock, des commandes ouvertes, du mini, du maxi, du délai et du colisage ;
- filtres par priorité, fournisseur, recherche et montant minimum ;
- modification manuelle des quantités proposées ;
- création de brouillons groupés par fournisseur ;
- validation humaine et annulation avec remise des quantités dans le calcul ;
- référentiels articles et fournisseurs modifiables ;
- import CSV, JSON et XLSX simple, avec prévisualisation et rapport d'anomalies ;
- export CSV UTF-8 compatible Excel ;
- sauvegarde et restauration JSON versionnées ;
- journal local des opérations importantes ;
- interface responsive ordinateur et mobile ;
- jeu de démonstration sans donnée client.

## Colonnes d'import

Les noms sont reconnus même s'ils utilisent des variantes courantes. Les deux premières colonnes sont obligatoires.

| Donnée | Exemples d'en-têtes reconnus |
|---|---|
| Code article | `CodeArticle`, `Code article`, `Référence`, `SKU` |
| Désignation | `Designation`, `Libellé`, `Article`, `Description` |
| Famille | `Famille`, `Famille article` |
| Fournisseur | `Fournisseur`, `Fournisseur principal` |
| Stock | `Stock`, `Stock réel`, `Quantité stock` |
| Mini | `StockMini`, `Mini`, `Minimum` |
| Maxi | `StockMaxi`, `Maxi`, `Maximum` |
| Ventes 30 jours | `Ventes30J`, `Ventes 30`, `Conso30` |
| En commande | `EnCommande`, `Commandes`, `Qté commandée` |
| Délai | `DelaiJours`, `Délai`, `LeadTime` |
| Colisage | `Colisage`, `Conditionnement`, `Pack` |
| Prix d'achat | `PrixAchat`, `Prix achat`, `PA` |
| Localisation | `Localisation`, `Emplacement`, `Adresse` |

Le XLSX doit utiliser la première ligne comme en-têtes. La première feuille lisible est importée. Si un classeur complexe n'est pas reconnu, l'enregistrer en **CSV UTF-8** depuis Excel.

## Règle de proposition

L'application calcule :

- le stock disponible = stock actuel + quantité déjà commandée ;
- la consommation journalière = ventes 30 jours / 30 ;
- la couverture = stock disponible / consommation journalière ;
- la cible = maximum entre stock maxi, stock mini et consommation sur délai + horizon ;
- la quantité proposée = besoin arrondi au multiple de colisage supérieur.

Les réglages **horizon de couverture** et **seuil de surveillance** sont modifiables dans Paramètres.

## Sécurité et limites

- Aucun secret, mot de passe, jeton, identifiant ERP ou donnée client ne doit être ajouté dans ce dépôt public.
- Les adresses email de démonstration sont volontairement vides.
- Masquer un bouton n'est pas un contrôle d'accès : cette V1 locale ne gère pas l'authentification multi-utilisateur.
- IndexedDB est propre au navigateur et à l'origine utilisée. Une sauvegarde JSON régulière reste nécessaire.
- Le CSV est protégé contre l'interprétation de cellules comme formules Excel.
- Un brouillon validé dans l'application n'est pas une commande envoyée.

## Test rapide

Avec Node.js installé :

```bash
node tests/smoke-check.js
```

Le test vérifie la syntaxe JavaScript, les vues obligatoires, le calcul, le mapping CSV, les incohérences mini/maxi et la protection des exports.

## Version

V1.0.0 - schéma de données 1.

