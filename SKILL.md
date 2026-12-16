---
name: nature-news-and-views-style
description: Generate scientific editorial illustrations, graphical abstracts (organic Nature News and Views art — single figures or multi-section conceptual illustration suites for books, chapters, and review articles, from scratch or integrating elements from published paper figures), 4:5 warm-cream carousels, animated explainer videos (9:16 Shorts and 16:9 explainers powered by HyperFrames, defaulting to Dynamic UI-Kinetic Mechanistic & Didactic editorial mode with white grid cover, navy/white browser windows, hard offset shadows, transparent biological RGBA sprites, illustration-first 70-85% continuous functional motion enforced by a 2 fps motion gate, animated clip-path charts, cursor clicks, presenter cutout, 1.0x pace, micro-SFX, and short 2-4 word ALL-CAPS bordered captions; minimalist cream mode optional), minimalist Nature slide decks (.pptx + PDF), 1-page visual literature briefing PDFs and posters, publication-grade 600 DPI charts, and Canva-ready editable PDFs. ALWAYS generate the Nature-style PNG first, then isolate every icon and mini-icon in high-DPI PNG layers into an editable PDF for Canva whenever editability is requested across posters, slides, carousels, videos, or figures.
---
# Nature News and Views Style

Create scientific illustrations, graphical abstracts, **multi-section conceptual illustration suites for books, book chapters, review articles, and manuscript drafts (Mode 1B — section summaries + integrative graphical abstract, created from scratch or integrating/restyling elements from published paper figures)**, **4:5 scientific outreach carousels**, **animated scientific explainer videos (short `9:16` Shorts/Reels and longer `16:9` explainers — defaulting to Dynamic UI-Kinetic Mechanistic & Didactic editorial mode via HyperFrames with continuous purposeful biological/data animation and a mandatory 2 fps motion gate, with classic minimalist cream hybrid mode available on request)**, **minimalist *Nature* editorial slide decks (`.pptx` + PDF)**, **1-page full-article visual literature briefing PDFs and editable posters**, high-resolution (600 DPI / vector) statistical charts, and **Canva-ready editable `.pdf` deliverables** that reproduce the restrained, high-clarity art direction of *Nature News and Views* and *Nature Graphics*, with a pure white background by default and an optional warm cream (`#F5F2EB`) print tint.

## ⚠️ NEVER BRAND THE OUTPUT (ABSOLUTE RULE — APPLIES TO EVERY DELIVERABLE)

> - **Never place "Nature News and Views", "Nature", the skill name, an author name, logo, journal mark or any attribution/credit on top of, inside, or overlapping the produced content.**
> - Applies to **every** output: scientific illustrations, graphical abstracts, statistical charts, `4:5` carousels, video frames, slide interiors, posters and 1-page briefings.
> - **No watermark, no title/brand stamped into generated artwork, no corner logo, no overlay over the artwork.**
> - Inside a figure only **scientific labels** are allowed (panel letters, axis labels, legends, scale bars).
> - Editorial framing — citation, DOI, article metadata, or user-requested `@handle` — lives **only in a separate header/footer band**, never over the art, and **never spells our brand name**.
> - **Exception — source citation:** a faithful reproduction of the **original article's journal header** (journal name, title, authors, DOI) is allowed as an explicit citation element in its own band/card, never over the artwork and never using our brand. The same applies to the lead author's portrait with the credit "<Name> e colaboradores" or a user-supplied presenter cutout on a closing CTA scene.
> - If a generated image comes back with a baked-in brand/title, **crop or regenerate it** before delivery.

## LANGUAGE

> - These instructions are written in **English**; always **reply in the user's language** (mirror the language the user writes in, including Brazilian Portuguese).
> - Keep code comments, file names and preset codes (`W1`, `E2`, `C1`, `S3`…) in English so the workflow stays interoperable.

## ⚠️ WHERE THIS RUNS (READ FIRST)

