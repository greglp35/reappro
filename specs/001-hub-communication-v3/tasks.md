# Tâches — AJI Hub Communication & Aide à la Vente V3

## Phase 0 — Socle et preuves
- [ ] T001 Vérifier démarrage sur base vide.
- [ ] T002 Tester création/modification/suppression sur chaque objet CRUD.
- [ ] T003 Tester persistance IndexedDB après fermeture/réouverture.
- [ ] T004 Ajouter diagnostic système visible : version, schéma, stockage, dernier import, dernière sauvegarde.
- [ ] T005 Vérifier qu’aucun bouton visible n’est fictif.
- [ ] T006 Vérifier gestion explicite des erreurs de stockage et fichiers invalides.

## Phase 1 — Stock réel
- [ ] T010 Importer le classeur Excel réel de stock.
- [ ] T011 Identifier et documenter les colonnes réelles.
- [ ] T012 Figer mapping Référence/Désignation/Site/Dépôt/Quantité.
- [ ] T013 Tester références inconnues.
- [ ] T014 Tester sites inconnus.
- [ ] T015 Tester quantités négatives et non numériques.
- [ ] T016 Tester doublons de clé métier.
- [ ] T017 Vérifier preview avant commit.
- [ ] T018 Vérifier quarantaine et motifs.
- [ ] T019 Vérifier création d’un snapshot unique et daté.
- [ ] T020 Vérifier rollback/restauration après import.

## Phase 2 — Article 360° réel
- [ ] T030 Relier chaque ligne de stock à l’Article unique.
- [ ] T031 Importer/enrichir références et désignations réelles.
- [ ] T032 Ajouter données techniques réellement disponibles.
- [ ] T033 Ajouter documents réellement disponibles.
- [ ] T034 Ajouter arguments vendeurs sourcés.
- [ ] T035 Ajouter cross-sell par pertinence métier, pas par marge par défaut.
- [ ] T036 Exécuter le test vendeur 30 secondes.

## Phase 3 — Communication vers action
- [ ] T040 Transformer une publication en Action avec provenance.
- [ ] T041 Transformer une alerte en Action.
- [ ] T042 Relier une Action à un Article lorsque pertinent.
- [ ] T043 Relier une Décision à sa source.
- [ ] T044 Capitaliser une Décision validée en KnowledgeItem.
- [ ] T045 Vérifier qu’une Action possède toujours un ownerId.
- [ ] T046 Vérifier qu’une Décision possède toujours un decisionMakerId.

## Phase 4 — Recherche globale
- [ ] T050 Tester référence exacte.
- [ ] T051 Tester recherche partielle.
- [ ] T052 Tester accents et casse.
- [ ] T053 Tester résultats croisés Article/Connaissance/Action/Information/Décision.
- [ ] T054 Tester absence de résultat et message utilisateur.

## Phase 5 — Mobile terrain
- [ ] T060 Tester Android Chrome réel.
- [ ] T061 Tester navigation à une main.
- [ ] T062 Vérifier tailles de cibles tactiles.
- [ ] T063 Tester formulaires avec clavier mobile.
- [ ] T064 Tester recherche rapide depuis mobile.
- [ ] T065 Tester import de fichier depuis Android.
- [ ] T066 Tester modales/drawers/scroll sans blocage.

## Phase 6 — Sauvegarde et résilience
- [ ] T070 Exporter une sauvegarde JSON versionnée.
- [ ] T071 Effacer la base locale de test.
- [ ] T072 Restaurer depuis la sauvegarde avec preview.
- [ ] T073 Vérifier compatibilité schemaVersion.
- [ ] T074 Tester fichier de sauvegarde corrompu.
- [ ] T075 Tester ancienne version nécessitant migration.
- [ ] T076 Tester erreur/quota de stockage.

## Phase 7 — Convergence Spec Kit
- [ ] T080 Comparer le HTML réel à spec.md.
- [ ] T081 Comparer le HTML réel à plan.md.
- [ ] T082 Vérifier couverture REQ-001 à REQ-015.
- [ ] T083 Ajouter toute divergence non résolue à tasks.md.
- [ ] T084 Classer les anomalies P0/P1/P2/P3.
- [ ] T085 Déterminer READY / READY_WITH_RESERVATIONS / NOT_READY / BLOCKED.

## Phase 8 — Architecture future, uniquement après gates précédents
- [ ] T090 Décider si un besoin multi-utilisateur réel existe.
- [ ] T091 Étudier SharePoint/M365 ou backend seulement si justifié.
- [ ] T092 Définir sécurité serveur avant toute donnée confidentielle.
- [ ] T093 Interdire toute simulation de chat temps réel dans le HTML autonome.
