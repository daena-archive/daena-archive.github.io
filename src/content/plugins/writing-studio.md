---
name: Writing Studio
package: daena.writing
author: daena-archive
summary: Draft a scene and link a name in the text to the character’s story.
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

Writing Studio is a quiet space for long-form work. It holds manuscripts and reference pages that can point directly to the people, places, events, and language in your archive, without pretending Daena is only a word processor.

## Installation

Writing Studio is bundled with Daena. You can turn it on or off in Extensions.

## How it connects

Documents can reference any shared record, so a scene can point to a character or place it mentions. When Maps is available, writing can open those places on their maps without taking on provider-specific map data.
