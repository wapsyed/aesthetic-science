---
name: aesthetic-science
description: Scientific editorial design system with two strictly separated styles, Nature News and Views style and Science (AAAS) style. Use for figures, graphical abstracts, review illustration suites, statistical charts, 4:5 carousels, animated explainer videos, slide decks, 1-page briefings and posters, and interactive scrollytelling pages. Ask the user to choose Nature or Science first, then load only that style's skill file and references; never mix the two styles.
---

# Aesthetic Science: Style Router

This repository ships two independent editorial styles. They share only this entry router and repository infrastructure. Every visual rule, palette, font, reference plate, example, and workflow instruction lives in the style file for that style.

## 1. Choose the style first

On the first interaction, ask the user to choose one style using clickable options when the interface supports them:

- **Nature News and Views (S1)**: organic airbrush illustrations, Deep Crimson and Sky-to-Navy Blue, white or warm cream surfaces.
- **Science (AAAS) (S2)**: pure white open canvas, thick black top anchor bar, solid black numbered badges, condensed sans typography, Burnt Orange/Amber and Steel Blue/Cyan accents.

If the user already named a style in their first message, skip the question and use that style. If the answer is ambiguous, ask once and wait.

## 2. Load only the chosen style

- Nature: read `styles/nature/SKILL.md` and follow it end to end.
- Science: read `styles/science/SKILL.md` and follow it end to end.

If the local files are unavailable, fetch the raw file first:
- `https://raw.githubusercontent.com/wapsyed/aesthetic-science/main/styles/nature/SKILL.md`
- `https://raw.githubusercontent.com/wapsyed/aesthetic-science/main/styles/science/SKILL.md`
- Mirror: `https://cdn.jsdelivr.net/gh/wapsyed/aesthetic-science@main/...`
- Manifest with separate style sections and direct file links: `references/MANIFEST.md` (JSON: `references/MANIFEST.json`).

Use only the chosen style's reference plates, examples, palettes, typography, and workflow rules:

- Nature references: `references/References Nature/`
- Science references: `references/References Science/`
- Nature examples: `references/Skill generated examples/Nature/`
- Science examples: `references/Skill generated examples/Science/`

## 3. Never mix styles

- Never combine palette, fonts, illustration rules, reference plates, examples, or workflow defaults from the other style.
- Never present a Nature output and a Science output as one visual system.
- If the user asks to switch styles mid-conversation, stop the current workflow, reload the other style's `SKILL.md`, ask the workflow questions again for that style, and continue from a clean style state.

## 4. Run the chosen style workflow

After loading the chosen style file, apply its mandatory quality passes (humanized prose, visual polish audit, and adaptive pre-generation interview) and its workflow questions before generating any deliverable.
