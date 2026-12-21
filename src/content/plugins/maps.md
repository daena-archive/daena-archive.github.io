---
name: Maps
package: daena.maps
author: daena-archive
title: Maps for fictional worlds
summary: Import a map or generate terrain. Mark a town on the coast and open its history from the map.
module: maps
version: 0.1.0
hostApi: '>=1.0.0 <2.0.0'
runtimeKind: sandboxed
categories: [terrain, locations, editing]
status: beta
official: true
bundled: true
featured: true
capabilities:
  [
    entity.read,
    entity.write,
    entity.delete,
    'field.read:self',
    'field.write:self',
    relationship.read,
    relationship.write,
    'asset.read:self',
    'asset.write:self',
    search.query,
    'host.surface:daena.maps/editor@1',
    'service.provide:daena.maps/navigation@1',
    'event.subscribe:daena.core/entity-changed@1',
    'event.publish:daena.maps/state@1',
    'event.publish:daena.maps/selection@1',
  ]
license: Apache-2.0
updated: 2026-09-04
---

[Put a place on a map](../../docs/maps/linking-lore/) using your own image or the sample coastline. You can also [generate a physical world](../../docs/maps/overview/) with landforms, climate and biomes.

## Installation

Maps is bundled with Daena. Turn it on or off in Extensions. Some map providers require additional files.

## How it connects

Places and events that appear on a map are the same records used elsewhere. Other parts of the archive can open a location on its map without carrying provider-specific map data with them.

## Maturity

Maps is in beta. Keep a backup of your project before trying a new version.
