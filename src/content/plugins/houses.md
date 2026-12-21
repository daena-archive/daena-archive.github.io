---
name: Houses
package: daena.houses
author: daena-archive
title: Houses and family trees for fictional characters
summary: Build a family tree, trace a line of succession and see which houses a character belongs to.
module: houses
version: 0.1.0
hostApi: '>=1.0.0 <2.0.0'
runtimeKind: declarative
categories: [lineage, kinship, trees]
official: true
bundled: true
featured: true
capabilities:
  [
    entity.read,
    entity.write,
    entity.delete,
    'field.read:shared',
    relationship.read,
    relationship.write,
    schema.overlay,
  ]
license: Apache-2.0
updated: 2026-09-04
---

Start with two people in Lore. [Add a parent or child](../../docs/core-concepts/relationships/#connect-two-characters), then [open the family tree](../../docs/houses/houses-and-tree/) to see both generations. You can give each person a role in a house later.

## Installation

Houses is bundled with Daena. Turn it on in Extensions with Lore enabled.

## Kinship without copies

A person stays as one shared record. Houses records how people are related — who raised whom, who partnered with whom, and who belongs to which house — and what role they hold there, such as head, heir, consort, or founder. Each link can carry a clear kind, dates, and a short note when you need it, and a person may belong to more than one house.

## The Tree

Tree shows a focused neighborhood around a chosen person or house — close ancestors and descendants, siblings, co-parents, and partners — rather than the whole archive at once. Expand one branch at a time and keep the current view readable, then open any person back in Lore for the full article, dates, and portrait.

## Data ownership

Houses keeps house records and the links between them. Turning the module off hides Houses and Tree without deleting people or relationships, and your archive stays portable alongside the rest of the project. Custom types added to the project remain collection-only and do not appear as family-tree nodes.
