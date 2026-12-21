---
name: Timeline
package: daena.timeline
author: daena-archive
title: Timelines and calendars for fictional worlds
summary: Plot events on a story timeline, track encounters and create a calendar for your world.
module: timeline
version: 0.1.0
hostApi: '>=1.0.0 <2.0.0'
runtimeKind: sandboxed
categories: [events, eras, calendars]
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
    'field.read:shared',
    'field.write:self',
    'record.read:self',
    'record.write:self',
    relationship.read,
    relationship.write,
    'asset.read:self',
    asset.register,
    search.query,
    schema.overlay,
    'service.provide:daena.timeline.resolve-date@1',
    'service.call:daena.maps/navigation',
  ]
license: Apache-2.0
updated: 2026-09-04
---

[Add an encounter](../../docs/timeline/events/) to record who met, where and when. Use familiar dates or [design a fictional calendar](../../docs/timeline/calendars/) with its own months and years.

## Installation

Timeline is bundled with Daena. You can turn it on or off in Extensions.

## How it connects

History is written against the same shared people and places found elsewhere in the archive, with dates that can be familiar or follow a calendar you define. Other parts of the archive can read those dates without taking on extra time-keeping on their own. Turning Timeline off hides its views without deleting events or the archive they describe.