> - **This skill needs an agent with repository/URL import + code execution.** Inside Google's ecosystem that means **Google Gemini Tasks** (or **Antigravity**); standard Gemini Chat cannot run it.
> - **Outputs can differ between environments.** The same prompt run in different assistants will produce different figures, abstracts and videos (different image/TTS/render engines). **Gemini Tasks and Antigravity are the recommended environments for this skill** — they can import the repository, read the reference plates and run the full pipeline as specified.
> - **Gemini Tasks is free in some countries** (e.g., US, Canada, Australia, India, Japan, South Korea) and **requires a paid Google AI Pro/Ultra plan elsewhere**; availability also varies by region.
> - **No paid plan?** Free alternatives: install **OpenCode** (https://opencode.ai) and clone this repository into its skills folder, or use **Antigravity**. Everything here runs locally.
> - **Never tell the user they must pay:** always present the free path first.

## ⚠️ MANDATORY ENVIRONMENT CHECK (GEMINI TASKS / ANTIGRAVITY & REPOSITORY IMPORT)

> **CHECK ENVIRONMENT CAPABILITIES FIRST — BUT NEVER LET REPOSITORY ACCESS BLOCK THE WORK:**
>
> - **Try, in this order:** (1) `https://raw.githubusercontent.com/wapsyed/aesthetic-science/main/SKILL.md`; (2) mirror `https://cdn.jsdelivr.net/gh/wapsyed/aesthetic-science@main/SKILL.md`; (3) browse/clone `https://github.com/wapsyed/aesthetic-science`.
> - **If none load:** do **NOT** report an error and do **NOT** stop. State one line — *"Repository not reachable in this session; the embedded specification below is active."* — and continue with the complete specification below.
> - **Repository access is optional enrichment** (11 editorial plates + 6 skill-generated examples), **never a prerequisite**. Never claim the design cannot be created without repository access.
> - **If the user explicitly asks for those files and they cannot be fetched,** offer, in this order: (a) attach/upload `SKILL.md` to the task; (b) paste the raw content; (c) continue with the embedded specification *(recommended)*.
> - **Standard Gemini Chat (no internet / no repo import):** warn once and point to **Google Gemini Tasks** or **Antigravity**, but still offer to produce the deliverable from the embedded specification right away.

## ⚠️ VERY IMPORTANT — MANDATORY RULE WHENEVER THE USER ASKS TO MAKE A DESIGN EDITABLE

> **CRITICAL RULE (NEVER VIOLATE):** **WHENEVER the user asks to "make the design editable", "make it editable", "create an editable version", or "prepare it for Canva" — across POSTERS, SLIDES, CAROUSELS, VIDEOS, BRIEFINGS, or GRAPHICAL ABSTRACTS — THESE EXACT SPECIFICATIONS MUST BE INVOKED AUTOMATICALLY:**
>
> 1. **GENERATE THE *NATURE*-STYLE PNG VERSION FIRST:** **NEVER** start by drawing the layout directly in generic code/SVG or PowerPoint. Always generate the **non-editable PNG version first** so the visual design, typography, proportions, and biological artwork match the authentic *Nature News & Views* editorial look.
> 2. **ONLY THEN ISOLATE EVERY ICON AND MINI-ICON INTO HIGH-DPI PNGs (600 DPI):** From the generated/approved PNG reference, perform an exhaustive inventory and **isolate 100% of icons and mini-icons individually into transparent PNGs** (continuous soft alpha matting + background color de-fringing to remove edge halos + 4× Lanczos upscaling to 600 DPI + subtle contour crispness). **NEVER** leave icons fused together, **NEVER** use blotchy K-means auto-tracing, and **NEVER** replace approved organic PNG art with simplistic geometric redraws that degrade the *Nature* aesthetic.
> 3. **ASSEMBLE AS LAYERS (`LAYERING`) IN `.PDF` FOR CANVA (DEFAULT EDITABLE FORMAT):** Stack the isolated PNGs (icons, mini-icons, and 600 DPI charts), vector hairlines/rules, and editable live text in **clean bottom-to-top layers inside an editable `.pdf` ready to open in Canva**. **Do NOT substitute `.pptx` for `.pdf`** (only generate `.pptx` if the user explicitly requests `.pptx` or within a slide-deck workflow).
> 4. **APPLIES ACROSS ALL FORMATS:** This exact mandatory pipeline (**Nature-style PNG first → isolate every icon and mini-icon into 600 DPI transparent PNGs → layer into an editable `.pdf` for Canva**) applies equally to **posters, briefings, slides, carousels, videos, and graphical abstracts**.

## ⚠️ INTERACTIVE DEFINITION QUESTIONS (ALWAYS CLICKABLE OPTIONS)

> **INTERACTION RULE:** Whenever asking the user to define parameters before generating (e.g., editability `E1`/`E2`, slide detail level, figure treatment, language/register, or video format):
>
> - **ALWAYS present interactive questions with clickable options** (native UI buttons, multiple-choice selectors, or clickable chips supported by the environment) so the user can **click their choice instead of typing it out**.
> - **Fallback (when the chat interface does not support native clickable buttons):** present ultra-short options with 1-click/1-character codes (`1`, `2`, `3` or `E1`, `E2`) with the recommended default clearly marked, asking **one concise question at a time** (or grouping at most 2–3 quick choices).

## Mandatory First-Interaction Question (Editability & Canva Delivery)

Before generating any static figure, poster, or carousel deliverable — scientific illustrations, graphical abstracts, conceptual schematics (W1), figure restyling (W2), statistical charts (W3), 4:5 outreach carousels (W4), or posters/briefings (W7) — always ask on the very first interaction using **interactive clickable options** (unless the user already specified editability in their prompt or replied "use defaults"):

  - **E1 (Recommended — Fastest):** Non-editable final PNG/PDF only (organic illustration PNG / 600 DPI raster chart / 6-slide PNG carousel / 1-page print-ready briefing PDF).
  - **E2:** **Non-editable *Nature*-style PNG first + Canva-ready editable layered `.pdf`** — first generates the *Nature* PNG reference to lock the editorial visual standard, then isolates every icon and mini-icon into high-DPI transparent PNGs and layers them cleanly into an editable **`.pdf`** for Canva.
  - *(If the user already asked to make a design/PNG editable, skip asking E1/E2 and immediately execute the **Nature PNG First → Isolate Icons & Mini-Icons in 600 DPI PNG → Layered Canva `.pdf`** pipeline.)*

### Article Identity & Credit (Ask in EVERY Format — Always Opt-In)

Alongside E1/E2, ask **one compact clickable round** (default: all **off**, so no personal data or extra runtime is added without a request):

  - **Journal header screenshot?** A faithful reproduction of the original article header (journal, title, authors, DOI) shown as a citation card/band — `Yes` / `No (default)`.
  - **Lead author portrait or presenter cutout?** A circular photo of the first author (`"<Name> e colaboradores"`) or a thick-white-outlined presenter sticker cutout for closing CTA scenes (only if the user provides it) — `Yes` / `No (default)`.
  - **Edition signature?** A top-right credit such as `@handle` or `edição: @handle` (in the header chrome, never over the artwork) — `Yes, @______` / `No (default)`.
  - **Closing CTA with author info?** A dedicated final scene/slide with follow / save / comment / read-the-paper, plus the author photo/cutout, LinkedIn/ORCID and DOI (video), or a closing CTA slide (carousel) — `Yes` / `No (default)`.

Applies to **W1, W2, W4, W6 and W7**, and to **W3** only when the chart cites the paper. In W5 these options drive **Scene 2** (article introduction) and the **final CTA scene**. Never invent an author photo, handle or profile link — ask for the file/link.

### Chart Choice Before Generating (W3 Only)

Before rendering any statistical chart, ask **one clickable question** (skip it when the user already supplied a chart code, e.g., "W3 + C1"):

  - **Propose candidates (Recommended):** analyse the supplied table and return **one single PNG contact sheet** (4–6 panels, `2×3` grid, 300 DPI) rendered from the real data — each panel labelled `a) C1 · Spotlight Bars` plus a 5–8 word "best for" note, with `(Recommended)` on the idiom that fits the data best. The user then clicks or names the winning code.
  - **Choose directly:** the user names a code (`C1`–`C9`) and the chart is rendered immediately.

Recommendation drivers: number of categories/series, presence of a time axis, magnitude comparison, part-to-whole proportion, correlation/matrix structure, distribution or discontinuity, and which group should carry the crimson spotlight.


## Routing Rule: Static Visuals, Layered Canva PDF, Videos, Decks & Posters/Briefings

  - **New Graphical Abstracts, Conceptual Biological Illustrations & Book/Review Multi-Section Suites → Workflow 1 (`image_gen:generate_image`):**
      - **Mode 1A (Single Illustration / Graphical Abstract):** Generate an organic *Nature News & Views* scientific illustration PNG directly via image generation — delicate colored outlines, soft matte airbrush shading, anatomical/cellular art, flowing arrows, and generous whitespace (**NOT** boxed PowerPoint cards or *Nature Graphics* infographic grids).
      - **Mode 1B (Books, Book Chapters, Review Articles & Drafts):** For multi-section review papers, book chapters, or manuscript drafts, ask one compact clickable round (scope: *Section illustrations only* / *Graphical abstract only* / *Both [Recommended]*; and if a published paper with figures is supplied, *Create from scratch* / *Integrate & restyle elements from original paper figures* / *Mix [Recommended]* — skipped automatically for plain text/drafts) plus `E1`/`E2`, then generate directly a visually unified suite of high-res PNGs + publication-ready figure captions + a compiled review PDF (or `.zip`). When Canva editability (`E2`) is chosen or requested afterward, isolate every icon and mini-icon into high-DPI transparent PNGs and assemble the layered `.pdf` via Workflow 2.
  - **Making Any Artwork / Poster / Slide / Carousel / Video Editable for Canva → Workflow 2 (MANDATORY: PNG First → Isolate Icons & Mini-Icons in PNG → Layered Canva `.pdf`):** Always start from (or generate first) the *Nature*-style PNG reference, isolate **100% of icons and mini-icons** individually into high-DPI transparent PNGs with continuous soft alpha, background de-fringing (removing cream `#F5F2EB`/`#F7F2EC` or white edge halos), 4× Lanczos upscaling, and contour crispness, and layer them cleanly with native editable text and structural rules in the **editable `.pdf`** for Canva (with `.pptx` generated only if explicitly requested).
  - **Statistical Data Charts (Python / R) → Workflow 3:** First ask the chart-choice question — propose a 4–6 panel candidate sheet rendered from the real table *(Recommended)* or take a `C1`–`C9` code directly — then deliver the 600 DPI chart **plus runnable Python and R snippets with the data embedded** beneath it. When Canva editability is requested, isolate/export charts and legend markers cleanly into the layered `.pdf`.
  - **Scientific Outreach Carousels (Instagram / LinkedIn) → Workflow 4 (`image_gen:generate_image`, `4:5` portrait, warm cream `#F5F2EB`):** Generate the 6 cohesive `4:5` PNG slides first in the user's requested language (e.g., English or Brazilian Portuguese) plus a ready-to-paste caption with hashtags. When Canva editability is requested, isolate every icon and mini-icon across the slides into high-DPI PNGs and build the layered multi-page `.pdf` for Canva via Workflow 2.
  - **Animated Scientific Explainer Videos (Short `9:16` & Long-Form `16:9`) → Workflow 5 (HyperFrames `https://github.com/heygen-com/hyperframes` — DEFAULT: Dynamic UI-Kinetic Mechanistic & Didactic Editorial Mode; Optional: Classic Minimalist Cream Mode):** First write and present the scene-by-scene narration script and wait for user approval/edits; then build:
      - **Mode 5B — Dynamic UI-Kinetic Mechanistic Editorial / Carousel-to-Video (DEFAULT):** ~6–8 brisk scenes (~10–18 s each) alternating pure white `#FFFFFF` graph-paper (`54×54 px #ECEFF3`) frames and Deep Navy `#0F2B4C` frames hosting white neo-editorial browser/protocol windows (`border: 5px solid #0F2B4C`, hard blur-free offset shadows `box-shadow: 12px 12px 0 #0F2B4C`, segmented `#0072B2` progress blocks). Minimize text/bullet lists and dedicate **70–85% of every window stage** to **continuous purposeful biological, molecular, or empirical motion**: transparent border flood-fill de-fringed single-subject biological RGBA sprites (verified over `#0F2B4C`) + live SVG mechanisms (active invasion/depletion, roving magnifier, vascular perfusion, mitosis, `CXCL12 → CXCR4` chemokine waves, `pSTAT5` nuclear entry, `RAG1/2` DNA scanning & `KREC` outer-ring rotation with upright labels, antibody attack + shockwaves, live `strokeDashoffset` + `<clipPath><rect>` shaded curve sweeps, counter-rotating level balance scales, and Deep Crimson `#9E0F14` finale with Ken Burns art zoom, card float, sequential strip highlight sweeps, double button sheen, cursor click + ripple, GPU `scaleX` DOI underline, and optional presenter cutout), paired with `1.0×` natural narration pace, synced `-20 dB` UI/mechanistic micro-SFX, **short 2–4 word ALL-CAPS bordered captions** (`bottom: 185–255 px`), zero-warning `hyperframes check --json`, and a **mandatory 2 fps body-only pixel-diff motion audit (`< 25%` still intervals, `≤ 2.0 s` max frozen streak)** + **12-frame `4×3` final MP4 audit**.
      - **Mode 5A — Classic Minimalist Cream Hybrid (Optional):** mechanistic scenes on an 80%+ open `#F5F2EB` cream stage (zero boxes, 1–3 word labels, physics-driven vector + organic PNG motion), study/results scenes with journal header print + first-author portrait + always-animated charts, `0.95×` didactic pace, and top navy/crimson captions.
  - **Editorial Slide Decks (Minimalist *Nature* Magazine Presentations) → Workflow 6 (`.pptx` + PDF + PNG-first icon isolation into layered Canva `.pdf` when requested):** Build the warm-cream (`#F5F2EB`) editorial deck with zero rounded beige boxes and zero generic bullets; whenever a Canva-editable PDF version is requested, generate/use the *Nature* PNG reference first, isolate every icon and mini-icon into high-DPI PNGs, and assemble the layered `.pdf`.
  - **Posters & Full-Article 1-Page Visual Literature Briefings → Workflow 7 (hybrid: live HTML header + one integrated 3:4 organic infographic + synthesized 2-column summary + provenance footer):** Build the sheet on warm cream (`#F5F2EB`) as live HTML text for the masthead, DOI and summary, and place **one 3:4 generated infographic** (auto-cropped of empty margins and any baked-in title, fused with `mix-blend-mode: multiply`) that carries arrows, highlight numbers, icons, integrated charts and methodological limits. Write the 2-column summary as an **original synthesis** of the abstract — never verbatim copyrighted text unless the user supplied it and asked for it. Whenever the user asks for an **editable poster** or **editable version** in PDF for Canva, generate the *Nature* PNG first and then isolate every icon and mini-icon into high-DPI PNGs layered in `.pdf` for Canva.

## Core Visual System

Apply these tokens consistently across illustrations, carousels, animated videos, editorial slide decks, posters/briefings, layered Canva PDFs, and data charts:

### Surface, Resolution, and Background Modes

  - **Default background (white or transparent):** Use pure white `#FFFFFF` by default for manuscript figures, or transparent (`transparent=True` in matplotlib / `fill = NA` in ggplot2) when exporting overlays.
  - **Pure-White Editorial & UI-Kinetic Mechanistic mode (`#FFFFFF` + `#0F2B4C` + `#9E0F14` — DEFAULT for animated explainer videos):** High-impact motion-first social/Reels video system pairing:
      - **Cover (`s1`, live at `t = 0.0`):** Pure white `#FFFFFF` (zero cream) with subtle `54×54 px` `#ECEFF3` graph-paper grid, italic crimson kicker, bold serif display title (`Playfair Display` / `Georgia`), transparent single-subject biological RGBA sprites (flood-filled & de-fringed over `#0F2B4C`) running an active split/hook biological mechanism directly on the cover, crisp white cards/CTA buttons (`4–5 px` Deep Navy `#0F2B4C` borders, hard blur-free offset shadows `box-shadow: 8px 8px 0 #0F2B4C`), and animated vector cursor click + ripple.
      - **Interior alternation (`70–85%` living visual stage):** Pure white `#FFFFFF` frames alternating with Deep Navy `#0F2B4C` frames hosting crisp white neo-editorial browser/protocol windows (`#F8F9FB` header bar, square dots, monospace filename `03_hardy_niche.html`, segmented `#0072B2` progress blocks, `12px 12px 0` hard offset shadow) filled with continuous multi-second functional animations rather than static bullet lists or hold frames.
      - **Closing bookend (`sN`):** Full-bleed Deep Crimson `#9E0F14` canvas with sequential-highlighting white-bordered numbered takeaway strips (`01`, `02`, `03`), serif CTA, monospace `@handle` + source credit, continuous Ken Burns zoom/pan artwork card, gentle float, double button sheen sweep + cursor click/ripple, GPU `scaleX` DOI underline sweep, and optional thick-white-outlined presenter cutout.
  - **Classic *News & Views* warm cream mode (`#F5F2EB` / `#F7F2EC`):** Use warm off-white `#F5F2EB` (or `#F7F2EC` when matching a specific cream PNG reference) with subtle warm hairlines (`#C8C2B4`) and optional soft olive-beige accents (`#DFDCCB` / `#ECE8DD`) for scientific outreach carousels, optional minimalist cream explainer videos, editorial slide decks, posters/1-page briefings, and magazine illustrations.
  - **Ultra-sharp 600 DPI PNG icon isolation & layering rule (MANDATORY for editable Canva `.pdf` & charts):**
      - **Always generate or reference the *Nature*-style PNG first** so the editorial look is locked.
      - Isolate **every icon and every mini-icon** into its own high-resolution transparent PNG (`600 DPI` / upscaled cleanly via `4× Lanczos`, continuous soft alpha, background color de-fringing so zero cream/white halo remains, and subtle contour crispness). **NEVER use blotchy K-means color-quantized auto-tracing**, **NEVER paste raw low-resolution pixelated crops**, and **NEVER replace approved organic PNG art with simplistic geometric redraws**.
      - When extracting a **presenter sticker cutout** for a video closing scene, run connected-component alpha filtering (`scipy.ndimage.label`, keeping only the largest connected component) so zero stray background text specks remain in the transparent corners.
      - Assemble the editable **`.pdf`** in clean bottom-to-top layers (`layering`) so icons, mini-icons, charts, rules, and text sit in distinct, movable layers in Canva.
  - **Contextual shading (phase/developmental bands, transition windows):** Soft alternating cool grey `#F2F2F2` (on white) or warm olive-beige `#DFDCCB` (on cream).

### Color Palette (Preferred High-Contrast Editorial, Colorblind-Safe)

Use a restrained neutral baseline so the focal color carries immediate visual hierarchy (or preserve the paper's original figure palette when explicitly requested):

  - **Primary focal crimson (spotlight, infection, key highlights — preferred over orange):** Deep Nature Crimson `#B81D24` / `#961720`, and Rich Closing Crimson `#9E0F14` for full-bleed CTA bookends (avoid orange `#E4572E` / `#D9822B` unless explicitly requested)
  - **3-step Blue progression (vaccination/platforms/conditions from lighter to darker):** Sky / Light Ocean Blue `#4BA1D4` → Ocean Blue `#0072B2` → Deep Navy `#0F2B4C` (slate accent `#3B5B7C`)
  - **Muted lavender / plum (ncRNAs, optional tertiary category):** `#AE7EB8`
  - **Warm gold / ochre accent (molecular tags such as Biotin/SL, capture seals, arcs in mechanistic schematics):** `#D4A359` with stroke `#8C6426`. This is a neutral warm accent for schematics only — it never replaces the crimson/blue hierarchy and it is **not** the forbidden orange.
  - **Neutral cool-grey progression (historical baselines, controls, non-significant points):** `#DCE2E8`, `#B9C3CE`, `#8A99A8`
  - **Text and structural ink:** Deep charcoal `#1A1A1A` / `#111111` (muted `#525C68`, bilingual secondary translation `#666666`, warm hairline `#C8C2B4`, graph-paper grid `#ECEFF3`)

### Typography and Editorial Hierarchy

  - **Font family:** Clean neo-grotesque sans-serif (`Inter`, `Arial`, `Helvetica`, `Liberation Sans`), paired with authoritative editorial serif (`Playfair Display`, `Georgia`, `Liberation Serif`) for display titles and hero metrics, plus `JetBrains Mono` for UI window filenames, handles, badges, and statistical readouts (`n = 14 / grupo`, `P > 0,05`).
  - **Multi-panel headers:** Lowercase bold letters (`a`, `b`, `c`, `d`, `e`) aligned cleanly on the left of concise bold sentence-case titles.
  - **Scientific italics:** Always italicize species/genera (*Mus musculus*, *Staphylococcus aureus*, *Leishmania*), gene symbols (*LHFPL2*, *FYN*, *ISG15*), and statistical variables (*P*, *r*, *R^2*).
  - **Pointers and annotations:** Straight or right-angle thin grey/black hairline leaders (`0.6 to 0.8 pt`) with no arrowheads for direct data labels; thin curved arrows for discontinuities or biological transitions.
  - **Punctuation hygiene:** Avoid em dashes (`—`) and en dashes (`–`) in Portuguese video copy when the user requests clean editorial rhythm (write ranges as `5 a 20` instead of `5–20`).

## Workflow 1: Scientific Illustrations, Graphical Abstracts & Book/Review Conceptual Suites (PNG First)

Workflow 1 has two modes: **Mode 1A** for a single graphical abstract or conceptual illustration, and **Mode 1B** for illustrating multiple sections of a **book, book chapter, review article, or manuscript draft** (plus an optional integrative graphical abstract).

### Mode 1A — Single Graphical Abstract or Biological Illustration

When generating a single graphical abstract or biological illustration:

1.  Preserve the exact scientific structure, verified counts, marker genes, and biological narrative of the paper or prompt without inventing unrequested concepts.
2.  Choose an authentic *Nature News & Views* composition (avoid boxed infographic cards or dashboard layouts):
      - **Comparative multi-panel (`a`, `b`, `c`):** Side-by-side biological/cellular scenes separated only by clean whitespace or thin `#E5E5E5` hairline dividers (16:9).
      - **Anatomy + molecular zoom inset:** Translucent airbrushed anatomical silhouette with circular cellular/molecular zoom lenses connected by thin straight pointers.
      - **Panoramic biological flow or split-mirror comparison:** Seamless left-to-right biological narrative or top-vs-bottom mechanistic contrast (e.g., vaccination in blue vs. infection in crimson).
3.  Specify the exact visual style in the prompt:
      - Pure white `#FFFFFF` background by default (or `#F5F2EB` warm cream when requested), **no journal watermark and no brand/title on the artwork** (see the absolute rule above).
      - Delicate colored ink outlines (slightly darker shade of each fill) with soft matte airbrush shading, subtle biological/cellular depth, avoiding glossy 3D plastic, cartoon clip-art, or rectangular UI card boxes.
      - Deep Nature Crimson `#B81D24` + Sky-to-Navy Blue `#4BA1D4` / `#0072B2` / `#0F2B4C` (NO orange).
      - Crisp Helvetica-style sans-serif typography, hairline pointers, generous whitespace.
4.  Inspect the rendered PNG carefully for exact spelling, scientific accuracy, and clean spacing.
5.  If the user selects E2 (or asks to make the PNG editable afterward), run **Workflow 2** immediately: isolate every icon and mini-icon from the PNG into high-DPI transparent PNGs and assemble the layered `.pdf` for Canva.

### Mode 1B — Book Chapters, Review Articles & Multi-Section Conceptual Illustration Suites

When the user supplies a **review article (published PDF or text), book chapter, textbook section, or manuscript draft** and wants conceptual figures summarizing its sections and/or an overarching graphical abstract:

1.  **Compact Pre-Generation Clickable Round (Generate Directly — No Pre-Approval Table Required):**
      - Ask one concise clickable round alongside `E1`/`E2`:
          - **Deliverable Scope:** `Both — section illustrations + integrative graphical abstract [Recommended]` | `Section illustrations only` | `Graphical abstract only`.
          - **Existing Paper Figures *(ask ONLY if the user provided a published paper/PDF containing figures; skip automatically for plain text or drafts)*:** `Mix — AI decides per section [Recommended]` | `Create all illustrations from scratch` | `Integrate & restyle elements from original paper figures`.
      - Once answered (or if already specified in the prompt), proceed directly to generating the illustrations without pausing for a separate storyboard table.
2.  **Cross-Figure Visual Continuity (Cohesive Suite Standard):**
      - Every figure in the chapter/review suite MUST share the exact same visual grammar: identical surface (`#FFFFFF` default for print/journals or `#F5F2EB` if requested), identical palette (`#B81D24` crimson spotlight + `#4BA1D4` → `#0072B2` → `#0F2B4C` 3-step blue + cool greys `#DCE2E8`–`#8A99A8`, zero orange), identical matte airbrush rendering & delicate darker outlines, consistent biological iconography (same cell/receptor/arrow style across Figure 1..N), and clean sans-serif typography.
      - When **Integrate / Restyle** or **Mix** is active on a published paper, faithfully reference/extract key structural elements, pathways, or schematics from the paper's original figures and unify them into the *Nature News & Views* visual system — never fabricating unverified data and never carrying over journal logos or watermarks.
      - When **Both** is selected, generate the **integrative Graphical Abstract** last (or lock its shared motifs across all section figures) so it visually synthesizes every illustrated section into one cohesive big-picture map.
3.  **Deliverables & Publication-Ready Captions:**
      - Deliver each high-resolution **PNG** figure individually, paired with a concise, publication-ready **figure caption** (`Figure 1. ...` / `Figura 1. ...`, in the user's language, with species, gene symbols, and statistical terms italicized).
      - Also bundle all generated figures and their captions into a clean **compiled review `.pdf`** (or lossless `.zip` of PNGs) for easy inspection and manuscript insertion.
      - If **E2** is selected (or Canva editability is requested afterward), execute **Workflow 2** across the suite: isolate 100% of icons and mini-icons from the generated PNGs into 600 DPI transparent PNGs and assemble a multi-page layered editable `.pdf` for Canva.

## Workflow 2: PNG-First Editable Conversion — Isolating Icons & Mini-Icons in PNG + Layering into Canva `.pdf`

**VERY IMPORTANT:** Whenever the user asks to make a **poster, slide, carousel, video, briefing, graphical abstract, or figure** editable for Canva (or selects E2), ALWAYS execute these exact steps in order:

1.  **Step 1 — Generate / Lock the *Nature*-Style PNG Reference First:**
      - Ensure the visual design, typography, proportions, and *Nature News & Views* aesthetic are established in a high-resolution PNG first so the editable layout preserves the exact look the user approved.
2.  **Step 2 — Exhaustive Icon & Mini-Icon Inventory (Zero Fused Icons):**
      - List **every** icon and mini-icon in the PNG (every organism/parasite/cell, organelle, viral particle, syringe, antibody, gene/CDS track, antisense arrow, curved transition arrow, bullet marker, chart panel, and text label).
      - Isolate **every single icon and mini-icon instance** individually — never leave two icons fused together or baked into a composite background slab.
3.  **Step 3 — High-Quality PNG Isolation (Continuous Soft Alpha + De-Fringing + 4× Lanczos / 600 DPI):**
      - Extract each icon/mini-icon directly from the approved PNG with continuous soft alpha matting, unmix/remove the background color (`de-fringing` so there is zero cream `#F5F2EB`/`#F7F2EC` or white halo around edges), upscale with **4× Lanczos** (`600 DPI` equivalent), apply subtle contour crispness (`UnsharpMask`), and save as a tightly cropped transparent PNG (**never** blotchy K-means auto-tracing, **never** raw low-res crops, and **never** replacing the approved PNG art with crude vector redraws).
4.  **Step 4 — Layering into Editable Canva `.pdf` (Primary Editable Deliverable):**
      - Assemble the editable **`.pdf`** in explicit bottom-to-top layers:
          - **Layer 1 (Base & Rules):** Warm cream (`#F5F2EB` / `#F7F2EC`) or white (`#FFFFFF`) background, structural hairlines, accent bars, and subtle band shading.
          - **Layer 2 (Charts & Panels):** Empirical charts / plots in 600 DPI.
          - **Layer 3 (Isolated PNG Icons & Mini-Icons):** Every isolated icon and mini-icon PNG placed in its own layer at exact coordinates and proportions.
          - **Layer 4 (Editable Text & Callouts):** Live, selectable/editable text layers (`Georgia` / `Arial`) positioned cleanly without overlapping icons or clipping.
      - *(Do NOT default to `.pptx` when the user asks for Canva editable output; generate `.pptx` ONLY if the user explicitly requests `.pptx`.)*
5.  **Step 5 — Mandatory Visual Audit:**
      - Render the resulting `.pdf` to PNG (`pdftoppm -png -r 180`) and inspect visually alongside the reference PNG to verify that the *Nature* look is preserved, **every icon and mini-icon is isolated**, edge halos are clean, and no text overlaps or clips.

## Workflow 3: Statistical Charts (Python `matplotlib` and R `ggplot2`)

When raw CSV/TSV/RDS data tables ARE provided, render real data charts programmatically at **600 DPI PNG** (E1), and when Canva editability is requested, isolate/export charts and legend markers cleanly into the layered `.pdf` via Workflow 2.

### 3.1 Chart Candidate Sheet (before the final chart)

Unless the user already named a chart code, deliver **one single PNG contact sheet** built from the real data:

  - Grid `2×3` (4–6 candidates), same surface (`#FFFFFF` or `#F5F2EB`) and same palette as the requested output.
  - Each panel: `a) C1 · Spotlight Bars` title + a 5–8 word "best for" subtitle, with comparable axis families and **zero fabricated points**.
  - Mark the best fit `(Recommended)` and add a footer: "Candidates rendered from the supplied table · zero fabricated data".
  - Export at **300 DPI** (decision aid), present the options as clickable choices, and ask which code to produce.
  - If the user asks for other types, extend the sheet to the remaining `C1–C9` idioms.

### 3.2 Dual Code Delivery (mandatory on every W3 output)

Every delivered chart ships with **two runnable snippets directly beneath the figure**, in this order:

  1. **Python (`matplotlib`)** — using `NATURE_NV` and the 600 DPI export line.
  2. **R (`ggplot2`)** — using `nature_nv_pal` and `theme_nature_nv()`.

Rules:

  - **Data embedded inline** (vectors / data-frame literal) so each snippet runs as-is; add one commented line showing how to read the user's original CSV/TSV/RDS instead.
  - Both snippets reproduce the delivered figure exactly — same palette, surface, panel letters, italics, axis and `dpi = 600`; flag which engine rendered it ("rendered with Python — R version provided for parity").
  - No placeholders, no `TODO`, no invented values.
  - Labels and annotations follow the user's language; code comments stay in English.

### 3.3 Iteration Loop

After delivery, offer 2–3 alternative idioms for the same data ("want this as `C2` quadrant bubble or `C4` log-bubble timeline?"), and regenerate without repeating the intake questions.

### Python (`matplotlib`) Base Theme (600 DPI)

```python
import matplotlib.pyplot as plt

NATURE_NV = {
    "white": "#FFFFFF",
    "cream": "#F5F2EB",
    "band": "#F2F2F2",
    "crimson": "#B81D24",
    "crimson_dark": "#961720",
    "sky": "#4BA1D4",
    "blue": "#0072B2",
    "navy": "#0F2B4C",
    "slate": "#3B5B7C",
    "lavender": "#AE7EB8",
    "grey_light": "#DCE2E8",
    "grey_mid": "#B9C3CE",
    "grey_dark": "#8A99A8",
    "ink": "#1A1A1A",
}

def setup_nature_nv(bg="white", dpi=600):
    """bg: 'white' (default), 'transparent', or 'cream' (#F5F2EB)."""
    face = "none" if bg == "transparent" else (NATURE_NV["cream"] if bg == "cream" else NATURE_NV["white"])
    plt.rcParams.update({
        "font.family": "sans-serif",
        "font.sans-serif": ["Inter", "Liberation Sans", "Nimbus Sans", "DejaVu Sans"],
        "figure.facecolor": face,
        "axes.facecolor": face,
        "savefig.facecolor": face,
        "savefig.transparent": (bg == "transparent"),
        "axes.edgecolor": NATURE_NV["ink"],
        "axes.linewidth": 1.0,
        "axes.spines.top": False,
        "axes.spines.right": False,
        "xtick.direction": "out",
        "ytick.direction": "out",
        "figure.dpi": 300,
        "savefig.dpi": dpi,
    })
```

### R (`ggplot2`) Base Theme (600 DPI)

```r
library(ggplot2)

nature_nv_pal <- c(
  crimson    = "#B81D24",
  crimson_dk = "#961720",
  sky        = "#4BA1D4",
  blue       = "#0072B2",
  navy       = "#0F2B4C",
  slate      = "#3B5B7C",
  lavender   = "#AE7EB8",
  grey_light = "#DCE2E8",
  grey_mid   = "#B9C3CE",
  grey_dark  = "#8A99A8"
)

theme_nature_nv <- function(base_size = 10, base_family = "sans", bg = c("white", "transparent", "cream")) {
  bg <- match.arg(bg)
  fill_col <- switch(bg, white = "#FFFFFF", transparent = NA, cream = "#F5F2EB")
  theme_minimal(base_size = base_size, base_family = base_family) +
    theme(
      plot.background   = element_rect(fill = fill_col, color = NA),
      panel.background  = element_rect(fill = fill_col, color = NA),
      panel.grid.major  = element_line(color = "#5A5750", linewidth = 0.35, linetype = "dotted"),
      panel.grid.minor  = element_blank(),
      axis.line.x       = element_line(color = "#1A1A1A", linewidth = 0.7),
      axis.line.y       = element_blank(),
      axis.ticks.x      = element_line(color = "#1A1A1A", linewidth = 0.45),
      axis.ticks.y      = element_blank(),
      axis.text         = element_text(color = "#1A1A1A"),
      axis.title        = element_text(color = "#1A1A1A"),
      plot.title        = element_text(face = "bold", size = base_size + 2, hjust = 0),
      plot.subtitle     = element_text(size = base_size - 0.5, hjust = 0, color = "#333333"),
      legend.background = element_blank(),
      legend.key        = element_blank(),
      strip.text        = element_text(face = "bold", color = "#1A1A1A")
    )
}
# Export with: ggsave("figure.png", width = 8, height = 5, dpi = 600, bg = "white")
```

## Workflow 4: Scientific Outreach Carousels (Instagram / LinkedIn, `4:5` Portrait)

When the user asks for a **scientific outreach carousel**:

1.  **Format & Surface:** Generate **6 cohesive vertical PNG slides (`aspect_ratio: "4:5"`)** first via `image_gen:generate_image` on the signature **warm cream paper background (`#F5F2EB`)** with subtle warm olive-beige accents (`#DFDCCB`), Deep Nature Crimson (`#B81D24`), and 3-step Sky-to-Navy Blue (`#4BA1D4` → `#0072B2` → `#0F2B4C`), zero watermark and zero brand/title stamped on any slide (see the absolute rule), zero orange.
2.  **Narrative Arc (6 Slides):**
      - **Slide 1 (Cover / Hook `1/6`):** Crisp uppercase kicker + bold curiosity-driven question/headline + 1-line subtitle + centerpiece organic biological illustration + minimal swipe cue (`Swipe → 1/6`).
      - **Slide 2 (Study Design / Map `2/6`):** Visual overview of cohorts, models, platforms, or experimental conditions arranged cleanly without heavy UI boxes.
      - **Slide 3 (Core Finding 1 `3/6`):** First headline discovery illustrated with organic biological waves, cells, or comparative schematics.
      - **Slide 4 (Core Finding 2 `4/6`):** Second headline discovery (e.g., mechanistic contrast or biological caveat/control).
      - **Slide 5 (Core Finding 3 / Big Picture `5/6`):** Integrative synthesis (e.g., multi-omic layers, pan-pathogen atlas, or translational framework).
      - **Slide 6 (Open Science + CTA `6/6`):** Open repositories/apps, academic credit, and a clean bottom olive-beige CTA strip (save / share / comment).
3.  **Typography & Language:** Write slide text in the user's requested language (e.g., English or Brazilian Portuguese) with strict attention to accents, concise scannable copy, and generous cream margins.
4.  **Companion Caption:** Always include a ready-to-copy outreach caption (hook, 3 concise takeaways, full article reference/link, engagement CTA, and targeted hashtags) right below the slides.
5.  **Canva Editable Delivery (E2):** If Canva editability is chosen or requested afterward, isolate every icon and mini-icon from the `4:5` PNG slides into high-DPI transparent PNGs and assemble the layered `.pdf` for Canva via **Workflow 2**.

## Workflow 5: Animated Scientific Explainer Videos (Short `9:16` & Long-Form `16:9` via HyperFrames)

When the user asks to create, produce, or download an animated scientific explainer video — either a short vertical video (Shorts / Reels / TikTok, ~60–150s) or a longer horizontal explainer (YouTube / conference / lab video, ~2–8 min):

1.  **MANDATORY Step 1 — Pre-Script Checklist (clickable) + Narration Script First & Wait for Approval:**
      - Before writing the script, ask **one compact clickable round**:
          - **Visual Style:** `Mode 5B: Dynamic UI-Kinetic Mechanistic Editorial [DEFAULT]` (`#FFFFFF` grid + `#0F2B4C` navy + `#9E0F14` crimson closing, browser windows, transparent RGBA sprites, continuous mechanistic SVG/CSS motion, short 2–4 word ALL-CAPS bordered captions) vs. `Mode 5A: Classic Minimalist Cream [Optional]` (`#F5F2EB`, top captions).
          - **Format & Language:** `9:16` / `16:9`, language (e.g., EN / PT-BR), and tone.
          - **Narration Speed:** `1.0× natural [DEFAULT]` / `0.95× didactic` (Mode 5A technical) / `1.05× fast`.
          - **Identity Opt-Ins:** `@handle` chrome, lead-author portrait or presenter cutout, journal header screenshot, and closing CTA scene.
      - **NEVER** generate illustrations, TTS audio, or render the video before the user reviews the script (unless explicitly continuing an already approved/pre-scripted pipeline).
      - Write a conversational, didactic science-communication script split cleanly into **~6–8 brisk scenes** (~10–18 s each for ~2-min videos) and beat-by-beat mechanistic cues, present it, and wait for explicit approval or requested edits.

2.  **Step 2 — Scene Architecture (Mode 5B Default; Mode 5A Optional):**

      - **Mode 5B — Dynamic UI-Kinetic Mechanistic Editorial / Carousel-to-Video (`#FFFFFF` + `#0F2B4C` + `#9E0F14`) [DEFAULT]:**
          - **Brisk Scene Rhythm & Illustration-First Stage Budget:** Divide a ~2-min Reel/Short into **6–8 brisk, continuous scenes (~10–18 s each)**. Minimize bullet lists and explanatory paragraphs inside the frames; dedicate **70–85% of every window stage** to animated biological, molecular, or empirical visual mechanisms paired with concise **1–3 word labels/badges**.
          - **Cover Scene (`s1`, `t = 0.0` fully composed for thumbnails):** Pure white `#FFFFFF` with `54×54 px` `#ECEFF3` graph-paper grid, italic crimson kicker, bold serif display title (`Playfair Display` / `Georgia`), transparent single-subject biological RGBA sprites running an active split/hook mechanism right on the cover (e.g., pathogens depleting one organ while a cranial refuge expands), white `#0F2B4C`-bordered cards/metrics (`box-shadow: 8px 8px 0 #0F2B4C`), and an interactive CTA button clicked by an animated vector cursor with an expanding crimson ripple ring.
          - **Alternating Neo-Editorial Window Scenes (`s2`–`sN-1`):** Alternate pure white `#FFFFFF` backgrounds with Deep Navy `#0F2B4C` backgrounds hosting a centered pure white browser/protocol window (`.win-card`, `border: 5px solid #0F2B4C`, `box-shadow: 12px 12px 0 #0F2B4C`, `#F8F9FB` top bar with 3 square dots, monospace filename such as `01_tissue_split.html` / `04_niche_signals.html`, and 12 segmented `#0072B2` progress blocks).
          - **Single-Subject Transparent RGBA Biological Sprites (ZERO baked text):** Generate individual, single-subject, zero-text biological/anatomical illustrations on solid `#FFFFFF` (e.g., pathogen, organ/bone cross-section, stromal cell, plasmablast/effector cell). Extract clean transparent RGBA PNGs via **border flood-fill + soft alpha anti-aliasing + edge de-fringing** (eliminating white/cream halos), and visually audit every extracted sprite over `#0F2B4C` navy before assembling. Never reuse the exact same `<img>` `src` string multiple times inside one composition (create distinct hardlinked asset filenames to avoid `duplicate_media_discovery_risk`).
          - **Signature Continuous Mechanistic & UI-Kinetic Choreography (synced to speech beats so every scene stays continuously alive):**
              - *Anatomy / Macro Data Scenes:* Smooth camera pan/zoom + roving magnifying glass inside an `overflow: hidden` viewport (`data-layout-allow-overflow="true"`) paired with animated bar fills and counting numerals.
              - *Cellular & Tissue-Niche Scenes:* Continuous vascular perfusion (flowing RBCs), undulating stromal fibroblasts, expanding chemokine wave arcs guiding immune chemotaxis, live mitosis/cytokinesis (dividing daughters + cytoplasmic bridge), and radial receptor sprouting (`0→360°` placement), while active stage cards turn `#0072B2` / `#B81D24` with **crisp `#FFFFFF` child text**.
              - *Molecular & Genetic Mechanism Scenes:* Breathing cell membranes, multi-wave ligand-receptor docking (`CXCL12 → CXCR4`), transmembrane signaling carriers (`IL-7Rα → pSTAT5`) diving into a pulsing nucleus, enzyme scanners (`RAG1/2`) gliding along germline DNA before V–D–J exon fusion, and excised circular episomes (`KREC`) rotating **only the outer dashed ring (`0→360°`)** while keeping inner typography horizontal (`0°`).
              - *Effector / Functional Assay / Live Chart Scenes:* Breathing/secreting effector cells launching flying Y-antibodies onto an undulating/struggling pathogen with wide shockwave impact rings, synchronized to live animated SVG curve drawing (`strokeDashoffset` + red tracking dot riding `path.getPointAtLength()` + updating monospace readout badge) with **simultaneously swept `<clipPath><rect>` shaded area bands** under both control and treatment curves.
              - *Synthesis / Limitations Scenes:* Counter-rotating mechanical balance scale (`onUpdate` keeping hanging pans strictly vertical) contrasting established discoveries vs. open frontiers, accompanied by staggered high-contrast summary cards.
          - **Iconic Deep Crimson Closing Scene (`sN`):** Full-bleed `#9E0F14` background, serif takeaway headline, 3 white-bordered numbered strips (`01`, `02`, `03`) with **sequential sliding highlight sweeps**, continuous **Ken Burns zoom + pan** on an organic illustration inside an `overflow: hidden` card (`data-layout-allow-overflow="true"`), gentle card float, serif open-data/follow CTA + DOI with GPU `scaleX` underline sweep, animated cursor click on `SAVE & READ PAPER` / `SALVAR VÍDEO` with white ripple + **double diagonal sheen sweep**, and optional thick-white-outlined presenter cutout (cleaned via largest-connected-component alpha filtering).
          - **Short Dynamic Captions (`2–4 words ALL-CAPS`):** Crisp white bordered pill (`background: #FFFFFF`, `border: 5px solid #0F2B4C`, `box-shadow: 9px 9px 0 #0F2B4C`, `Inter` `900` uppercase, `#0F2B4C` text with `#B81D24` keyword highlights) in the lower-safe zone (`bottom: 185–255px`, cleanly above Reels/Shorts UI and below `.win-card`). Keep indivisible scientific tokens (`V(D)J`, `IL-7Rα`) merged as single caption units.
          - **Adaptive Top Chrome:** Minimalist top bar (`SINTON ET AL. • 2026` / `PLOS BIOLOGY` or `@handle` when requested) + continuous progress bar that flips automatically between light (`#B81D24` / `#0F2B4C`) and dark-scene contrast (`#FFFFFF`) at scene boundaries.

      - **Mode 5A — Classic Minimalist Cream Hybrid (`#F5F2EB`) [Optional]:**
          - **Mechanistic / conceptual scenes:** 80%+ open warm cream (`#F5F2EB`) negative space, **zero boxes/cards/containers**, labels of **1–3 words** only, **functional physics-driven actions** (gliding tracks, golden tags `#D4A359` dropping & docking, scanning beams popping **red ✕** / **navy ✓**, dashed crimson cleavage lines slicing segments, noise washing downward) combining clean geometric SVG schematics with isolated high-DPI organic *Nature* PNG sprites.
          - **Study-introduction & empirical-results scenes:** faithful journal header print + circular first-author portrait (`"<Name> e colaboradores"`) + **always-animated charts** + structured 4-item numbered CTA finale (`01 Follow · 02 Like · 03 Comment · 04 Read the paper`).
          - **Captions:** high-contrast dark-navy (`#0F2B4C`) pill with `#B81D24` word highlight positioned at the **top** (`top: 122px` on 1080×1920), keeping the bottom clear above `y ≈ 1600px`.

      **Universal rules across BOTH Mode 5B (Default) and Mode 5A (Optional):**
      - **Cover assembled at `t = 0` (Scene 1 only):** Scene 1 must be **fully composed on the first frame** so the Reels/Shorts/WhatsApp thumbnail is immediately legible.
      - **Continuous purposeful motion — NO dead-still scenes, NO meaningless jitter:** Every scene must maintain scientifically grounded, purposeful multi-second motion across its full window (transport, perfusion, waves, mitosis, docking, DNA scanning, curve/clip sweeps, scale balancing, Ken Burns pan, strip sweeps, button sheen) rather than landing and freezing for `> 2.0 s` — while never adding meaningless random shaking/wiggling to static logos, headers, or text labels.
      - **Always animate charts, numbers & shaded curve regions:** Every chart, bar, curve, shaded area band, scatter plot, or counter animates smoothly via GSAP synced to narration — never paste static charts or static carousel slides as video frames.
      - **Language, grounded truth & zero-branding hygiene:** Header, filenames, badges, and every chart label must be **100% in the script's language** and cite **strictly verified facts/metrics from the source** (never invent stats, handles, or presenter cutouts, and keep `"Nature"` / skill branding completely out of video HTML/SVG/frames).

3.  **Step 3 — Narration & Audio Engineering Pipeline:**
      - Generate per-scene voice segments via TTS (**default narrator: Gemini TTS voice `Aoede`, English, natural female, `1.0×` pace, no speed-up**; fallback when Gemini TTS is unavailable: a natural female **open-source** voice — preferred `Kokoro-82M` (Apache-2.0, voice `af_heart`, 24 kHz, `speed=1.0`), alternative `Piper` (`en_US-amy-medium`); last resort `edge-tts` / `en-US-AvaMultilingualNeural`; for Portuguese use `Aoede` or `edge-tts` PT-BR).
      - **Pace:** exact **`1.0×`** natural pace **[DEFAULT]** for Mode 5B dynamic Reels/explainers; `atempo=0.95` for technical/academic Mode 5A (or whatever speed the user requested).
      - **Silence & scene breath:** preserve natural intra-scene micro-pauses (~`0.22–0.40 s`) and insert a clean fixed breath between scenes (`0.34–0.50 s`) anchoring `0.30–0.35 s` scene transitions.
      - Normalize to broadcast loudness (`loudnorm=I=-16:TP=-1.5:LRA=11`, i.e. **-16 LUFS**), mix a subtle warm harmonic ambient bed (`-28.5 dB`), and by default (Mode 5B) synthesize/place crisp, subtle (`~-20 dB`) UI & mechanistic micro-SFX (`pop`, `click`, `sweep`, `slam`, `chime`) locked directly to visual motion beats.
      - Record exact per-scene audio durations (`durations.json`) and word timestamps (`words.json` / `captions.json`), locking every HyperFrames scene duration, animation beat, and caption beat to them.

4.  **Step 4 — HyperFrames (`https://github.com/heygen-com/hyperframes`) Setup & Battle-Tested Contract Rules (`0` Errors & `0` Warnings):**
      - Verify/install Node 22+, the `hyperframes` CLI (`npm i -g hyperframes`), and a working headless browser binary (`chrome-headless-shell`).
      - **MANDATORY HyperFrames Contract Guardrails:**
          - **Zero external font `<link>` tags in `index.html`:** omit `<link href="https://fonts.googleapis.com/...">` (which causes `net::ERR_CERT_AUTHORITY_INVALID` in sandboxed renders); bundle/resolve `Inter`, `Playfair Display`, `Georgia`, and `JetBrains Mono` locally or let HyperFrames compile CSS `@font-face` / system fonts cleanly.
          - **Root timeline & explicit IDs in `index.html`:** wrap the stage in `<div id="stage" data-composition-id="main" ...>`, give every `.layer` div and `<audio>` an explicit `id`, `class="clip ..."`, `data-composition-id`, `data-width="1080"`, `data-height="1920"`, `data-track-index`, and `data-track-kind="captions"` on the captions host, and register `window.__timelines = window.__timelines || {}; window.__timelines["main"] = gsap.timeline({ paused: true });`.
          - **Sub-composition `#root` scoping:** EVERY sub-composition file (`s1.html`–`sN.html`, `chrome.html`, `captions.html`) MUST use `<div id="root" data-composition-id="<id>" data-width="1080" data-height="1920">` inside `<template>` styled via `#root { ... }` — **never** style the sub-composition root by class name (`subcomposition_root_styled_by_class`).
          - **Pure GPU Transform Motion (`gsap_non_transform_motion`):** Set static base coordinates (`left`, `top`, `width`) in CSS and animate only GSAP GPU transforms (`x`, `y`, `scale`, `scaleX`, `rotation`) — **never** animate `left`, `top`, or `width` inside GSAP tweens.
          - **Initial Hidden States Outside `tl` (`gsap_timeline_set_initial_hide`):** Author hidden initial states directly in HTML/CSS (`style="opacity:0;"`, SVG `stroke-dasharray` / `stroke-dashoffset` attributes) and run initial positioning via immediate `gsap.set(...)` outside `tl` — **never** pass `{ opacity: 0 }` or `{ strokeDashoffset: ... }` at timeline position `0` inside `tl.set(..., 0)`.
          - **Zero Duplicated `<img src>` per Composition (`duplicate_media_discovery_risk`):** Give reused `<img>` sprite instances distinct asset filenames (e.g., hardlinked `sprite_cell_1.png`, `sprite_cell_2.png`) or SVG `<image>` nodes.
          - **CRAFT Font Floor, Contrast & Ring Rotations:** Keep readable stage card titles `≥ 24–28 px` (avoid `text_below_floor`), explicitly animate child `.title` / `.sub` text to `#FFFFFF` whenever parent cards darken to `#0072B2` or `#B81D24`, mark zoom/pan clipping viewports with `data-layout-allow-overflow="true"`, rotate only outer ring geometry while keeping inner labels at `0°`, and use **hard, blur-free offset shadows** (`box-shadow: 8px 8px 0 #0F2B4C` / `12px 12px 0 #0F2B4C`, never heavy `drop-shadow`) with smooth `0.30–0.35 s` scene cross-fades.

5.  **Step 5 — Validate, Render, Quantitative 2 fps Motion Gate & 12-Frame Visual Audit:**
      - Run `hyperframes check --json` and confirm **`ok: True` with `0` errors AND `0` warnings** across `lint`, `runtime`, `layout`, `craft`, and `audio`, plus `rg -i "nature"` returning zero brand leaks, before rendering.
      - Render deterministically with `hyperframes render -o <filename>.mp4 --fps 30 -q looks`.
      - **MANDATORY Quantitative 2 fps Motion Audit (Body-Only Pixel-Diff Gate):** Extract `fps=2,scale=270:480` frames from the final rendered MP4, crop strictly to the central stage body (excluding top chrome & bottom caption zone, e.g., `arr[38:385]` on `270×480`), compute mean absolute RGB pixel difference across consecutive `0.5 s` steps overall and per scene, and **enforce:**
          - Dead-still `0.5 s` intervals (`mean_diff < 0.20`): **`< 25%`** (target **`< 15%`**).
          - Max consecutive frozen streak: **`≤ 2.0 s`** (target **`≤ 1.5 s`**).
          - If any scene stalls above this gate, add continuous purposeful biological/data/editorial motion to that scene and re-render before delivery.
      - Confirm `ffprobe` streams (`1080×1920`, `30 fps`, H.264 + AAC) AND extract a **12-frame `4×3` contact sheet** spanning every scene of the final rendered MP4 (`ffmpeg` + `view_file`) to visually verify: (a) crisp captions with zero overlap, (b) clean RGBA sprite/cutout edges over light and dark surfaces, (c) readable high-contrast cards, upright ring labels, and 1-to-1 curve/area alignment, and (d) zero clipping or branding leaks before delivering via `google:show_file` or Drive.

## Workflow 6: Minimalist *Nature* Editorial Slide Decks (`.pptx` + PDF + Layered Canva PDF Option)

When the user asks for a **scientific presentation / slide deck** in the *Nature News & Views* style:

1.  **Configurable Deck Parameters (Clarify via Interactive Clickable Options When Unspecified):**
      - **Detail Level & Slide Count:**
          - *Executive / Outreach:* 6–8 slides, concise visual synthesis, minimal jargon.
          - *Seminar / Class:* 10–12 slides, balanced didactic explanations and key data.
          - *Technical / International Conference:* 12–16 slides, full methodological rigor, exact metrics, controls, and speaker notes.
      - **Language & Register:** Plain/outreach vs. technical/academic, in English or Portuguese as requested.
      - **Figures & Charts Mode (User-Selectable):**
          - *Mix (Recommended):* Multiple palette-adapted manuscript figures (white background softly tinted to `#F5F2EB`, 100% uncropped) + seamless text-free *Nature News & Views* conceptual illustrations + custom **600 DPI *Nature* `matplotlib` charts** (dumbbell/lollipop, progressive ablation bars, rigor-control bars — replacing generic PowerPoint charts).
          - *Adapted Figures Only:* Palette-recolored empirical figures from the manuscript + custom 600 DPI *Nature* charts and booktabs tables.
          - *Conceptual Only:* Custom *Nature News & Views* organic diagrams and clean visual spreads without dense statistical plots.
          - *Original Figures Intact:* Unmodified manuscript figures placed cleanly onto the warm-cream `#F5F2EB` editorial layout.
2.  **Minimalist *Nature* Magazine Design System (ZERO Boxed Cards, ZERO Generic Bullet Lists):**
      - **Canvas & Bookends:** Widescreen 16:9 (`13.333 × 7.5 in`), warm archival cream (`#F5F2EB`) interior slides with dark archival navy (`#0F2B4C`) cover (full-bleed illustration with soft left gradient scrim), section dividers, closing takeaways, and final references bookend.
      - **Zero rounded beige cards or heavy borders:** Structure every interior slide with thin warm hairline rules (`#C8C2B4`, `0.6–0.75 pt`), crisp `2.5–3 pt` vertical/top accent bars (Deep Crimson `#B81D24`, Ocean Blue `#0072B2`, Deep Navy `#0F2B4C`), academic **booktabs tables** (heavy top/bottom navy rules, thin horizontal hairlines, zero vertical gridlines), and generous cream whitespace.
      - **Zero generic bullet lists:** Replace bullets with numbered editorial blocks (`01`, `02`, `03`), left-accented layer strips, hairline-separated contrast columns, and oversized `Georgia` serif hero stats.
      - **Refined Editorial Typography:** `Georgia` bold for single-line display titles & hero metrics + `Arial` clean neo-grotesque for kickers, body, labels, and footers (minimum `10.5 pt` footer on `13.333 in` canvas; strip all default PowerPoint shadows).
      - **Seamless Unboxed Illustrations:** Feather the outer 6% edge of generated cream illustrations and softly pull near-background pixels to exact `#F5F2EB` so artwork floats directly on the archival paper with zero rectangular cutouts.
3.  **Validation, Delivery & Post-Generation Canva PDF Option:**
      - Call `ensure_notes_master_id_lst(prs)` before `prs.save()` (Keynote compatibility), validate with `validate_pptx.py` (**0 errors**, grounded speaker notes with `Sources:` line), visually inspect the contact sheet and dense slides via `render_deck.py` + `view_file`, and deliver **both** the editable `.pptx` and presentation-ready `.pdf` via `google:show_file`.
      - **Always offer post-delivery:** whether the user wants a **layered editable `.pdf` for Canva** built from the PNG reference by isolating every icon and mini-icon into high-DPI PNG layers via **Workflow 2**.

## Workflow 7: Posters & Full-Article 1-Page Visual Literature Briefings — Hybrid HTML + Organic Infographic Sheet

When the user asks for a **poster** or **1-page full-article visual briefing / literature summary**:

1.  **PNG-First Reference & Strict 1-Page Sheet Contract:**
      - Always establish the *Nature*-style visual sheet on warm archival cream (`#F5F2EB` / `#F7F2EC`) in **1 page** first (via PNG generation when available or clean high-DPI sheet render) so the authentic *Nature News & Views* editorial look is preserved with zero page overflow.
      - For **non-editable 1-page briefings**, deliver strictly 1 page print-ready `.pdf` (no Canva editability prompt needed).
      - For **editable posters / editable versions in `.pdf` for Canva**, **ALWAYS** generate/use the *Nature* PNG reference first, then isolate **100% of icons and mini-icons** into high-DPI transparent PNGs and assemble the layered **`.pdf`** for Canva via **Workflow 2**.

2.  **Exact 4-Band Hybrid Sheet Architecture (Top to Bottom — No KPI Strip):**
      - **Band 1 — Editorial HTML Header:** Bold editorial serif title (`Georgia` / `Liberation Serif`), authors, affiliations, uppercase Crimson kicker and clickable DOI. Typography and rules are live HTML text, not baked into the artwork. Do **not** include a numeric KPI strip.
      - **Band 2 — Single Integrated 3:4 Organic Centerpiece:** ONE generated infographic in **3:4 portrait** on warm cream (`#F5F2EB`) that carries the whole article: continuous arrows linking cause → mechanism → outcome, numbered highlight callouts, small icons, **charts integrated inside the artwork** (not a separate panel band), and methodological limits expressed as icons/labels rather than gray boxes. Rules:
          - **MANDATORY auto-crop:** generated art usually arrives with 25%–40% empty cream and a redundant title baked in — detect the content bounding box, crop the empty margins and the duplicated title, leaving ~15 px breathing room.
          - **Seamless fusion:** composite the piece with `mix-blend-mode: multiply` over the same `#F5F2EB` paper so edges disappear and the artwork floats without a rectangular frame.
          - **Placement:** centered at ~136–150 mm width on A4 (preserving true 3:4), zero empty lateral borders.
      - **Band 3 — Editorial 2-Column Summary (original synthesis):** a complete 2-column synthesis covering **every point of the abstract** in the skill's own words. **Never reproduce copyrighted abstract text verbatim** unless the user supplies that text and explicitly requests it. Keep species, genes, statistics and *p*-values exact and italicized.
      - **Band 4 — Provenance Footer:** full citation, PMCID/DOI, and an explicit data-verification line (sources checked, zero fabricated values), on a bottom hairline.

3.  **Mandatory Visual Audit (1 Page, 93–97% Fill, Zero Dead Space):**
      - Confirm exactly **1 A4 page** at **~93%–97% vertical fill**: no empty band between header and artwork, no lateral cream gaps around the 3:4 centerpiece, no stretched vertical gaps in the 2-column block, and no clipped or overlapping text.
      - Verify the paraphrased summary covers all abstract points and that every number, gene and *p*-value matches the source.

## Visual Reference Library (`references/`)

  - `references/References Nature/` (11 curated editorial plates): Real *Nature News & Views* and *Nature Graphics* reference figures demonstrating spotlight bars, warm-cream print mode, proportional stacks, nested streamgraphs, quadrant bubbles, log bubble timelines, developmental phase bands, and confidence-band trajectories.
  - `references/Skill generated examples/` (Unified showcase generated from Prates-Syed et al., *Vaccines* 2021, 9(12), 1409; `doi:10.3390/vaccines9121409`):
      - `vlp_covid19_graphical_abstract.png` — W1 Mode 1A 3-panel organic Integrative Graphical Abstract (`a–c`).
      - `vlp_covid19_sec1_immunology_classification.png` — W1 Mode 1B Section 1 Conceptual Illustration (VLP adaptive immunity & structural taxonomy).
      - `vlp_covid19_sec2_4_vocs_vlp_platforms.png` — W1 Mode 1B Sections 2–4 Conceptual Illustration (Spike conformational states, VOC mutations, S2P lock & eVLP/neVLP candidates).
      - `vlp_covid19_review_suite.pdf` — W1 Mode 1B 3-page compiled Review Illustration Suite PDF pairing all 3 figures with publication-ready captions (`Figure 1`–`Figure 3`).
      - `vlp_covid19_explainer_9x16.mp4` — W5 Mode 5B 9:16 Dynamic UI-Kinetic Mechanistic Explainer Video (`1080×1920 @ 30 fps`, 6 scenes, `1.0×` EN narration, micro-SFX, transparent RGBA sprites, ALL-CAPS bordered captions).
      - `vlp_covid19_briefing_poster.pdf` — W7 1-page hybrid 4-band Visual Literature Briefing / Poster PDF on warm archival cream (`#F5F2EB`).

## Visual Verification Checklist

  - [ ] Checked environment capability when importing the skill or a repo/link: tried the raw GitHub URL, then the jsDelivr mirror; if neither loaded, stated one line that the embedded specification is active and continued — never framing repository access as a blocker.
  - [ ] Presented all clarifying/definition questions using **interactive clickable options** whenever supported by the interface (or ultra-short 1-keystroke coded options with a marked default in plain chat).
  - [ ] Asked the mandatory first-interaction editability question (E1 non-editable only [Recommended] vs. E2 *Nature*-style PNG first + Canva-ready layered `.pdf`) before generating any static figure, poster, or carousel when unspecified (and skipped when editability was already specified).
  - [ ] **VERY IMPORTANT:** Whenever the user asked to make any **poster, slide, carousel, video, briefing, or graphical abstract** editable for Canva, **generated/locked the *Nature*-style PNG first**, **isolated 100% of icons and mini-icons into high-DPI transparent PNGs** (continuous soft alpha + background de-fringing + 4× Lanczos / 600 DPI; **never** blotchy K-means auto-tracing and **never** replacing approved PNG art with crude redraws), and **layered them into an editable `.pdf`** for Canva (without defaulting to `.pptx`).
  - [ ] Asked the W3 chart-choice question (candidate sheet *(Recommended)* vs. a `C1–C9` code named directly) when the user had not already supplied a chart idiom.
  - [ ] Chart candidate sheets were rendered from the real table at 300 DPI (4–6 panels, `2×3`), with zero fabricated data and the best fit marked `(Recommended)`.
  - [ ] Every W3 delivery included the chart **plus runnable Python and R snippets with the data embedded inline**, both faithful to the rendered figure and executable as pasted.
  - [ ] Offered 2–3 alternative idioms for the same data after delivery, regenerating without repeating the intake.
  - [ ] New Graphical Abstracts default to organic *Nature News & Views* scientific illustrations (no boxed cards, no watermark) and **no brand/credit appears on or inside any deliverable** — no stamp on artwork, no logo, no overlay on video frames, slides, carousels, posters or briefings; editorial framing stays in a separate band and never spells the journal name.
  - [ ] Book/chapter/review multi-section suites (`Mode 1B`): asked the compact clickable round (scope: section illustrations / graphical abstract / both [Recommended]; plus existing-figures treatment only when a published PDF has figures) and generated directly; maintained identical palette, surface, typography, and biological iconography across all figures; delivered high-res PNGs + publication-ready figure captions + compiled review `.pdf` (or `.zip`), with `E2` layered Canva `.pdf` via Workflow 2 when requested.
  - [ ] Outreach carousels use `4:5` portrait, warm cream (`#F5F2EB`), unified 6-slide narrative arc, crisp local-language accents, and a ready-to-paste companion caption.
  - [ ] Animated explainer videos (`9:16` Shorts or `16:9` long-form): ran the **pre-script clickable checklist** (defaulting to **Mode 5B Dynamic UI-Kinetic Mechanistic Editorial at `1.0×` natural pace** across ~6–8 brisk scenes with illustration-first 70–85% living stages, transparent border flood-fill de-fringed single-subject RGBA sprites verified over `#0F2B4C`, continuous purposeful biological/data/editorial motion, short 2–4 word ALL-CAPS bordered lower-safe captions, and `Mode 5A Classic Cream at 0.95×` optional; format, language, tone, `@handle`, author photo/cutout, journal header, CTA scene) and got script approval first; kept **Scene 1 fully composed at `t = 0`**, **continuous purposeful motion (no dead-still stalls > 2 s, no meaningless jitter)**, **always-animated charts & `<clipPath>` shaded curves**, and `0.30–0.35 s` scene cross-fades; followed **all HyperFrames contract guardrails** (zero external Google Fonts `<link>` tags, `window.__timelines["main"]`, explicit IDs, `#root` scoping inside every sub-composition `<template>`, pure GPU `x/y/scale/rotation` motion, initial hidden states in HTML/CSS + `gsap.set` outside `tl`, distinct `<img>` sprite filenames per composition, CRAFT `≥24–28 px` titles, white active-card text contrast, outer-ring-only rotation, hard blur-free offset shadows, persistent checkbox fills, connected-component alpha cleanup on presenter cutouts); confirmed `hyperframes check --json` **`0` errors & `0` warnings** and zero brand leaks; passed the **mandatory 2 fps body-only pixel-diff motion gate** (`< 25%` dead-still intervals, `≤ 2.0 s` max frozen streak); and visually audited a **12-frame `4×3` contact sheet** from the final rendered MP4 before delivery.
  - [ ] Minimalist *Nature* slide decks use zero rounded beige boxes and zero generic bullets, hairline magazine grids, `Georgia` + `Arial`, custom 600 DPI *Nature* charts, seamlessly blended illustrations, 0 validation errors, `.pptx` + `.pdf` delivery, and a post-delivery Canva `.pdf` layering option.
  - [ ] Posters & 1-page visual literature briefings follow the hybrid 4-band layout: live HTML masthead (no KPI strip) → single auto-cropped 3:4 organic infographic fused with `mix-blend-mode: multiply` → 2-column **original synthesis** of the abstract → provenance footer with full citation, PMCID/DOI and data verification.
  - [ ] **1 page at 93–97% fill, zero dead space:** verified no empty band under the header, no lateral cream gaps around the 3:4 centerpiece, no stretched gaps in the 2-column block, and no verbatim copyrighted abstract text (unless the user supplied it and asked for it).
  - [ ] Palette uses Deep Nature Crimson (`#B81D24` / `#9E0F14` closing) + Sky-to-Navy Blue (`#4BA1D4` → `#0072B2` → `#0F2B4C`) + cool greys, plus warm gold/ochre `#D4A359` (stroke `#8C6426`) only for molecular tags/seals/arcs in mechanistic schematics — no orange unless requested.
  - [ ] Species names, gene symbols, and *P*-values are italicized cleanly, with zero overlapping labels.
