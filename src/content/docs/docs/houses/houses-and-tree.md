---
title: Houses and family trees
description: Trace a character’s parents, siblings and children in Daena. Switch between house members and their immediate families.
sidebar:
  order: 1
---

Use **Houses** to search by name, see member counts and check who leads each house. Open a house to read its article or choose **Details** for fields, memberships and links. Use **Tree** to explore relatives and edit connections around one house or person.

A person is always a `Person` from Lore. Parentage, partnership, and house membership are normal Daena relationships — Houses stores no person copies, graph caches, or layout coordinates. Disabling the module hides Houses and Tree while shared entities and relationships stay in the project.

In the [Eldermere tree](../../../?demo=houses#workspace), select Elian or Neris. The selection moves while Mira remains the root.

Try [linking two characters](../../core-concepts/relationships/#connect-two-characters) in **Lore library → Details → Relationships**. You can record a parent and child before you create their house.

## Moving between the views

- **Open tree** is available from each house row and house detail. Opening a house from either view lands on the same Tree session, and Back returns to the prior Houses location when you entered from a house.
- The Tree landing searches the same paged house and person sources. **New person** and **New house** stay visible on the landing even when the collections are not empty.
- The Person dock offers Open in Lore, Edit identity, Make root, adding parents, children, and partners, house memberships with roles, visible connections, and Archive Person in a destructive section.

## Reading the Tree

Two scopes control how much the Tree shows:

- **Members only** (default): house members and kinship edges with both endpoints inside the house.
- **Members + immediate family**: adds one-hop parents, partners, and children outside the house, muted and capped.

Full emphasis marks house members; muted nodes are relatives outside the house; role badges mark head, heir, founder, and similar roles. Disconnected components report as `{N} family groups` rather than rendering as a layout error, and all groups fit by default.

The toolbar groups Navigation (Back, person selector), View (scope, secondary label, Fit), Expansion (Reset branches), and More (generation limits, person cap, minimap, reduced detail, warning details). Relationship docks phrase partnerships as "A and B" and parent links as "A → B", and return focus to the originating edge or node on close.

## Custom types stay collection-only

House authoring fields, templates, and custom types are editable through the Fields & Types workbench, but the Tree only hydrates the contract types — Lore persons and Houses houses. Every other Houses type appears in the Houses collection and generic editor, never as a Tree node.

<!-- TODO(screenshot): Houses collection + one open Tree — member list with role badges and a small bounded tree showing the members-only scope. Use demo names. -->
