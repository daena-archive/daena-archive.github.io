---
name: Writing Studio
package: daena.writing
author: daena-archive
title: Writing Studio for novels and short stories
summary: Write a manuscript and link names in the text to character profiles, places and events.
module: writing
version: 0.1.0
hostApi: '>=1.0.0 <2.0.0'
runtimeKind: declarative
categories: [manuscripts, references]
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
    asset.register,
    search.query,
    schema.overlay,
    'service.call:daena.maps/navigation',
  ]
license: Apache-2.0
updated: 2026-11-07
---

In a [Writing Studio manuscript](../../docs/writing/documents/), type `@` and a name to link a character to the scene. Rename the character in Lore and the link still works. [Try it in the opening scene](../../docs/getting-started/your-first-world/#write-the-scene) of _The Sounding Bell_.

## Installation

Writing Studio is bundled with Daena. You can turn it on or off in Extensions.

## How it connects

Documents can reference any shared record, so a scene can point to a character or place it mentions. When Maps is available, writing can open those places on their maps without taking on provider-specific map data.
