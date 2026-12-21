---
title: Creating a project
description: Create a local Daena project and understand the folder you choose.
sidebar:
  order: 2
---

## Start a new project

1. Choose **New project** on the welcome screen.
2. In the folder picker, create an empty folder called **Eldermere** in Documents. Select that folder and confirm.
3. Look for **Eldermere** above **Home** in the sidebar. You’re ready to [build your first world](/docs/getting-started/your-first-world/).

<a class="guide-shot" href="../../../images/onboarding/new-project.webp" aria-label="Enlarge screenshot. Daena welcome screen with New project and Open folder in the upper left.">
  <img src="../../../images/onboarding/new-project.webp" alt="Daena welcome screen with New project and Open folder in the upper left." width="1800" height="1086" loading="lazy" />
</a>

## Reopen a project

Choose **Open folder** and select the folder that contains `project.json`. If a project is already open, use **Open another folder** in the project switcher. You can also choose a recent project by name.

To move a project later, close Daena and move or copy the whole folder.

## Choose a useful location

Prefer a normal user document folder with enough space for images, maps, and backups. Pick a path you can find again without searching.

If you plan to use Git, choose a location where Git repositories are supported. Avoid automatically synchronized folders until you understand how that service handles concurrent changes — a sync conflict inside a project folder is harder to reason about than an ordinary file conflict.

## What Daena creates

A new project contains a manifest (`project.json`) at the root, content directories for entities, plugins, and assets, a `.gitignore`, and a machine-local `.daena/` directory.

- `project.json`, `entities/`, `plugins/`, and `assets/` are the portable project: the part you back up, inspect, move, and snapshot with Git.
- `.daena/` holds the live runtime database, authoritative asset bytes, checkpoint staging, locks, indexes, and recovery material. It is machine-local and excluded from built-in Git snapshots.

Do not delete `.daena/` while a checkpoint is pending or failed; it can contain newer committed work than the portable files. If you are unsure about the checkpoint state, back up the entire project folder first.

## Good habits while Daena is beta

- Create one folder per project, and keep unrelated files out of it.
- Keep a separate backup of important projects outside the project folder.
- Read [How projects are stored](/docs/project-storage/how-projects-are-stored/) before editing portable files by hand or deleting anything inside `.daena/`.

Next, build [your first connected world](/docs/getting-started/your-first-world/) from one place, one person, and one event.

<!-- TODO(screenshot): Show the empty folder in the native picker using a generic path. -->
