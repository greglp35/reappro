# Constitution — AJI Hub Communication & Aide à la Vente

## 1. Sources de vérité avant le code
Toute évolution commence par identifier les sources métier réelles, les contraintes techniques officielles et les décisions projet existantes. Une hypothèse n’est jamais transformée silencieusement en fait.

Classification obligatoire : `FACT`, `CONSTRAINT`, `ASSUMPTION`, `DECISION`, `RISK`, `UNKNOWN`.

## 2. Valeur métier avant accumulation fonctionnelle
Le Hub doit transformer une information utile en compréhension, action, décision ou résultat. Il ne doit pas devenir un ERP, un CRM généraliste, un PIM complet ou un réseau social interne.

Chaîne de référence : `SOURCE → CONNAISSANCE → ACTION → DÉCISION → RÉSULTAT`.

## 3. Architecture P0 autonome
Le périmètre P0 fonctionne en HTML/CSS/JavaScript vanilla, offline-first, sans backend obligatoire et sans dépendance réseau critique. IndexedDB est le stockage structuré principal ; localStorage est réservé aux préférences légères.

Le chat temps réel, l’authentification forte et la synchronisation multi-utilisateur sont hors P0 et nécessitent une décision d’architecture séparée.

## 4. Minimal Data by Design
Aucun champ, événement, historique ou donnée personnelle n’est collecté sans utilité métier démontrée. Aucun secret, token, mot de passe, donnée client sensible, donnée RH ou marge individuelle ne doit être stocké dans GitHub ou dans le HTML.

## 5. Une donnée a un propriétaire
Un objet Article est unique et partagé par Article 360°, Stock, Documents et Connaissances. Le Stock est une observation datée, jamais une seconde identité produit.

Toute action possède un responsable. Toute décision possède un décideur.

## 6. Imports contrôlés
Tout import suit : fichier → lecture → mapping → aperçu → validation → contrôles → quarantaine → import → snapshot.

Aucun import aveugle n’est autorisé. Une variation de stock ne doit jamais être interprétée automatiquement comme une vente.

## 7. Pas de fausse sécurité
Les rôles locaux servent l’UX et la prévention des erreurs. Ils ne constituent pas une frontière de sécurité. Toute confidentialité réelle exige une architecture serveur adaptée.

## 8. Pas de fausse fonctionnalité
Tout bouton visible est fonctionnel, explicitement désactivé ou clairement marqué indisponible. Aucun faux chat, faux temps réel, fausse synchronisation ou faux login sécurisé.

## 9. UX terrain
L’application doit être lisible en quelques secondes, utilisable sur mobile, avec de grandes cibles tactiles, une navigation stable, des erreurs compréhensibles et sans surcharge visuelle.

## 10. Traçabilité et gates
Toute exigence importante utilise un identifiant `REQ-XXX`, un critère d’acceptation, un test et une preuve.

Gates : G0 Sources, G1 Besoin, G2 Architecture, G3 Données/Sécurité, G4 Prototype fonctionnel, G5 Qualité, G6 Mise en service, G7 Exploitation.

## 11. Statuts de sortie
Seuls les statuts `READY`, `READY_WITH_RESERVATIONS`, `NOT_READY` et `BLOCKED` sont autorisés. Ne jamais déclarer « 100 % sécurisé », « aucun bug » ou « parfaitement conforme ».
