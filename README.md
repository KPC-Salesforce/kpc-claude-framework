# kpc-claude-framework

Framework Claude Code de KPC Consulting : un catalogue de plugins (marketplace) réutilisables d'un projet Salesforce à l'autre.

## Plugins

| Plugin | Rôle |
|---|---|
| `kpc-sf-core` | Socle : conventions Apex, commande `/kpc-sf-core:init-projet`, hook de démarrage |

## Utiliser le framework dans un projet

Ajouter dans `.claude/settings.json` du projet (fichier versionné) :

```json
{
  "extraKnownMarketplaces": {
    "kpc": { "source": { "source": "git", "url": "<URL du dépôt>" } }
  },
  "enabledPlugins": { "kpc-sf-core@kpc": true }
}
```

Puis, dans le projet, lancer `/kpc-sf-core:init-projet`.

## Structure

```
.claude-plugin/marketplace.json   catalogue des plugins
plugins/<plugin>/
  .claude-plugin/plugin.json      nom, version, paramètres (userConfig)
  skills/                         savoir-faire chargé à la demande
  agents/                         sous-agents spécialisés
  commands/                       commandes /<plugin>:<commande>
  hooks/hooks.json                automatismes
  scripts/                        scripts des hooks (Node.js uniquement)
  templates/                      modèles copiés dans les projets
docs/                             documentation du framework
```

## Règles de contribution

1. **Rien de spécifique à un projet ou un client** dans les plugins : ce qui varie passe par `userConfig` ou par le `CLAUDE.md` du projet.
2. **Hooks en Node.js** (pas de Python ni de PowerShell) : Node est garanti par la Salesforce CLI.
3. **Un plugin par domaine** (socle, Genesys, Data Cloud…).
4. **Versionnage sémantique** : mettre à jour `version` dans `plugin.json` et `marketplace.json`, et le `CHANGELOG.md`.
5. Avant chaque commit : `claude plugin validate .`

## Tester en local

```powershell
claude plugin marketplace add C:\SFDX\kpc-claude-framework
claude plugin install kpc-sf-core@kpc
```
