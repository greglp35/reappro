# Plan technique — AJI Hub Communication & Aide à la Vente V3

## Architecture retenue
Application autonome HTML/CSS/JavaScript vanilla, sans framework ni backend obligatoire pour P0.

### Couches internes
- CONFIG
- CORE : Database, Router, Store, EventBus, Permissions UX, Search, Import, Export, Validation, Audit, Errors
- DOMAIN : Communication, Article, Stock, Knowledge, Action, Decision
- UI : Shell, Components, Dialog, Drawer, Toast, Forms
- VIEWS : Cockpit, Feed, Article360, Stock, Knowledge, Actions, Search, Admin

## Stockage
- IndexedDB : données métier structurées
- localStorage : préférences UI uniquement
- JSON versionné : sauvegarde/restauration
- CSV/XLSX : import/export métier

## Invariants techniques
1. Article est l’identité produit unique.
2. StockLine référence `articleId` et `snapshotId`.
3. Le Cockpit est calculé depuis les objets métier, jamais dupliqué.
4. Les suppressions relationnelles critiques sont bloquées ou logiques.
5. Toute migration de schéma est explicite et testable.
6. Les données d’exemple restent distinguables des données réelles.
7. Aucun secret dans le dépôt ni le HTML.

## Import stock
Pipeline : File → Parse → Mapping → Preview → Validate → Quarantine → Commit → Snapshot.

Contrôles minimum :
- référence vide/inconnue ;
- site inconnu ;
- quantité invalide ;
- doublon clé métier ;
- colonnes obligatoires absentes ;
- format fichier non supporté.

## Recherche
Index logique transversal avec normalisation casse/accents sur :
- référence ;
- désignation ;
- marque ;
- famille ;
- titre/contenu de connaissance ;
- information ;
- action ;
- décision.

## Sécurité
Les permissions locales gouvernent l’UX, pas la confidentialité forte. Toute exigence de vraie isolation utilisateur déclenche un chantier serveur séparé.

## Qualité
- validation syntaxique JavaScript ;
- aucun TODO caché ;
- aucun bouton fictif ;
- erreurs visibles ;
- tests CRUD/persistance/import/recherche/restauration ;
- vérification Android réelle avant READY.

## Phasage
1. Durcissement socle et diagnostic.
2. Import stock réel et mapping définitif.
3. Article 360° réel.
4. Chaîne Communication → Action → Décision → Connaissance.
5. Recette mobile terrain.
6. Résilience et restauration.
7. Convergence spec/code et traitement des écarts.

## Décisions différées
- synchronisation multi-utilisateur ;
- SharePoint/M365 ;
- backend ;
- authentification réelle ;
- chat temps réel.
