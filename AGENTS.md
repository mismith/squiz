# Maintaining Squiz

- Preserve the existing public game UI and anonymous player access.
- Firebase project: `firebase-mismith`; Realtime Database namespace: `/squiz` in `mismith`.
- Keep all game references inside this namespace. Never deploy the original root-wide rules to the shared project.
- Use Node from `.nvmrc`. Install with `npm ci --ignore-scripts --legacy-peer-deps`; build with `NODE_OPTIONS=--openssl-legacy-provider npm run build`.
- The old node-sass package is aliased to Dart Sass to preserve the old build API on supported Node.
- Deploy this preview only: `npx -y firebase-tools@latest deploy --project firebase-mismith --config firebase.consolidated.json --only hosting`.
- Spotify provider changes need separate validation: the preserved client uses the retired implicit grant flow, and new preview origins need registered callbacks. Do not silently replace the game or its music source.
- Keep the original project and domain until hosting, joining, Spotify authorization, and a complete game round pass live checks.
- Keep data exports, provider secrets, and backups out of Git.
