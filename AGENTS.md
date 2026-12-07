# Maintaining Squiz

- Preserve the existing public game UI and anonymous player access.
- Firebase project: `firebase-mismith`; Realtime Database namespace: `/squiz` in `mismith`.
- Keep all game references inside this namespace. Never deploy the original root-wide rules to the shared project.
- Use Node from `.nvmrc`. Install with `npm ci --ignore-scripts --legacy-peer-deps`; build with `NODE_OPTIONS=--openssl-legacy-provider npm run build`.
- The old node-sass package is aliased to Dart Sass to preserve the old build API on supported Node.
- Deploy the consolidated site: `npx -y firebase-tools@latest deploy --project firebase-mismith --config firebase.consolidated.json --only hosting`.
- Pushes to `main` deploy only `mismith-squiz` through `.github/workflows/firebase-hosting-merge.yml`, using the same Node/install/build commands above. GitHub OIDC authenticates as `github-action-182810859@firebase-mismith.iam.gserviceaccount.com`; the `github-archive/providers/squiz` provider accepts only this repository's `main` push/manual runs. No Firebase user token or service-account-key secret is used by this workflow.
- Spotify provider changes need separate validation: the preserved client uses the retired implicit grant flow, and new preview origins need registered callbacks. Do not silently replace the game or its music source.
- The owner approved preserving existing Spotify/gameplay limitations and repairing gameplay separately. The consolidated Hosting site serves the migrated build; the original source project and friendly hostname have been retired.
- `firebase.cutover.json` is historical. Deploy only the consolidated Hosting site; do not restore the retired project or deploy legacy backend rules.
- Keep data exports, provider secrets, and backups out of Git.

## Security maintenance (December 2026)

- Canonical shared rules and tests: [mismith/archive](https://github.com/mismith/archive/blob/main/DATABASE_SECURITY.md). Public previews remain available; account secrets and emails are private.
- Owner Google sign-in (`murray@mismith.info`) permits editing preserved data. Visitors can create records owned by their anonymous Firebase identity; retain ownership metadata when saving.
- Keep the repository archived after authorized maintenance.
