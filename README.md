# Sanketa and Tantra roadmaps

Website: https://sanketa-development.github.io/_roadmap/

The landing page opens two password-protected pages, `sanketa.html` and
`tantra.html`, with shared styles and roadmap code. Sanketa keeps its existing checklist, catalogs, beta gates, updates,
patch notes and previews. Tantra starts with Overview, Tasks and Updates and
shows additional supported sections as project content is authored.

Tantra uses navy and gold drawn from the Kathana III reference palette and
optimized copies of `bg01.png` and `hero-character.png` from the supplied
`___TANTRA` gallery. Old landing-page section bookmarks open Sanketa. The former
`roadmap.html` page forwards bookmarks to the appropriate project.

Overall and phase percentages show checked top-level tasks divided by total
top-level tasks, rounded to whole percentages. Counts remain visible; acceptance
gates and nested tasks stay separate. This is checklist progress, not a weighted
overall game-completion score.
The 15 November 2026 refresh replaces retired migration/OGRE/repeated-test work
with 50 maintained feature/release tasks. Quest Editor added one task; the
18 November refresh added Map Editor, NPC Editor and the reported warehouse hang
for 46 of 54 checked. The current checklist has 47 of 53 checked after recording
Vedi Kruma's verified OVH startup and moving real-money payments out of scope.
Vedi Kruma's gameplay acceptance remains open.
Its percentage is not comparable with
the historical 183/264 (69%) checklist. Historical source plans stay labeled as
such. Worlds lists registered online/offline profiles, including disabled and
alias records, without treating enabled profiles as fully accepted maps.

The roadmap and its source documents are AES-256-GCM encrypted before publication.
PBKDF2-SHA-256 derives the key from the visitor's password with a random salt and
600000 iterations. The public repository contains no plaintext password or
separate password verifier. Decryption happens in the browser over HTTPS.

**Remember password** is optional and off by default. When enabled, it saves the
successful password in that browser's project-specific local storage and prefills the masked field
on return. It never unlocks automatically. Turning it off removes the saved value.
Use it only on a device you trust.

GitHub Pages is static hosting, so this is encrypted shared-password access rather
than server authentication. Password strength still matters. Older roadmap
snapshots were public and remain in Git history; this change does not revoke them.

## Update and publish

Editable content and source snapshots belong to private `_docs/roadmap` in the
main workspace. Refresh there, then run from this repository:

```powershell
node tools/seal-roadmap.mjs
node tools/seal-roadmap.mjs --project tantra
```

Enter the password for the selected project at the hidden prompt. The default
command seals private `source.json` to `assets/roadmap.enc.json`. The Tantra
command seals private `tantra.json` to `assets/tantra.enc.json`. Both accept an
optional private source path. Keep passwords and plaintext source snapshots
outside this public repository.

Run `node tools/check-roadmap.cjs` and `node tools/check-rendered-content.cjs` with
the password supplied at their hidden prompts. Push `main` to deploy through the
existing GitHub Actions Pages workflow. It deploys the landing page, both
project pages, the bookmark redirect, and `assets/`.
No npm packages, server, external scripts, or Jekyll build are required.

## BETA

BETA lists the public launch gates and follow-up jobs with detailed steps,
acceptance criteria, and evidence references. Its read-only status counts come
from `project.beta` in the private roadmap source. They are separate from
the feature checklist counts. The checklist is available after unlocking.

Check rendering with private authoring data using
`node tools/check-rendered-content.cjs --beta --source ../_docs/roadmap/source.json`.

## Patch Notes

Patch Notes sits directly below Updates. Each note uses a stable `PN00`-style ID,
title and date in the same expandable layout as Tasks. Its change list uses
colour-coded Patch, Implementation, Adjustment, Fix and Note labels. Expand all
and Collapse all affect only this page. Locking clears the decrypted notes.

Author `project.patchNotes` in private `source.json` separately from the
`project.changes` development journal. Include only implemented game changes
already delivered in the encrypted `_update` feed. Each note requires its stable
`id`, `date`, player-facing `title`, numeric `release`, full `updateCommit`, and
`entries` of `{ "type": "Fix", "description": "..." }`. Retain historical IDs.
Describe what players experience; exclude source paths, internal formats,
backend/build/test details, developer tools, plans and unresolved reports.
Do not claim optimisation without evidence. No journal fallback is displayed.
Seal the private source normally; do not put its text in this public repository.

