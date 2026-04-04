# Demarrage et usage

## Installation

```bash
cd quebec-design
pnpm install
```

Si l'installation echoue a cause d'un certificat TLS d'entreprise, par exemple `SELF_SIGNED_CERT_IN_CHAIN`, ajouter le certificat racine ou intermediaire requis au format PEM dans `certificates/extra-ca.crt` ou `certificates/gouvqc-enterprise-ca.crt`, puis relancer avec :

```bash
NODE_EXTRA_CA_CERTS=./certificates/gouvqc-enterprise-ca.crt pnpm install --no-frozen-lockfile
```

## Demarrage local

```bash
pnpm dev
```

## Demarrage Docker

```bash
pnpm docker:up
```

Le service `workspace-install` installe d'abord le workspace dans les volumes persistants. Les images de developpement n'executent donc plus `pnpm install` pendant leur build.

Le build Docker charge automatiquement `certificates/extra-ca.crt` ou `certificates/gouvqc-enterprise-ca.crt` quand l'un de ces fichiers est present et l'ajoute aussi au magasin de certificats du conteneur.

Si `pnpm docker:up` ou `docker compose up --build` echoue encore avec `SELF_SIGNED_CERT_IN_CHAIN`, verifier que le fichier existe bien localement et qu'il contient une chaine PEM valide.

Si le build Docker echoue avec `ConnectTimeoutError` ou un timeout vers `registry.npmjs.org`, verifier la sortie internet du conteneur et definir `HTTP_PROXY`, `HTTPS_PROXY` et `NO_PROXY` si l'organisation impose un proxy.

Le demonstrateur Docker expose `http://<hote>:5173`.

## Structure utile

- `apps/` : applications
- `packages/ui` : composants partages
- `packages/tokens` : jetons de conception
- `documentation/` : guides et exigences
- `standards/` : regles transversales
