# Checklist de qualité — AJI Hub Communication & Aide à la Vente V3

## G0 — Sources
- [ ] Les sources métier utilisées sont identifiées.
- [ ] Les hypothèses sont distinguées des faits.
- [ ] Les contradictions majeures sont documentées.

## G1 — Périmètre
- [ ] Le Hub n’empiète pas silencieusement sur ERP/CRM/PIM.
- [ ] Le temps réel et l’auth serveur restent hors P0.
- [ ] Les données interdites par défaut ne sont pas introduites.

## G2 — Architecture
- [ ] Article est l’identité produit unique.
- [ ] Stock référence Article et Snapshot.
- [ ] Le Cockpit est calculé depuis les objets métier.
- [ ] IndexedDB est le stockage métier principal.
- [ ] localStorage ne sert qu’aux préférences légères.
- [ ] La version de schéma est explicite.

## G3 — Données / sécurité
- [ ] Aucun secret/token/mot de passe réel dans le dépôt.
- [ ] Aucun rôle front n’est présenté comme sécurité forte.
- [ ] Le registre minimal des données est justifié.
- [ ] Les pièces jointes volumineuses ne sont pas stockées sans justification.

## G4 — Fonctionnel
- [ ] CRUD réellement câblé.
- [ ] Recherche globale fonctionnelle.
- [ ] Import avec preview et validation.
- [ ] Quarantaine fonctionnelle.
- [ ] Sauvegarde/restauration fonctionnelle.
- [ ] Aucun bouton fictif.

## G5 — Qualité
- [ ] Aucun P0 ouvert.
- [ ] Aucun P1 bloquant.
- [ ] Syntaxe JavaScript valide.
- [ ] États vides gérés.
- [ ] Erreurs visibles et compréhensibles.
- [ ] Test vendeur 30 secondes passé.
- [ ] Test Android réel passé.
- [ ] Sauvegarde → effacement → restauration passée.

## G6 — Mise en service
- [ ] Version du livrable figée.
- [ ] Sauvegarde de référence créée.
- [ ] Rollback documenté.
- [ ] Responsables identifiés.
- [ ] Statut final explicite : READY / READY_WITH_RESERVATIONS / NOT_READY / BLOCKED.

## G7 — Exploitation
- [ ] Procédure incident définie.
- [ ] Migration de schéma documentée.
- [ ] Revue périodique des données prévue.
- [ ] Les évolutions repartent de spec/plan/tasks et non d’un patch opportuniste.
