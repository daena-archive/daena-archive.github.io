# Daena Archive website

Static public website and documentation for Daena Archive, built with Astro and Starlight.

## Local development

```sh
npm install
npm run dev
```

Validation:

```sh
npm run check
npm run test:release
npm run build
npm run verify:static
npm run format:check
npm run verify:registry -- ../daena
npm run gen:tokens -- ../daena
npm run verify:tokens -- ../daena
```

The six bundled plugin entries describe the reviewed tag in `src/config/registry.json`. The verifier reads that tag directly from the Daena checkout, leaving its working tree untouched. Fetch the tag if needed. A source archive for that tag also works. To review a newer catalogue, change the tag, update the relevant entries and run `npm run verify:registry -- ../daena`.

## Desktop downloads

Pages checks GitHub Releases on each deployment and hourly. Scheduled runs skip publication when the asset list is unchanged. Alpha and beta builds are selected by numbered version tags independently of GitHub’s pre-release flag. A final version supersedes its own beta. Each download requires a matching uploaded, nonempty asset for that exact tag.

Local builds use `src/config/release.json` offline. To refresh this snapshot, run `npm run sync:release` with an authenticated GitHub CLI. Deployments refresh it in the runner without committing changes. Run the Pages workflow manually to publish immediately. The reviewed plugin version is independent of this refresh.

Each download lists its archive size and installation steps. When GitHub supplies a SHA-256 digest, the page includes it and a command for that specific archive. Platform matching runs in the browser without sending device details to a service. Only a matching current build is recommended. Alpha builds always require an explicit choice. Manual selection and instructions work with JavaScript disabled.

`npm run gen:tokens` writes `src/styles/tokens.css` from the Daena theme catalog. Pass the checkout path as the first argument, or set `DAENA_SOURCE_DIR`.

`npm run verify:tokens` fails when `src/styles/tokens.css` differs from that generated file. Pass the checkout path as the first argument, or set `DAENA_SOURCE_DIR`.

## GitHub Pages

In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**. Publishing from a branch invokes Jekyll, which cannot parse Astro component fences.

The default Actions build publishes organization/user Pages repositories such as `daena-archive.github.io` at `/` and derives a project-site base path for other repository names. The generated artifact includes `.nojekyll` as an additional safeguard. For a custom domain or another path, set these repository variables:

- `PUBLIC_SITE_URL`, for example `https://daena.example`
- `PUBLIC_BASE_PATH`, for example `/` or `/website-daena`

See `docs/WEBSITE_DESIGN_IMPLEMENTATION_DECISIONS.md` for content, design, deployment, and product-honesty decisions.
