---
title: Linking lore to maps
description: Import a map image, mark a town on the coast and open it from the Lore library. Includes a sample map.
sidebar:
  order: 2
---

Give a place in Lore a location on a map. You can use **Eldermere** from [your first world](../../getting-started/your-first-world/#create-eldermere) or any existing place. Maps is in beta.

## Start with a coastline

If you already have a vector map, skip to [Link a place](#link-a-place).

1. Save the [example coastline image](../../../images/hero-map.png) to your computer as `The Western Coast.png`, or use your own map image.
2. Open **Maps → Create map → New canvas**. Choose **Import file** and select the image.
3. Choose **Create frame**, then **Save canvas and new maps**. Review the map name and confirm with **Save**.

## Link a place

1. Open the map in **Maps** and choose **Open map editor** if you’re looking at its article.
2. Select **Link location** (the chain icon in the top toolbar). When prompted, click the spot on the coast where the town belongs.

<a class="guide-shot" href="../../../images/onboarding/link-location.webp" aria-label="Enlarge screenshot. The chain icon is active and the map asks you to click a location on the coast.">
  <img src="../../../images/onboarding/link-location.webp" alt="The chain icon is active and the map asks you to click a location on the coast." width="1400" height="955" loading="lazy" />
</a>

3. Choose **Existing**, search for **Eldermere** and select the place. Choose **Link entity** and save the map.

## Return from Lore

Open **Lore library → Eldermere** and select **Maps** in the inspector. Look for **The Western Coast** and choose **Show on map** to return to the map.

<a class="guide-shot" href="../../../images/onboarding/show-on-map.webp" aria-label="Enlarge screenshot. Eldermere’s Maps tab lists The Western Coast with a Show on map button.">
  <img src="../../../images/onboarding/show-on-map.webp" alt="Eldermere’s Maps tab lists The Western Coast with a Show on map button." width="1170" height="617" loading="lazy" />
</a>

The pin points to the record’s stable identity, so renaming the place preserves the connection. Map-to-map fields describe relationships between maps and are separate from pins.

## Module boundaries

Enabled modules can consume Maps' versioned navigation service. If Maps is disabled, its navigation contributions disappear while portable map interpretation data remains available for recovery and export.

Practical notes:

- Link the shared record where possible instead of typing a name onto the map. Typed names do not navigate, filter, or survive renames.
- If a pin is missing, check that Maps is enabled and that the map finished saving — archiving and identity edits are blocked while the editor holds unsaved or conflicting state.

<!-- TODO(screenshot): linking flow — capture the Existing picker with entity search results. -->
