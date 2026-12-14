# Ore Y-Level & Nether Coordinate Helper

Minecraft helper for the editor you already have open: convert coordinates between the Nether and the Overworld, look up the best Y level for each ore, find the chunk and region file for a position, and keep a list of saved spots. Works fully offline for Minecraft Java and Bedrock.

![Ore Y-Level & Nether Coordinate Helper](https://raw.githubusercontent.com/nbkdevs/minecraft-ore-y-level-helper/main/vscode/images/screenshot-1.png)

## Features

- **Nether / Overworld converter:** divide or multiply X and Z by 8 (Y is left alone), with portal-linking notes and a copy button. The editor command **Ore Helper: Convert Selected Coordinates** converts "1200 64 -800" straight from your selection.
- **Best Y level for every ore:** diamond, iron, gold, copper, coal, lapis, redstone, emerald, ancient debris, nether gold, quartz and blackstone, for 1.18+ worlds and older ones (0-256 height).
- **Chunk and region lookup:** block X/Z to chunk coordinates, position inside the chunk and the `r.x.z.mca` region file.
- **Saved spots:** name an Overworld/Nether pair, keep the list between sessions and copy it all.

## Use

Click the **Ore Y-Level Helper** icon in the Activity Bar, or run **Ore Helper: Open Helper in Editor** from the Command Palette. To convert coordinates in a file, select them (for example `1200 64 -800`), run **Ore Helper: Convert Selected Coordinates**, pick the dimension, and the result is copied to your clipboard.

## Privacy

No network requests, no telemetry, no account. Everything runs inside the extension and your saved spots stay in VS Code's local webview storage.

## Links

Need seed-exact ore, stronghold and structure coordinates? Try a [Minecraft ore finder](https://orefinder.io/) that reads your seed. Source and issues: [github.com/nbkdevs/minecraft-ore-y-level-helper](https://github.com/nbkdevs/minecraft-ore-y-level-helper).

Y ranges are the published generation ranges; this extension does not read your world seed. Not affiliated with Mojang or Microsoft.
