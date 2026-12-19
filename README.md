# HELM Companion · WEB.06e

Static public tabletop reference. No backend, account system, subscription, or Google Drive storage required.

## GitHub Pages
Extract the ZIP and place **all** files at the repository root (including the new stylesheet, catalog JSON and hidden `.nojekyll`). Replace existing matching paths and add the new bestiary files, commit, and allow the existing Pages deployment to rebuild. Do not upload the ZIP itself, the private Codex archive, personal drafts, or campaign files.

## Catalog access
- `helm-catalog.json` — static, public-only catalog, with exact ID, edition, version, route preview and the existing hashed JSON resource-package envelope per record.
- `helm-bestiary.json` — 53 edition-specific optional creature reference profiles, keyed by exact resource ID. Includes ability scores, HP dice, movement, senses, AC, CR, XP, traits, attack metadata, damage, conditional actions and source provenance.
- `helm-bestiary.schema.json` — JSON Schema for validation of the optional registry (reference-only, not a native contract).
- Catalog entries of type creature include profile URL, key, version and SHA-256 checksum. Verify checksum using UTF-8 compact JSON with recursively sorted object keys, preserving array order. Existing resource package envelope and resource contract remain unchanged.
- `?resource=dnd.2024.creature.wolf` — direct creature reference link.
- `?resource=dnd.2024.condition.grappled` — direct reference link.
- `?context=display.setup` — context-specific Field Manual guide.

Native HELM admission and gameplay integration still require implementation and validation. All web routing is a simulation; it does not invoke HELM.

## Source scope
116 resources: 2 draft HELM documentation, 53 creature references (24 entries for 2014 and 29 entries for 2024), 28 conditions, 17 rules, 3 spells, 13 items. Existing 65 resource contracts and hashes are preserved exactly. The enriched creature sheets are curated and abbreviated, not an exhaustive SRD bestiary. 2014 creature statistics were checked against the SRD 5.1 transcription at https://5thsrd.org/; 2024 entries reference the SRD 5.2.1 PDF with page links. Some conditional mechanics are summarized as GM-review notes; do not treat the profiles as an automatic combat engine.

This work includes material taken from the System Reference Document 5.1 (“SRD 5.1”) by Wizards of the Coast LLC and available at https://dnd.wizards.com/resources/systems-reference-document. The SRD 5.1 is licensed under the Creative Commons Attribution 4.0 International License available at https://creativecommons.org/licenses/by/4.0/legalcode.

This work includes material from the System Reference Document 5.2.1 (“SRD 5.2.1”) by Wizards of the Coast LLC, available at https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under the Creative Commons Attribution 4.0 International License, available at https://creativecommons.org/licenses/by/4.0/legalcode.

The rule entries are adapted and summarized. The HELM documentation is project-authored draft guidance, not official Wizards content.

## Qualification
WEB.05 was visually accepted on desktop. WEB.06a passed offline JavaScript schema/logic tests and legacy resource integrity checks; desktop and mobile visual checks and native HELM connectivity remain pending.

## Local data
Favorites, training progress and Workspace drafts use browser-local storage. Export drafts before clearing browser data or switching computers. Local authoring is a view, not authentication. Nothing created in the Workshop is automatically published.

## WEB.06e
18 abbreviated spell profiles, level/school filters and separate reference JSON. Class lists, detailed material requirements, complete edition-specific rules and native automation deferred. New summaries manually prepared from general SRD knowledge; source-by-source verification pending. Existing creature data unchanged.

## Equipment expansion
58 equipment profiles; abbreviated draft references, not fully source audited. Prices and weights are omitted where unspecified. No native execution. Versioned script URLs reduce stale cache issues.

## Character references
57 abbreviated class, ancestry/species, background, feat and feature profiles. Source audit pending. No native execution or complete character creation.

## WEB.06e
78 editorial reference links and 14 abbreviated rules. Links are non-executable and not independently source audited.

## WEB.06f — preparation tools
Treasure and Encounters navigation adds local builders using existing edition-tagged equipment and creature IDs. Encounter thresholds are manually transcribed reference estimates; source audit pending. 2014 adjusted XP and party-size multipliers are separate from 2024 raw XP budgets. Custom random coin/valuable rewards are not official treasure tables. Candidate exports are not native HELM contracts; no live connection. Edition changes clear pack rows. No persistent pack storage yet. Existing catalog and resource data are unchanged.
