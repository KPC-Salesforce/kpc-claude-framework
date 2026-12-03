#!/usr/bin/env node
// Hook SessionStart : dans un projet Salesforce DX sans CLAUDE.md,
// suggère de lancer /kpc-sf-core:init-projet.
// Écrit en Node (présent partout où la Salesforce CLI est installée) : aucune dépendance.

const fs = require("fs");
const path = require("path");

const cwd = process.cwd();
const isSfdxProject = fs.existsSync(path.join(cwd, "sfdx-project.json"));
const hasClaudeMd = fs.existsSync(path.join(cwd, "CLAUDE.md"));

if (isSfdxProject && !hasClaudeMd) {
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "SessionStart",
        additionalContext:
          "Projet Salesforce sans CLAUDE.md : proposer à l'utilisateur de lancer /kpc-sf-core:init-projet pour l'initialiser avec le cadre KPC.",
      },
    })
  );
}

process.exit(0);
