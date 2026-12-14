# Ore Y-Level & Nether Coordinate Helper

Offline Minecraft helper for Java and Bedrock players: convert Nether and Overworld coordinates, look up the best Y level for each ore, and keep saved spots. Ships as a single HTML file and as a VS Code extension.

## What is in this repo

| Path | What it is |
|---|---|
| `html/ore-y-level-nether-helper.html` | **Single-file offline tool.** Open it in any browser: Nether/Overworld converter, best Y level for every ore, chunk and region lookup, saved spots. No install, no network. Also attached to the [latest release](https://github.com/nbkdevs/minecraft-ore-y-level-helper/releases/latest). |
| `vscode/` | **VS Code extension** (publisher nbkdevs) with the same tool in the sidebar plus a "Convert Selected Coordinates" command. Also on Open VSX. |

## Features

- **Nether / Overworld converter:** divide or multiply X and Z by 8 (Y is left alone), with portal-linking notes and a copy button. The editor command **Ore Helper: Convert Selected Coordinates** converts "1200 64 -800" straight from your selection.
- **Best Y level for every ore:** diamond, iron, gold, copper, coal, lapis, redstone, emerald, ancient debris, nether gold, quartz and blackstone, for 1.18+ worlds and older ones (0-256 height).
- **Chunk and region lookup:** block X/Z to chunk coordinates, position inside the chunk and the `r.x.z.mca` region file.
- **Saved spots:** name an Overworld/Nether pair, keep the list between sessions and copy it all.

## Quick checks

- Overworld `1200 64 -800` is Nether `150 64 -100` (X and Z divided by 8, rounded down).
- Diamond: best Y -59 (1.18+), safer practical tunnel level Y -53; before 1.18 use Y 11.
- Ancient debris: best Y 15 (Y 14 for tunnels).

## Privacy

No network requests, no telemetry, no account. Everything runs inside the extension and your saved spots stay in VS Code's local webview storage.

## Links

Seed-exact ore, stronghold and structure coordinates: [https://orefinder.io](https://orefinder.io)

MIT licensed. Y ranges are the published generation ranges; the tool does not read your seed. Not affiliated with Mojang or Microsoft.
