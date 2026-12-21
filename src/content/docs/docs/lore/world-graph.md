---
title: World graph
description: Explore Mira Vale’s Lore connections and try the Parent filter to reveal a hidden family link.
sidebar:
  order: 3
---

Open **Lore library → Graph** to explore the connections between your Lore entries. Each node represents an existing record. **Library**, **Wiki** and **Graph** share those records.

## Follow Mira’s connections

After [Your first world](../../getting-started/your-first-world/), find **Mira Vale** and **Eldermere**. Hover over Mira to see labels on her links. Select her to read the list of connections below the graph.

In this example, Mira was born in Eldermere, drew the Tide Charts and works with the Harbour Watch. Try **Show parent link** below, then select the illustration to enlarge it.

<figure class="graph-example not-content">
  <input type="checkbox" id="show-parent" />
  <label for="show-parent">Show parent link</label>
  <span role="status">
    <span class="without-parent">3 of 4 links visible</span>
    <span class="with-parent">4 of 4 links visible</span>
  </span>
  <a class="guide-shot without-parent" href="../../../images/onboarding/world-graph.webp" aria-label="Enlarge graph with the parent link hidden">
    <img src="../../../images/onboarding/world-graph.webp" alt="Mira Vale connects to Eldermere, the Tide Charts and the Harbour Watch. Rowan Vale stands alone." width="1540" height="1208" />
  </a>
  <a class="guide-shot with-parent" href="../../../images/onboarding/world-graph-parent.webp" aria-label="Enlarge graph with the parent link visible">
    <img src="../../../images/onboarding/world-graph-parent.webp" alt="A fourth arrow from Rowan Vale to Mira Vale identifies him as her parent. Mira’s other three links stay visible." width="1540" height="1208" />
  </a>
  <figcaption>
    <span class="without-parent">Rowan stays visible even when his link to Mira is hidden.</span>
    <span class="with-parent">The arrow from Rowan to Mira shows that he is her parent.</span>
    Your graph may arrange these five entries differently.
  </figcaption>
</figure>

In Daena, hold `⌘` on macOS or `Ctrl` on Windows and Linux while clicking a node to open its record in a new tab. You can also middle-click. Edit the record in its inspector.

## Show family links

If you [added Rowan as Mira’s parent](../../core-concepts/relationships/#connect-two-characters), you may see both names without a line between them. The graph hides family links by default.

1. Open **Relations** above the graph. The number beside it counts hidden relationship types.
2. Check **Parent** to show the link between Rowan and Mira.
3. Select **Mira Vale** and look for Rowan in the details below the graph.

<a class="guide-shot" href="../../../images/onboarding/graph-filters.webp" aria-label="Enlarge screenshot. Graph toolbar with Relations showing one hidden type, zoom controls, Fit graph and Rearrange.">
  <img src="../../../images/onboarding/graph-filters.webp" alt="Graph toolbar with Relations showing one hidden type, zoom controls, Fit graph and Rearrange." width="760" height="126" loading="lazy" />
</a>

Changing filters leaves the saved relationships intact. For a family tree centred on a person or house, see [Houses and Tree](../../houses/houses-and-tree/).

## Recreate the example

Start with [Mira and Eldermere](../../getting-started/your-first-world/#connect-mira-to-eldermere) and [link Rowan as her parent](../../core-concepts/relationships/#connect-two-characters). Then add two entries from **Lore library → All templates**.

1. Create an **Artifact** named **Tide Charts**. On the artifact, open **Relationships → Lore → Creator** and select **Mira Vale**.
2. Create a **Faction** named **Harbour Watch**. Return to **Mira Vale**, open **Relationships → Lore → Affiliation** and select **Harbour Watch**.
3. Open **Graph**, enable **Relations → Parent** and select Mira. Look for all four connections in her details.

The arrows follow the wording of each link. **Tide Charts → Mira Vale** reads “created by”, while **Mira Vale → Eldermere** reads “born in”.

## Find a missing record

- **An entry is missing.** Check the type buttons above the graph. For example, **Artifact** toggles the Tide Charts. If you hid every type, choose **Show all**. Use the labels to identify types if the colours are hard to distinguish.
- **The graph is crowded.** Hide unrelated types or relationships. Use **Fit graph** to bring visible entries into view and **Rearrange** to change their positions.
- **The encounter or manuscript is missing.** The graph only includes Lore entries. Open Mira’s **Backlinks** to find **The Early Tide** and **The Sounding Bell**, or search for either title with Quick Open (`⌘K` or `Ctrl+K`).