The focused renderer check can use private authoring data without a password:
`node tools/check-rendered-content.cjs --patch-notes --source ../_docs/roadmap/source.json`.
This checks UI behaviour; it does not seal or publish the data.

## Preview

Preview sits below Patch Notes. Active skill recordings are grouped by tribe
pair with the second-job classes and equipment shown on each card. Reviewers can
flag animation, direction, height, audio, or other issues and add per-skill
notes. Download report includes notes and flags across all tabs in Markdown.

Refresh the preview from a completed local skill review folder using
`node tools/seal-preview.mjs <review-folder>`. Enter the existing roadmap password
at the hidden prompt. The script seals the video clips, posters, and metadata
under `assets/preview`. The browser decrypts the selected video on Play. Commit
the encrypted assets alongside the Preview page and keep the original media in
the ignored workspace build directory.

Preview opens to Skills and also has Wearables, Weapons, Fashions, and Mounts.
Wearables places the set details beside the eight tribes in native idle loops.
Search accepts a set name, item name, or item ID. The lineup labels tribe
restrictions and incompatible models. Only the visible sets load their videos.
To add a captured set, run `node tools/seal-wearables.mjs <capture-folder>` with
`WEARABLES.json` and its `media/` directory. The same password and encrypted
index serve both Skills and Wearables.

## Skills

Skills lists the current player catalog by Asura-Rakshasa, Naga-Kimnara,
Yaksha-Gandharva and Deva-Garuda. Each read-only checkbox sits beside its ID,
English name, description, tribe restrictions, rank/level, costs, timing and
prerequisites. Each skill has separate Weapon Type Based Animations Implemented
and FX Implemented checks: pending entries are red, completed entries green.
The main check requires implemented mechanics and both required visual components.
Passives with no native cast action show Not required and do not block completion.
Unconfirmed coverage stays open. Catalog content and status notes
remain encrypted; author them only in private `_docs/roadmap`.

Original skill icons sit to the left of each entry, preferring K2, then K3,
then Global when unavailable in earlier versions. Images are embedded in the
encrypted skill catalog and appear only after unlocking.

Completed skill names and checkboxes are green. The Skills status controls show
All, Done, or Not done; Not done includes partial and unconfirmed records.

## Items

Items appears directly below Skills. Main tabs include Weapons, Defense,
Accessories, Consumables, Premium and Pets. Each tab shows its complete list in
ascending item-ID order. Toggle one or more subtypes/equipment slots, handedness
and tribes above the list, or search by name/exact ID. Choices within each filter
match any selected value; filters combine to narrow the results. Unrestricted
items match every tribe. Reset filters restores the complete active tab.
Each entry shows its ID, Philippine name and available requirements/stack/base-price
information. Unknown categories stay under Other. The catalog remains encrypted.

## Quests

Quests appears directly below Items, with Tutorial Quests first and Beginner's
Quests second. Categories are tabs derived from `zone/Quest.cpp::E_QUEST_LEVEL`:
Scenario I (11–20), Scenario II (21–30), Scenario III (51–55), first/second class
changes, Jina, Exile and Bukdu. The initial tutorial flag is
0; eTutorialA–E (1–5) use the journal's BEGINNERS QUEST label. Later Global journal
entries with no matching category in this original revision remain separately
labeled Additional Global Quests. Scroll quests have their own tab. Generic NPC
task/exchange rows and independent reset services are excluded. Each entry shows its ID, name,
available native details and a read-only implementation checkbox. Checked entries
and names are green. Unchecked entries are not implemented or unconfirmed;
implementation status is separate from player progress and journey testing.
Click a quest to expand its numbered steps. Story descriptions come from the
native journal history; scroll descriptions come from each stage's authored
UI script. Reward messages remain in sequence. Native `>>` separators become
line breaks, and dynamic counters display `[count]` instead of an invented value.

Private `_docs/roadmap/build-quests.py` reads the native journal/messages,
scroll stages and current native quest identities. Scroll stage rows are
grouped by their quest number. `_docs/roadmap/quests-status.json` holds status
notes and per-quest overrides, keyed as `story:<ID>` or `scroll:<ID>`.
Refresh with `python -X utf8 _docs/roadmap/build-quests.py` from the workspace root,
then seal the payload. Keep all catalog data and status authoring private.
The existing rendered-content check supports `--quests` for this section only.
