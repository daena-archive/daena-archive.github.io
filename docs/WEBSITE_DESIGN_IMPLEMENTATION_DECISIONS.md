# Daena Archive website design and implementation decisions

## Purpose

This document records the implementation decisions made for the first complete Daena Archive website. The product/content specification in `DAENA_WEBSITE_REFERENCE_SPEC.md` remains the authority; this file explains how that direction was translated into a maintainable static site.

## Source precedence and product honesty

The implementation used this order of authority:

1. the website reference specification for routes, copy, behavior, and acceptance criteria;
2. Daena’s `docs/ui/DESIGN_LANGUAGE.md` and `docs/ui/UI_UX.md` for the visual system, workspace names and actions, plus `static/hero.png` and `static/hero-dark.png` for the map pair.
3. the supplied light and dark mockup boards for visual ambition and composition;
4. the current Daena repository README, architecture, storage, module manifests, and release metadata for public product claims.

The site describes Daena as beta software. Maps carries its own Beta label. The plugin platform and optional AI remain experimental. Import and export plans and community listings on the website are distinct from features already available in the app. Publishers can submit extensions through the separate [extension registry](https://github.com/daena-archive/plugin-registry).

The website lists the six bundled workspaces. Each detail page identifies the reviewed tag and links to that version’s source. Package identity, publisher, version, host API range, runtime kind, declared stability and ordered permissions must match the tagged manifests. Review these entries together when changing the catalogue version. See the [validation instructions](../README.md#local-development).

Downloads use the published assets for each channel. The [release refresh](../README.md#desktop-downloads) runs independently of catalogue updates. No fictional packages, ratings, download counts, testimonials or community metrics are shown. Showcase examples are labeled “Daena demonstration archive.”

## Architecture

The website uses Astro 7 with Starlight and emits static HTML. There is no backend, runtime API route, client framework island, or hosted search dependency.

Routine content lives in validated collections:

- `src/content/features/`
- `src/content/plugins/`
- `src/content/showcase/`
- `src/content/faq/`
- `src/content/roadmap/`
- `src/content/docs/docs/`

The nested `docs/docs` path is intentional. The outer directory is the Starlight content collection; the inner `docs` segment makes Starlight generate the required `/docs/` route while the marketing site retains `/`.

Shared URLs, release links and license details live in `src/config/site.ts`. The download page lists the supported platforms. Layout components use a single `withBase()` helper for internal links and public assets.

## GitHub Pages and base paths

`astro.config.mjs` distinguishes GitHub Pages repository types during Actions builds. An organization or user site whose repository is named `<owner>.github.io` is emitted at `/`; other repositories receive a project-site base path derived from `GITHUB_REPOSITORY`. A custom deployment can override both `PUBLIC_SITE_URL` and `PUBLIC_BASE_PATH` through repository variables.

The generated site was also built with `/daena-site/` as a synthetic project base. The generated HTML, stylesheet, script, image, sitemap, favicon, documentation, and internal navigation paths were checked for unprefixed root-relative URLs.

The repository's Pages source must be **GitHub Actions**, because publishing the source branch directly invokes Jekyll against Astro files. The deployment workflow configures Pages, installs from `package-lock.json`, builds and verifies the site, uploads the static `dist/` artifact, and deploys through GitHub Pages' official actions. `public/.nojekyll` is copied into the artifact as defense in depth; placing it at the repository root would only publish the unbuilt Astro source when branch publishing is selected.

## Visual system

The site shares Daena’s warm paper, forest night and navigation colors. The generated palette stays in `tokens.css`. Shared roles for links, actions, selection and control boundaries live in `foundation.css`. Primary buttons use forest with light text on paper and pale green with dark text at night. Brass marks the header download and selected navigation. Status messages keep their semantic colors.

Newsreader is served locally for page headings. The workspace preview uses Georgia for entry titles and article text. Its prose starts at 19 px with a 1.64 line height and a 63ch measure. System sans carries labels and controls. Use the four-pixel spacing scale, compact corners and separators for related rows. Reserve panels for distinct content surfaces such as the document and Details.

## Hero artwork

Copy Daena’s `static/hero.png` to `public/images/hero-map.png` and `static/hero-dark.png` to `public/images/hero-dark.png`. Keep the original 1536 × 1024 files as PNG fallbacks and as example coastlines for the Maps guide. For each theme export a full-width WebP and a 960 px wide WebP with the `-960` suffix. Use Sharp with quality 85 and effort 5 for new exports. The social preview stays a separate 1200 × 630 JPEG.

`MapArtwork.astro` follows the resolved site theme for the homepage and Maps preview. It uses base-aware URLs and CSS image selection. Check the first request, a live theme change, a saved override opposite the OS setting and the phone crop. Keep the map clear of floating controls and quotes.

## Product visuals

The homepage preview is a read-only illustration of a customized Home and six workspaces. Mira’s scene, _The Sounding Bell_, belongs to the website tutorial. The desktop launcher’s **Explore Eldermere** action creates an independent project with its own entries, including **Opening of the Sunken Archive**. Send readers to that action for an editable example and to the tutorial to write the scene.

The demo, graph guide and showcase use the same relationship diagram. Keep the subject and direction of each verb consistent with the sentence below it. The guide initially hides the Parent link for its exercise. Toggling it must leave Rowan’s position unchanged. Timeline uses one year scale for ticks, event positions and lifelines. Use points for individual events and bars for spans. Keep the years from the sample when placing the marks. The family tree distinguishes its fixed root from the selected person.

The project creation guide shows the app’s welcome screen in each theme. Refresh both captures from the same build at the same window size. Other guides can link to the preview for interactive examples. Retire screenshots that teach obsolete controls when the product changes.

## Themes

Public pages implement Light, Dark, and System preferences. The selected preference is stored locally under `daena-theme`; no account or request is required. A small inline head script resolves the preference before first paint, reducing wrong-theme flashes. Explicit System remains distinct from Light and Dark, and changes with `prefers-color-scheme`.

Starlight retains its accessible Light/Dark/Auto control and is themed with the same Daena palette. Its provider synchronizes Auto with the shared System preference and mirrors Starlight's compatibility key, so moving between the website and documentation preserves the user's explicit choice without a wrong-theme handoff.

## Responsive behavior

The map sits beside the introduction on desktop and below the actions on phones. The workspace rail becomes a horizontally scrollable row on narrow screens. The preview keeps entry titles and mode controls in view. Details replaces the list on tablets and the article on phones. At phone widths the graph keeps four labelled connections around Mira with full sentences below. The timeline stacks captions in date order. **Show outline** and **Show chart** keep the same selection. Registry and community rows stack their text and actions.

## Accessibility

The implementation provides semantic landmarks, one page-level heading, a skip link, visible focus treatment, keyboard-operable native menus/details controls, accessible theme labels, live filter result counts, text labels alongside status colors, and reduced-motion behavior.

The preview rail uses native radios and arrow keys. The tab strip labels the same radios so section navigation works without JavaScript. With JavaScript, the story tour, workspace views, Home shortcuts, mode and Details switches, linked names, graph filters and map visibility controls support keyboard operation. Editing and creation are illustrative. The preview does not write project data.

FAQ accordions use native `details`/`summary`, so their content remains in generated HTML and usable without JavaScript. Plugin and roadmap filtering is progressive enhancement: every item is visible and indexable before the small filter script runs. Filtered roadmap lanes use the native `hidden` attribute with a scoped CSS rule that cannot be overridden by the lane grid layout.

The hero map has descriptive alternative text. Repeated decorative map treatments and illustrative catalogue art are hidden from assistive technology.

## Performance

The public site ships static HTML and shared CSS. JavaScript is limited to theme persistence, the mobile/native disclosure controls, plugin filtering, roadmap filtering, the home-page app-window demo interactions, and Starlight's documentation search/navigation behavior.

The hero reserves its space in CSS. Browsers supporting typed image sets request a single WebP for the active theme and viewport. The preview reuses the same map URLs. No external image service, animation library, WebGL or hosted font is required.

## Search and metadata

Starlight builds a local Pagefind index for documentation. Plugin search and filters run entirely in the browser against static metadata. Global marketing-site search is intentionally deferred because the initial public dataset does not justify another index or navigation surface.

The homepage identifies Daena Archive as a website and a free desktop application. Its structured data follows the current release. The download page labels platforms that have only an alpha build. Both use the [release data](../README.md#desktop-downloads) from GitHub.

Public pages share the same preview image. Plugin titles and summaries come from their Markdown entries. The sitemap excludes the 404 page, roadmap and showcase. These pages request `noindex` while the latter two sections remain outside navigation. Direct links still work.

After a build, `npm run verify:static` checks that each indexable page has a unique title and description, a matching canonical URL and sitemap entry, and a path from the homepage. Use the same site and base settings for both commands.

## Content maintenance

Adding a routine item does not require changing a page component:

- a feature is a validated MD/MDX entry;
- a plugin is a validated registry entry with body documentation;
- a showcase item is a validated exhibition entry;
- a roadmap direction is a validated status item;
- an FAQ answer is its own Markdown document;
- a guide is a Starlight Markdown/MDX page.

Presentation components read these collections at build time. Status values are constrained to Stable, Beta, Experimental, Planned, and Exploring.

## Known first-release boundaries

- Community showcase submission is described but not automated; moderation remains a repository workflow.
- The plugin registry is static and begins with bundled official modules.
- Download artifacts and OS support remain delegated to GitHub Releases.
- Global site search is not included; documentation search is included.
- The preview shows selected actions and sample data. The desktop app is required to create and edit a project.
- No Discord URL is exposed because none was verified in current project metadata.

These boundaries preserve the requested first complete website without inventing external services, release facts, or community activity.
