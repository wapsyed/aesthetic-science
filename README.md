# Aesthetic Science · Editorial AI Skills & Multi-Style Visual Design System

[![Live Interactive Guide](https://img.shields.io/badge/Live_Guide-wapsyed.github.io-B81D24?style=flat-square)](https://wapsyed.github.io/aesthetic-science/)
[![Interactive Chart Gallery](https://img.shields.io/badge/Chart_Gallery-18_Python_%26_R-0072B2?style=flat-square)](https://wapsyed.github.io/aesthetic-science/charts.html)
[![Vector PDF](https://img.shields.io/badge/Booklet-4--Page_Pure--Vector_PDF-0F2B4C?style=flat-square)](https://wapsyed.github.io/aesthetic-science/assets/Nature_News_and_Views_Design_System.pdf)

An editorial scientific design system and installable AI Agent Skill suite. It currently ships two editorial styles, **Nature Editorial** and **Science (AAAS)**, with more styles on the way. The repo holds `SKILL.md`, 11 reference plates, real generated examples in both styles (including a full Science AAAS set in `references/Skill generated examples/science/`) and an 18-chart interactive Python/R gallery.

**Live Guide, ColorBrewer & Chart Gallery:** [https://wapsyed.github.io/aesthetic-science/](https://wapsyed.github.io/aesthetic-science/) · [Chart Gallery](https://wapsyed.github.io/aesthetic-science/charts.html)

---

## 8 Built-In Workflows

**Styles available:** Nature (S1) and Science (AAAS) (S2). More styles on the way.

| Code | Workflow | Output & Key Guarantees |
| :--- | :--- | :--- |
| **`W1`** | **Organic Scientific Illustrations & Graphical Abstracts** *(Default)* | Matte airbrush biological art, delicate darker ink outlines, flowing arrows, pure white `#FFFFFF` canvas, zero UI card boxes, zero `©nature` watermarks. Asks on first interaction: `E1` non-editable PNG only *(Recommended)* vs. `E2` Nature-style PNG first + Canva layered editable `.pdf` (every icon & mini-icon isolated in 600 DPI transparent PNG layers). |
| **`W2`** | **PNG-First Editable Conversion for Canva (Isolated 600 DPI PNG Icons + Layered `.pdf`)** | Locks the Nature-style PNG reference first, then isolates **100% of icons and mini-icons** into transparent 600 DPI PNGs (soft alpha matting + background de-fringing + 4× Lanczos) and stacks them bottom-to-top with structural hairlines, 600 DPI charts and live editable text inside an **editable `.pdf`** for Canva. `.pptx` is generated only if explicitly requested. |
| **`W3`** | **Statistical Data Charts (Python & R)** | Asks first: *propose 4–6 chart candidates* rendered from your real table as one `2×3` PNG contact sheet (300 DPI, best fit marked `(Recommended)`) *(Recommended)*, or take a `C1–C9` code directly. Then delivers the 600 DPI chart **plus runnable Python and R snippets with the data embedded inline**, and offers 2–3 alternative idioms afterwards. `E2` adds isolated chart panels/legend markers layered into an editable Canva `.pdf`. |
| **`W4`** | **Scientific Outreach Carousels (`4:5`, Instagram / LinkedIn)** | **Mode 4A Classic Warm Cream** (`#F5F2EB` + `#DFDCCB` + `#B81D24` + 3-step Blue) or **Mode 4B Pure-White Editorial** (`#FFFFFF` graph-paper cover, alternating `#0F2B4C` navy slides with floating white cards, `#9E0F14` crimson CTA closing with optional presenter cutout). 6-slide arc, optional bilingual EN/PT-BR, lossless `2700 × 3375 px` (300 DPI) PNG `.zip`, ready-to-paste caption + hashtags. |
| **`W5`** | **Animated Scientific Explainer Videos (`9:16` ~90–120 s & `16:9`, HTML5/Canvas/SVG + headless Chrome or HyperFrames)** | **Mode 5C (default) — Nature × Kurzgesagt Continuous Biological Cinema:** zero static slides/lists; white graph-paper cover at `t=0` diving into a living world (parallax molecules, synaptic constellations, fluid waves, cosmic pull-back); bespoke transparent Nature PNGs + deterministic canvas 2D/SVG. **Mode 5D — Pure-Visual Editorial Collage × Mechanistic Hybrid (Vox):** zero text cards on stage, tinted archival backgrounds, halftone cutouts, torn cobalt sky, spotlights, trend curves, gears/switches. **Universal captions:** `44px` bold 3–5 word **verbatim** primary + `24px` second-language sub-caption in a top pill, synced to real speech pauses. **Audio:** brisk female narration (Kore/Aoede) with ~0.4 s breaths, 112 BPM synth score + punchy SFX. **Audit:** 3×3 pre-render contact sheet. Mode 5B UI-Kinetic and 5A Cream optional. |
| **`W6`** | **Minimalist *Nature* Editorial Slide Decks (`.pptx` + PDF)** | Widescreen 16:9 archival cream (`#F5F2EB`) interiors + dark navy (`#0F2B4C`) bookends, zero rounded beige boxes & zero generic bullets, pure `#C8C2B4` hairline grids, booktabs tables, `Georgia` + `Arial`, custom 600 DPI `matplotlib` charts, seamlessly feathered illustrations, grounded speaker notes, and post-delivery Canva layered `.pdf` offer (`W2`). |
| **`W7`** | **Posters & Full-Article 1-Page Visual Literature Briefings** | Strictly **1-page portrait A4/Letter sheet** (`E1` print-ready non-editable `.pdf`, or `E2` Nature-style PNG first + layered Canva `.pdf`) on warm cream (`#F5F2EB`) as a **hybrid sheet**: live HTML masthead (serif title, authors, affiliations, crimson kicker, DOI — no KPI strip) → **one integrated `3:4` organic infographic** with arrows, numbered highlights, icons, integrated charts and limits-as-icons (auto-cropped of empty margins and any baked-in title, fused with `mix-blend-mode: multiply`) → **original 2-column synthesis** of the full abstract (no verbatim copyrighted text) → provenance footer with citation, PMCID/DOI and data verification. Audited to **1 page at 93–97% fill, zero dead space**. |
| **`W8`** | **Interactive Scientific Scrollytelling Web Pages (`S1` Nature News & Views OR `S2` Science AAAS Continuous Zoom Cinema)** | Self-contained, mobile-optimized interactive HTML5 scrollytelling page: fixed `100vw × 100dvh` cinema stage, continuous lerped macro↔micro zoom camera, one compact floating text card per beat, live SVG molecular callouts, slide-over interactive Atlas/data drawer, built-in **live bilingual `EN | PT` toggle**, dedicated mobile art direction, and optional `16:9` desktop scroll-simulator video. S1 uses organic Nature airbrush art; S2 uses crisp thin black outlines + Burnt Orange/Amber Science palette. |

---

## Real Skill-Generated Examples (`references/Skill generated examples/`)

| Workflow | Deliverable | File |
| :--- | :--- | :--- |
| **`W1`** | Mode 1A Integrative Graphical Abstract (`a–c`, PNG) | [`vlp_covid19_graphical_abstract.png`](references/Skill%20generated%20examples/vlp_covid19_graphical_abstract.png) |
| **`W1`** | Mode 1B Review Illustration Suite (3 figures + captions, PDF) | [`vlp_covid19_review_suite.pdf`](references/Skill%20generated%20examples/vlp_covid19_review_suite.pdf) |
| **`W1`** | Mode 1B Section 1 Conceptual Illustration (PNG) | [`vlp_covid19_sec1_immunology_classification.png`](references/Skill%20generated%20examples/vlp_covid19_sec1_immunology_classification.png) |
| **`W1`** | Mode 1B Sections 2–4 Conceptual Illustration (PNG) | [`vlp_covid19_sec2_4_vocs_vlp_platforms.png`](references/Skill%20generated%20examples/vlp_covid19_sec2_4_vocs_vlp_platforms.png) |
| **`W5`** | Mode 5B 9:16 Dynamic UI-Kinetic Mechanistic Explainer Video (MP4) | [`vlp_covid19_explainer_9x16.mp4`](references/Skill%20generated%20examples/vlp_covid19_explainer_9x16.mp4) |
| **`W7`** | 1-page Hybrid Visual Literature Briefing / Poster (PDF) | [`vlp_covid19_briefing_poster.pdf`](references/Skill%20generated%20examples/vlp_covid19_briefing_poster.pdf) |
| **`W8`** | S1 *Nature News & Views* Interactive Scrollytelling Page (HTML, EN/PT) | [`vacinas_vlp_scrollable.html`](references/Skill%20generated%20examples/vacinas_vlp_scrollable.html) |
| **`W8`** | S2 *Science* (AAAS) Continuous Zoom Cinema Page (HTML, EN/PT) | [`07_Scrollytelling_VLP_Vaccines_Science_AAAS.html`](references/Skill%20generated%20examples/science/07_Scrollytelling_VLP_Vaccines_Science_AAAS.html) |
| **`W8`** | 16:9 Desktop Scroll Simulator Video (MP4) | [`vacinas_vlp_scrollable_simulador_16x9.mp4`](references/Skill%20generated%20examples/vacinas_vlp_scrollable_simulador_16x9.mp4) |
| **`W1`** (Nature classic) | Organic Graphical Abstract (JPG) | [`1796771021329.jpg`](references/Skill%20generated%20examples/1796771021329.jpg) |
| **`W2 / W3`** (Nature classic) | Regenerated Manuscript Figures, 8 pages at 600 DPI (PDF) | [`Mouse2HumanAllFiguresNatureFinal600dpi.pdf`](references/Skill%20generated%20examples/Mouse2HumanAllFiguresNatureFinal600dpi.pdf) |
| **`W4`** (Nature classic) | 4:5 Outreach Carousel, 6 slides (PDF) | [`FromMicetoHumansCarrosselNatureNewsAndViewsHQ.pdf`](references/Skill%20generated%20examples/FromMicetoHumansCarrosselNatureNewsAndViewsHQ.pdf) |
| **`W5`** (Nature classic) | 9:16 Animated Short Explainer, ~90 s (MP4) | [`From_Mice_to_Humans_Short_90s_Nature_NewsAndViews.mp4`](references/Skill%20generated%20examples/From_Mice_to_Humans_Short_90s_Nature_NewsAndViews.mp4) |
| **`W6`** (Nature classic) | Editorial Slide Deck, 15 slides (PDF) | [`FromMicetoHumansNatureEditorialDeck.pdf`](references/Skill%20generated%20examples/FromMicetoHumansNatureEditorialDeck.pdf) |
| **`W7`** (Nature classic) | 1-Page Visual Literature Briefing, Gabriel et al. 2026 (PDF) | [`infographic_example_gabriel_2026_nature_style.pdf`](references/Skill%20generated%20examples/infographic_example_gabriel_2026_nature_style.pdf) |
| **`W1A`** (Science AAAS) | Graphical Abstract (PDF + preview JPG) | [`01_W1_Graphical_Abstract_Science_AAAS.pdf`](references/Skill%20generated%20examples/science/01_W1_Graphical_Abstract_Science_AAAS.pdf) |
| **`W1B`** (Science AAAS) | Section Illustration Plates: Immunology and VOCs / Platforms (JPG ×2) | [`W1B_Plate1_Immunology_Science_AAAS.jpg`](references/Skill%20generated%20examples/science/W1B_Plate1_Immunology_Science_AAAS.jpg) · [`W1B_Plate2_VOCs_Platforms_Science_AAAS.jpg`](references/Skill%20generated%20examples/science/W1B_Plate2_VOCs_Platforms_Science_AAAS.jpg) |
| **`W2`** (Science AAAS) | Canva-Editable Layered PDF | [`02_W2_Canva_Editable_Layered_Science_AAAS.pdf`](references/Skill%20generated%20examples/science/02_W2_Canva_Editable_Layered_Science_AAAS.pdf) |
| **`W3`** (Science AAAS) | Statistical Charts C1–C6, 600 DPI (PDF + PNG/SVG/Py/R ZIP) | [`03_W3_Statistical_Charts_Science_AAAS_600dpi.pdf`](references/Skill%20generated%20examples/science/03_W3_Statistical_Charts_Science_AAAS_600dpi.pdf) · [`W3_Charts_C1_C6_PNG_SVG_Py_R_Science_AAAS.zip`](references/Skill%20generated%20examples/science/W3_Charts_C1_C6_PNG_SVG_Py_R_Science_AAAS.zip) |
| **`W4`** (Science AAAS) | 4:5 Outreach Carousel, 6 slides (PDF + PNG/PDF ZIP) | [`04_W4_Carousel_4x5_Science_AAAS.pdf`](references/Skill%20generated%20examples/science/04_W4_Carousel_4x5_Science_AAAS.pdf) · [`W4_Carousel_6Slides_PNG_PDF_Science_AAAS.zip`](references/Skill%20generated%20examples/science/W4_Carousel_6Slides_PNG_PDF_Science_AAAS.zip) |
| **`W6`** (Science AAAS) | Editorial Slide Deck, 16:9, 7 slides (PDF + PPTX) | [`05_W6_Slide_Deck_16x9_Science_AAAS.pdf`](references/Skill%20generated%20examples/science/05_W6_Slide_Deck_16x9_Science_AAAS.pdf) · [`05b_W6_Slide_Deck_16x9_Science_AAAS.pptx`](references/Skill%20generated%20examples/science/05b_W6_Slide_Deck_16x9_Science_AAAS.pptx) |
| **`W7`** (Science AAAS) | 1-Page Literature Briefing (PDF + centerpiece JPG) | [`06_W7_OnePage_Literature_Briefing_Science_AAAS.pdf`](references/Skill%20generated%20examples/science/06_W7_OnePage_Literature_Briefing_Science_AAAS.pdf) · [`06b_W7_Vertical_Infographic_Centerpiece_Science_AAAS.jpg`](references/Skill%20generated%20examples/science/06b_W7_Vertical_Infographic_Centerpiece_Science_AAAS.jpg) |

---

## Preferred Editorial Palette (Colorblind-Safe, No Orange)

| Role | Name | HEX |
| :--- | :--- | :--- |
| Primary Focal | Deep Nature Crimson | `#B81D24` / `#961720` |
| 3-Step Blue (1 → 3) | Sky → Ocean → Deep Navy | `#4BA1D4` → `#0072B2` → `#0F2B4C` |
| Tertiary (ncRNAs) | Muted Lavender / Plum | `#AE7EB8` |
| Mechanistic Accent | Warm Gold / Ochre (tags, seals, arcs) | `#D4A359` · stroke `#8C6426` |
| Neutral Baselines | 3-Step Cool Grey | `#DCE2E8` · `#B9C3CE` · `#8A99A8` |
| Surfaces | Pure White / Warm Cream | `#FFFFFF` (manuscripts) · `#F5F2EB` (`W4` carousels, `W5` videos, `W6` decks & `W7` briefings) |
| Structural Ink & Hairlines | Deep Charcoal / Warm Rule | `#1A1A1A` · `#525C68` · `#C8C2B4` |

Evaluate all 8 palettes live across 4 real Python `matplotlib` pure-vector templates (with Deuteranopia / Protanopia / Tritanopia / Grayscale simulation) at the [**Nature ColorBrewer**](https://wapsyed.github.io/aesthetic-science/).

---

## Quick Installation

- **Google Gemini (Zero Download — Recommended):** Copy [`GEMINI_GEM_INSTRUCTIONS.md`](GEMINI_GEM_INSTRUCTIONS.md) (or click **Copy Gemini Gem Prompt** on the [live site](https://wapsyed.github.io/aesthetic-science/)) and paste it once into **Google Gemini Tasks** or **Antigravity** (plain Gemini Chat cannot import the repository, and the prompt makes the AI say so). It loads `SKILL.md`, the 11 *Nature* editorial plates, and the 6 skill-generated examples straight from GitHub — no `.zip` download required — and asks clickable questions, including the PNG-first editability choice (`E1`/`E2`) for `W1–W4` and `W7`.
- **Heads-up on Gemini Tasks:** it needs an agent with repo import + code execution — free in some countries (e.g., US, Canada, Australia, India, Japan, South Korea) and requiring a paid Google AI Pro/Ultra plan elsewhere. **No paid plan?** Install [OpenCode](https://opencode.ai) and clone this repo into its skills folder, or use Antigravity — both work free. Outputs can differ between tools: **Gemini Tasks and Antigravity are the recommended environments** (they import the repo and run the full pipeline).
- **OpenCode / Antigravity / Claude Code / Codex (`SKILL.md`):** Clone this repository directly into your agent's `skills/` directory:
  ```bash
  git clone https://github.com/wapsyed/aesthetic-science.git ~/.agents/skills/nature-news-and-views-style
  ```
- **Offline Skill Bundle:** Download [`nature-news-and-views-style-skill.zip`](https://wapsyed.github.io/aesthetic-science/assets/nature-news-and-views-style-skill.zip) (contains `SKILL.md`, `GEMINI_GEM_INSTRUCTIONS.md`, `README.md`, 11 *Nature* editorial plates, the manifest and the Nature showcase examples; Science AAAS deliverables, MP4 videos and other heavy files stay linked from the manifest and GitHub).
- **Using ChatGPT, Claude, Imagen, or Midjourney without installing a skill:** click **Copy prompt** on the [live site](https://wapsyed.github.io/aesthetic-science/) — the same self-contained prompt works in any AI and names the workflows, so it can produce figures, carousels, animated videos, slide decks, or 1-page briefings.

---

## Repository Contents

- [`SKILL.md`](SKILL.md) — Complete agent skill specification (Workflows 1–8)
- [`GEMINI_GEM_INSTRUCTIONS.md`](GEMINI_GEM_INSTRUCTIONS.md) — Ready-to-paste Gemini prompt with GitHub auto-load, Gemini Tasks/Antigravity requirement, clickable `grill-me` questions and PNG-first editable pipeline
- [`references/References Nature/`](references/References%20Nature/) — 11 curated *Nature News & Views* / *Nature Graphics* editorial reference plates
- [`references/Skill generated examples/`](references/Skill%20generated%20examples/) — Real skill-generated outputs in Nature and Science styles, including the `science/` folder with the full Science AAAS deliverable set (W1A graphical abstract, W1B plates, W2 Canva-friendly layered PDF, W3 charts, W4 carousel, W6 deck, W7 briefing, W8 scrollytelling HTML)
- [`index.html`](index.html) — Interactive 4-tab Visual Guide: Start, ColorBrewer Palettes, Chart Gallery and a Nature × Science style board plus examples showcase
- [`assets/Nature_News_and_Views_Design_System.pdf`](assets/Nature_News_and_Views_Design_System.pdf) — 4-page A4 Landscape **100% pure-vector PDF** (0 raster images — editable in Canva & Illustrator)
- [`assets/svg/`](assets/svg/) & [`assets/nature-nv-vector-kit.zip`](assets/nature-nv-vector-kit.zip) — 9 standalone pure-vector chart SVGs (`C1–C9`)
- [`charts.html`](charts.html) & [`assets/charts/science/`](assets/charts/science/) — Interactive Chart Gallery: 18 charts in **Nature** and **Science (AAAS)** styles (live Style toggle, White / Cream / Ash / Obsidian surfaces, Python & R code) plus static Science SVGs in `assets/science-chart-svgs.zip`
- [`assets/colorbrewer/`](assets/colorbrewer/) — Python `matplotlib` generator script + 4 pure-vector ColorBrewer templates

---

Part of [**wapsyed public projects**](https://wapsyed.github.io/).
