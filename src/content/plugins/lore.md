---
name: Lore
package: daena.lore
author: daena-archive
title: Lore library for characters, places and factions
summary: Organize character profiles, places and factions, then explore their connections in the world graph.
module: lore
version: 0.1.0
hostApi: '>=1.0.0 <2.0.0'
runtimeKind: sandboxed
categories: [people, places, relationships]
official: true
bundled: true
featured: true
capabilities:
  [
    entity.read,
    entity.write,
    entity.delete,
    document.read,
    document.write,
    'field.read:self',
    'field.write:self',
    relationship.read,
    relationship.write,
    'asset.read:self',
    'asset.write:self',
    asset.register,
    search.query,
    schema.overlay,
    'record.read:self',
    'record.write:self',
    ai.text.generate-structured,
    'service.call:daena.maps/navigation',
  ]
license: Apache-2.0
updated: 2026-11-07
---

[Create a Lore entry](../../docs/lore/creating-entries/) for a character and link it to their hometown. Open the [world graph](../../docs/lore/world-graph/) to follow that connection or filter the view to show relatives.

## Installation

Lore is bundled with Daena. You can turn it on or off in Extensions.

## How it connects

People and places created here are the shared records the rest of the archive builds around. Houses draws the same Lore people into parents, partners, and house membership; Timeline brings them into events and calendars; Maps places them; Writing references them. No copy is made — there is still only one Captain Elian Rook.

## Working with the archive

Lore keeps articles, fields, images, and files close to the records they describe, while the host remains the authority for storage, revisions, and access.
