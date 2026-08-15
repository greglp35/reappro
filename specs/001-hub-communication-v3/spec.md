# Spécification — AJI Hub Communication & Aide à la Vente V3

## Objectif
Construire et éprouver un Hub métier autonome qui centralise communication utile, Article 360°, stock importé, connaissances, actions, décisions et recherche globale sans se transformer en ERP/CRM ou en faux outil temps réel.

## Utilisateurs
- Magasinier
- Vendeur
- Expert
- Responsable
- Administrateur local
- Lecture seule

## Parcours prioritaires
### US-001 — Retrouver un article rapidement
En tant que vendeur, je veux rechercher une référence ou une désignation et accéder en moins de 30 secondes aux informations utiles, documents, arguments, produits associés et fraîcheur du stock.

Critères d’acceptation :
- recherche exacte et partielle ;
- résultat typé ;
- fiche Article 360° unique ;
- état/fraîcheur du dernier snapshot visible.

### US-002 — Importer un stock réel sans polluer la base
En tant que responsable, je veux importer un CSV/XLSX, prévisualiser le mapping, détecter les anomalies et isoler les lignes invalides avant création d’un snapshot.

Critères d’acceptation :
- mapping visible avant validation ;
- référence, site et quantité contrôlés ;
- doublons/anomalies dirigés vers quarantaine ;
- aucun import partiel silencieux ;
- snapshot daté et traçable.

### US-003 — Capitaliser une connaissance
En tant qu’expert, je veux créer une connaissance sourcée, la relier à un ou plusieurs articles et indiquer son niveau de confiance.

### US-004 — Transformer une information en action
En tant que responsable, je veux transformer une information, une alerte ou une connaissance en action affectée, avec responsable, échéance et provenance.

### US-005 — Consulter le cockpit
En tant qu’utilisateur, je veux voir immédiatement : À savoir, À faire, À valider, En retard, Alertes et fraîcheur du stock.

### US-006 — Communication social-lite
En tant qu’utilisateur, je veux publier une information métier par agence, mentionner une personne/équipe et utiliser des réactions simples sans créer un réseau social complet.

### US-007 — Sauvegarder et restaurer
En tant qu’administrateur local, je veux exporter une sauvegarde versionnée puis la restaurer avec contrôle et aperçu avant remplacement.

## Exigences fonctionnelles
- REQ-001 : un Article possède une identité unique partagée entre modules.
- REQ-002 : le Stock référence un Article et un Snapshot daté.
- REQ-003 : la recherche globale couvre Article, Connaissance, Information, Action et Décision.
- REQ-004 : chaque Action possède un responsable.
- REQ-005 : chaque Décision possède un décideur.
- REQ-006 : tout import stock crée un ImportBatch traçable.
- REQ-007 : toute ligne invalide est refusée ou quarantinée avec motif explicite.
- REQ-008 : toute erreur utilisateur est visible ; aucun échec silencieux.
- REQ-009 : les données structurées persistent après fermeture/réouverture du navigateur.
- REQ-010 : les données de démonstration sont marquées EXEMPLE et supprimables.
- REQ-011 : aucune dépendance réseau n’est requise pour les parcours locaux P0.
- REQ-012 : aucun rôle local n’est présenté comme une sécurité forte.
- REQ-013 : social-lite exclut followers, classement, score social et compteur public de vues.
- REQ-014 : aucune fonction serveur/temps réel n’est simulée dans le HTML.
- REQ-015 : sauvegarde et restauration utilisent une version de schéma explicite.

## Hors périmètre P0
- chat privé temps réel ;
- authentification serveur ;
- synchronisation multi-utilisateur ;
- notifications serveur ;
- données client sensibles ;
- écriture directe ERP ;
- secrets ou tokens embarqués.

## Données principales
Site, User, Role, Article, StockSnapshot, StockLine, ImportBatch, QuarantineItem, Message, MessageReaction, MessageMention, KnowledgeItem, Action, Decision, DocumentRef, AuditEvent.

## Risques
- RISK-001 : croire qu’un rôle front protège réellement les données.
- RISK-002 : dérive vers un ERP/CRM.
- RISK-003 : mappings Excel réels différents du modèle prévu.
- RISK-004 : duplication Article/Stock.
- RISK-005 : bruit informationnel par sur-notification.
- RISK-006 : stockage navigateur saturé par pièces jointes volumineuses.

## Critères de réussite
- Test vendeur Article 360° ≤ 30 secondes sur données disponibles.
- Import réel contrôlé sans pollution silencieuse.
- Persistance après redémarrage navigateur.
- Sauvegarde → effacement → restauration validée.
- Navigation mobile utilisable sur Android.
- Aucun P0 bloquant ouvert avant statut READY.
