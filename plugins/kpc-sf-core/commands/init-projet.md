---
description: Initialise un projet Salesforce avec le cadre KPC (CLAUDE.md et .claude/settings.json types).
---

Initialise le projet courant avec le cadre KPC.

1. Vérifie qu'on est à la racine d'un projet Salesforce DX (présence de `sfdx-project.json`). Sinon, arrête-toi et explique pourquoi.
2. Lis les modèles dans `${CLAUDE_PLUGIN_ROOT}/templates/projet/`.
3. Si `CLAUDE.md` n'existe pas à la racine, crée-le à partir du modèle. Remplis ce que tu peux déduire du projet (nom, `sourceApiVersion`, dossiers de package, org par défaut via `sf config get target-org --json`). Laisse les autres zones `<à compléter>` visibles.
4. Si `.claude/settings.json` n'existe pas, crée-le à partir du modèle. S'il existe, propose seulement les ajouts manquants, sans écraser.
5. N'écrase jamais un fichier existant sans demander.
6. Termine par la liste des fichiers créés et des zones `<à compléter>` restantes.

Arguments éventuels de l'utilisateur : $ARGUMENTS
