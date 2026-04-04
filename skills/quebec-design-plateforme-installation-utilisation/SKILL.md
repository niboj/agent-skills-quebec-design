---
name: quebec-design-plateforme-installation-utilisation
description: Utiliser pour installer, lancer, verifier et utiliser correctement la quebec-design, notamment pour le demarrage local, Docker, les commandes de validation, la structure du monorepo et les regles d’usage du socle partage.
---

# Installer et Utiliser Plateforme-Web

## Objectif

Aider a installer `quebec-design`, a lancer le demonstrateur, a utiliser le monorepo correctement et a appliquer les commandes de verification adaptees.

## Workflow

1. Verifier les prerequis.
- Node.js 22
- `pnpm`
- Docker Desktop si execution en conteneur

2. Installer le workspace.
```bash
cd quebec-design
pnpm install
```

Si `corepack` ou `pnpm install` echoue avec `SELF_SIGNED_CERT_IN_CHAIN`, utiliser `certificates/extra-ca.crt` ou `certificates/gouvqc-enterprise-ca.crt` au format PEM avec `NODE_EXTRA_CA_CERTS`.
Si le build Docker echoue avec un timeout reseau vers `registry.npmjs.org`, configurer aussi `HTTP_PROXY`, `HTTPS_PROXY` et `NO_PROXY`.

3. Choisir le mode d’execution.
- Local : `pnpm dev`
- Demonstrateur Docker : `pnpm docker:up`

4. Choisir les verifications utiles.
- Build : `pnpm build`
- Accessibilite composants : `pnpm test:a11y`
- Audit rendu : `pnpm audit:pa11y`
- Audit Lighthouse : `pnpm lighthouse`

5. Appliquer les regles d’usage du socle.
- Reutiliser `@quebec-design/ui` avant de creer un composant local
- Reutiliser `@quebec-design/tokens` avant d’ajouter des valeurs visuelles locales
- Garder la logique metier dans les applications
- Mettre a jour la documentation si les usages changent

## Quand utiliser cette skill

- Installation initiale du projet
- Demarrage local ou Docker
- Comprendre la structure du monorepo
- Savoir quelle commande lancer pour verifier un changement
- Accompagner un nouveau developpeur sur le socle

## References a lire si necessaire

- Lire [references/demarrage-et-usage.md](references/demarrage-et-usage.md) pour les details d’installation et d’exploitation.
- Lire [references/commandes-et-verifications.md](references/commandes-et-verifications.md) pour choisir les commandes appropriees.
