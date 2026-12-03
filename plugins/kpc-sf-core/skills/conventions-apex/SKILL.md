---
name: conventions-apex
description: Conventions de code Apex KPC (nommage, triggers, bulkification, sécurité, tests). Utiliser dès qu'on écrit, modifie ou relit une classe Apex, un trigger ou une classe de test dans un projet KPC.
---

# Conventions Apex KPC

Appliquer ces règles en plus des bonnes pratiques Salesforce standard.
Si le `CLAUDE.md` du projet définit une règle différente, la règle du projet l'emporte.

## Nommage

- Classes : `PascalCase`, suffixées par leur rôle : `AccountService`, `AccountSelector`, `AccountTriggerHandler`, `AccountServiceTest`.
- Méthodes et variables : `camelCase`. Constantes : `UPPER_SNAKE_CASE`.
- Préfixe projet éventuel : défini dans le `CLAUDE.md` du projet.

## Triggers

- Un seul trigger par objet, sans logique : il délègue à une classe `<Objet>TriggerHandler`.
- Le handler doit pouvoir être désactivé (Custom Setting ou Custom Metadata de bypass).

## Bulkification et limites

- Jamais de SOQL ni de DML dans une boucle.
- Toujours raisonner sur des collections (`List`, `Set`, `Map<Id, SObject>`).

## Sécurité

- `with sharing` par défaut ; `without sharing` uniquement avec un commentaire qui justifie le choix.
- Requêtes en `WITH USER_MODE` (ou `Security.stripInaccessible`) pour respecter CRUD/FLS.
- Aucun identifiant, mot de passe ou URL d'API en dur : utiliser des Named Credentials.

## Tests

- Une classe de test par classe métier, données créées via une `TestDataFactory`.
- Tester en masse (au moins 200 enregistrements) en plus des cas unitaires.
- Assertions explicites (`Assert.areEqual`, avec message) ; pas de test sans assertion.
- Callouts simulés avec `HttpCalloutMock`.

<!-- TODO équipe : compléter avec les conventions maison (logging, gestion d'erreurs, etc.) -->
