# Aesthetic Science: Editorial AI Skills for Nature and Science Styles

[![Live Interactive Guide](https://img.shields.io/badge/Live_Guide-wapsyed.github.io-B81D24?style=flat-square)](https://wapsyed.github.io/aesthetic-science/)
[![Interactive Chart Gallery](https://img.shields.io/badge/Chart_Gallery-18_Python_%26_R-0072B2?style=flat-square)](https://wapsyed.github.io/aesthetic-science/charts.html)
[![Vector PDF](https://img.shields.io/badge/Booklet-4--Page_Pure--Vector_PDF-0F2B4C?style=flat-square)](https://wapsyed.github.io/aesthetic-science/assets/Nature_News_and_Views_Design_System.pdf)

An editorial scientific design system and installable AI Agent Skill suite with two strictly separated styles: **Nature News and Views (S1)** and **Science (AAAS) (S2)**. Each style has its own skill file, reference plates, generated examples, palettes, typography, and workflow rules. Never mix the two styles in one deliverable.

**Live Guide and Chart Gallery:** [https://wapsyed.github.io/aesthetic-science/](https://wapsyed.github.io/aesthetic-science/) · [Chart Gallery](https://wapsyed.github.io/aesthetic-science/charts.html)

---

## Two Independent Styles

| Style | Skill file | Core visual system | Reference plates | Examples |
| :--- | :--- | :--- | :---: | :---: |
| **Nature News & Views (S1)** | [`styles/nature/SKILL.md`](styles/nature/SKILL.md) | Organic airbrush illustrations, Deep Crimson and Sky-to-Navy Blue, pure white or warm cream surfaces, Inter/Playfair/JetBrains Mono | 11 | 14 |
| **Science (AAAS) (S2)** | [`styles/science/SKILL.md`](styles/science/SKILL.md) | Pure white open canvas, thick black top anchor bar, solid black numbered badges, dotted grey dividers, condensed sans typography (Barlow Condensed), Burnt Orange/Amber and Steel Blue/Cyan palette | 12 | 10 |

The root [`SKILL.md`](SKILL.md) is a short router. It asks the user to choose Nature or Science first, then loads only that style's skill file and references.

---

## How Style Selection Works

1. The prompt or root skill loads both style packs from the repository: both style skill files, reference plates, and examples.
2. On the first interaction, the AI asks the user to choose **Nature** or **Science** with clickable options. If the user already named a style, the question is skipped.
3. Only the chosen style's skill file, palettes, typography, reference plates, examples, and workflow rules are applied.
4. If the user asks to switch styles mid-conversation, the AI reloads the other style skill and restarts its workflow questions from a clean state. Styles are never blended.

---

## Built-In Workflows (W1-W8)

Each style skill defines its own visual rules for these workflows:

| Code | Workflow |
| :--- | :--- |
| **`W1`** | Scientific illustrations, graphical abstracts (Mode 1A), and multi-section review illustration suites (Mode 1B) |
| **`W2`** | PNG-first editable conversion for Canva: isolated 600 DPI icons and mini-icons stacked into a layered `.pdf` |
| **`W3`** | Statistical data charts with candidate sheet, 600 DPI output, and runnable Python and R code |
| **`W4`** | 4:5 outreach carousels for Instagram and LinkedIn, with optional bilingual EN/PT copy and HD PNG ZIP |
| **`W5`** | Animated scientific explainer videos (9:16 and 16:9) with bilingual verbatim captions |
| **`W6`** | Minimalist editorial slide decks (.pptx + PDF) |
| **`W7`** | 1-page A4 visual literature briefings and posters |
| **`W8`** | Interactive scientific scrollytelling web pages (self-contained `.html`) |

Both style skills also include mandatory cross-workflow passes: humanized prose, visual polish audit, deterministic layout collision auditing (for `G2` and `W3`), and adaptive pre-generation interviews.

---

## Generation Engines (`G1` vs. `G2`) & Scientific Publisher AI Policies (2026)

Every figure-bearing workflow (`W1`, `W4`, `W5`, `W6`, `W7`, `W8`) lets you choose the generation engine up front:

- **`G1` — Generative AI (e.g., NanoBanana):** fast, painterly organic anatomy and editorial scenes.
- **`G2` — Code-Only Python Hybrid (`Matplotlib` + `NumPy` 3D SDF/AO):** deterministic, reproducible, zero-overlap audited figures exporting 300 DPI PNG + hybrid PDF with editable TrueType vector text (`pdf.fonttype=42`).
- **`G3` — Mixed Hybrid:** Python code for schematics, pathways, and molecular zooms + Generative AI for complex organic scenes.

**The key publication rule:** even if you export a NanoBanana image as PNG, isolate individual elements, or edit labels later in Canva or Illustrator, the illustration's pixels were still created by generative AI. For scientific journals, the deciding factor is **not the file format or post-processing** — it is the **visual origin of the elements**.

### Publisher Policies for Conceptual Figures (2026)

| Publisher / Journal | Conceptual AI illustrations (e.g., NanoBanana) | Graphical Abstract with general-purpose AI | Core requirement |
| :--- | :--- | :--- | :--- |
| **Science (AAAS)** | Prohibited by default without prior editor permission | Prohibited without permission | Explicit editorial approval, case by case |
| **Nature Portfolio (Springer Nature)** | Restricted: opaque visuals without verifiable sources/data are not allowed | Restricted under the same verifiability rule | Only accepts visual content tied to inspectable, attributable inputs |
| **Elsevier & Cell Press** | Permitted for explanatory schematics | Not permitted with general-purpose generative AI | Mandatory disclosure in the caption (tool + version) and in the AI statement section |
| **Wiley, PLOS & Taylor & Francis** | Permitted for conceptual diagrams and schematics | Permitted with disclosure (verify specific journal) | Author verification + disclosure in caption or designated section |

> **Absolute rule across all publishers:** using generative AI to create or alter **primary data images** (microscopy, Western blots, gels, clinical scans, or experimental photos) is strictly prohibited. Omitting AI disclosure when a journal requires it can be treated as a research integrity breach and lead to rejection.

### Why the Python Code Version (`G2`) Can Go Into the Paper

When a figure is rendered 100% by code (Python with `Matplotlib` + `NumPy`), there are **zero diffusion-generated pixels** in the final file. Every shape, coordinate, color, and label comes from a deterministic, reproducible script controlled by the author. In practice, that gives you three direct advantages for publication:

1. **Avoids "AI-generated image" blocks:** with no AI-generated pixels in the exported graphic, it does not trigger the image bans at *Science*, *Nature Portfolio*, or the Elsevier/Cell Press ban on general-purpose AI graphical abstracts. *(If an LLM helped write the Python script, follow the journal's disclosure rule for AI-assisted writing/code and keep the script archived for reproducibility.)*
2. **Fast peer-review revisions:** when reviewers ask to rename a label, remove a structure, or adjust the palette, you tweak a few lines of code or edit the live vector text in Illustrator, Inkscape, or Canva instead of regenerating the entire figure.
3. **Zero structural hallucination:** no organelle, membrane, or arrow appears "invented" by a diffusion model outside your control.

### Practical Guidance for Researchers

- **Use NanoBanana (`G1`, generative AI)** for visual brainstorming, internal lab meetings, lectures, congress slides, science outreach, and social media posts — anywhere rapid visual impact matters and journal editorial restrictions do not apply.
- **Use Python Code (`G2`, deterministic hybrid) + vector/Canva finishing** for figures destined for the **manuscript or graphical abstract**: the deliverable is born compliant with journal policies, auditable, reproducible, and easy to revise during peer review.

### Side-by-Side Benchmark Examples (*Escherichia coli* Cutaway, `G1` vs. `G2`)

Both comparison sheets render the exact same brief — longitudinal cutaway of *Escherichia coli* and curved cell envelope detail — side by side with NanoBanana 3 (`1024 × 1024 px` raster, ~10–20 s cloud GPU) vs. Python Hybrid (`2400 × 2400 px`, 300 DPI + PDF with editable vector text, `PASS (0 overlaps)`):

| Style | Preview | Spec | Download |
| :--- | :---: | :--- | :--- |
| **Nature News & Views (S1)** | ![Nature G1 vs G2 comparison](assets/examples/nature/g1_vs_g2_bacteria_comparison_nature.jpg) | `4.89 s` local CPU · 300 DPI PNG + vector-text PDF | [`G1_vs_G2_bacteria_comparison_nature_en.pdf`](references/Skill%20generated%20examples/Nature/G1_vs_G2_bacteria_comparison_nature_en.pdf) |
| **Science (AAAS) (S2)** | ![Science G1 vs G2 comparison](assets/examples/science/g1_vs_g2_bacteria_comparison_science.jpg) | `3.96 s` local CPU · 300 DPI PNG + vector-text PDF | [`G1_vs_G2_bacteria_comparison_science_en.pdf`](references/Skill%20generated%20examples/Science/G1_vs_G2_bacteria_comparison_science_en.pdf) |

---

## Nature Skill-Generated Examples (`references/Skill generated examples/Nature/`)

| Workflow | Deliverable | File |
| :--- | :--- | :--- |
| **`W1A`** | VLP Graphical Abstract, 3 panels (PNG) + Citation PDF | [`W1_VLP_GraphicalAbstract_L1_S1_P2.png`](references/Skill%20generated%20examples/Nature/W1_VLP_GraphicalAbstract_L1_S1_P2.png) · [`Citation PDF`](references/Skill%20generated%20examples/Nature/W1_VLP_GraphicalAbstract_L1_S1_P2_Citation.pdf) |
| **`W1B`** | Review Illustration Suite (3 figures + captions, PDF) | [`vlp_covid19_review_suite.pdf`](references/Skill%20generated%20examples/Nature/vlp_covid19_review_suite.pdf) |
| **`W1B`** | Section 1 Conceptual Illustration (PNG) | [`vlp_covid19_sec1_immunology_classification.png`](references/Skill%20generated%20examples/Nature/vlp_covid19_sec1_immunology_classification.png) |
| **`W1B`** | Sections 2 to 4 Conceptual Illustration (PNG) | [`vlp_covid19_sec2_4_vocs_vlp_platforms.png`](references/Skill%20generated%20examples/Nature/vlp_covid19_sec2_4_vocs_vlp_platforms.png) |
| **`W3`** | VLP Efficacy Chart, Nature S1 (PDF + 600 DPI forest PNG + candidate sheet) | [`W3_VLP_Efficacy_Chart_Nature_S1.pdf`](references/Skill%20generated%20examples/Nature/W3_VLP_Efficacy_Chart_Nature_S1.pdf) · [`Forest PNG`](references/Skill%20generated%20examples/Nature/W3_Efficacy_Forest_S1_600DPI.png) · [`Candidate Sheet`](references/Skill%20generated%20examples/Nature/W3_Chart_Candidate_Sheet_300DPI.png) |
| **`W4`** | 4:5 Outreach Carousel, Mode 4A, bilingual EN/PT, 6 slides (PDF) | [`W4_VLP_Carousel_Mode4A_Bilingual_6Slides.pdf`](references/Skill%20generated%20examples/Nature/W4_VLP_Carousel_Mode4A_Bilingual_6Slides.pdf) |
| **`W5`** | 9:16 Explainer Video, Mode 5C, English narration + PT-BR sub-captions (MP4) | [`W5_VLP_COVID19_Mode5C_EN_SubPTBR_9x16.mp4`](references/Skill%20generated%20examples/Nature/W5_VLP_COVID19_Mode5C_EN_SubPTBR_9x16.mp4) |
| **`W6`** | Nature Slide Deck, 10 slides (PDF + editable PPTX) | [`W6_VLP_Slides_Nature_S1.pdf`](references/Skill%20generated%20examples/Nature/W6_VLP_Slides_Nature_S1.pdf) · [`PPTX`](references/Skill%20generated%20examples/Nature/W6_VLP_Slides_Nature_S1_v2.pptx) |
| **`W7`** | 1-Page Literature Briefing Poster v2, A4 (PDF) | [`W7_VLP_Poster_Nature_S1_v2_A4.pdf`](references/Skill%20generated%20examples/Nature/W7_VLP_Poster_Nature_S1_v2_A4.pdf) |
| **`W8`** | Interactive Scrollytelling Visual Essay (scroll-craft, HTML, EN/PT) | [`W8_VLP_Scrollytelling_Nature_S1_v4.html`](references/Skill%20generated%20examples/Nature/W8_VLP_Scrollytelling_Nature_S1_v4.html) |

---

## Science Skill-Generated Examples (`references/Skill generated examples/Science/`)

| Workflow | Deliverable | File |
| :--- | :--- | :--- |
| **`W1`** | Science Graphical Abstract, 3 numbered stages (JPG) | [`W1_sciencemag_VLP_graphical_abstract.jpg`](references/Skill%20generated%20examples/Science/W1_sciencemag_VLP_graphical_abstract.jpg) |
| **`W2`** | Canva-Editable Layered PDF, Science style | [`W2_sciencemag_VLP_canva_editable.pdf`](references/Skill%20generated%20examples/Science/W2_sciencemag_VLP_canva_editable.pdf) |
| **`W3`** | VLP Efficacy Chart, Science style (PNG, 600 DPI) | [`W3_sciencemag_VLP_efficacy_chart.png`](references/Skill%20generated%20examples/Science/W3_sciencemag_VLP_efficacy_chart.png) |
| **`W4`** | Science 4:5 Outreach Carousel, 6 slides (PDF + HD PNG ZIP) | [`W4_sciencemag_VLP_carousel_EN.pdf`](references/Skill%20generated%20examples/Science/W4_sciencemag_VLP_carousel_EN.pdf) · [`HD PNG ZIP`](references/Skill%20generated%20examples/Science/W4_sciencemag_VLP_carousel_EN_HD_PNGs.zip) |
| **`W5`** | Science 9:16 Explainer Video, EN + PT captions (MP4) | [`W5_sciencemag_VLP_explainer_EN_PT_bespoke_9x16.mp4`](references/Skill%20generated%20examples/Science/W5_sciencemag_VLP_explainer_EN_PT_bespoke_9x16.mp4) |
| **`W6`** | Science Slide Deck, 8 slides (PDF + editable PPTX) | [`W6_sciencemag_VLP_slides.pdf`](references/Skill%20generated%20examples/Science/W6_sciencemag_VLP_slides.pdf) · [`PPTX`](references/Skill%20generated%20examples/Science/W6_sciencemag_VLP_slides.pptx) |
| **`W7`** | Science 1-Page A4 Literature Briefing (PDF) | [`W7_sciencemag_VLP_briefing_A4.pdf`](references/Skill%20generated%20examples/Science/W7_sciencemag_VLP_briefing_A4.pdf) |
| **`W8`** | Science Interactive Scrollytelling Essay (HTML, EN/PT) | [`W8_sciencemag_VLP_scrollytelling_HD.html`](references/Skill%20generated%20examples/Science/W8_sciencemag_VLP_scrollytelling_HD.html) |

---

## Site Style Selectors

The site keeps its layout and brand in both modes. Style-dependent sections have their own local `Nature | Science` selector, default to Nature, keep the chosen state while the page is open, and reset to Nature on reload:

- **Home Real outputs**: switches the preview rail and style labels.
- **Examples**: switches the example gallery, reference plates, and download card.
- **Chart Gallery**: switches palettes, preview typography, surface rules, and Python/R code between Nature and Science. The Science mode uses palettes P1-P7 and pure white only.

---

## Quick Installation

- **Google Gemini Tasks / Antigravity:** copy [`GEMINI_GEM_INSTRUCTIONS.md`](GEMINI_GEM_INSTRUCTIONS.md) or click **Copy prompt** on the [live site](https://wapsyed.github.io/aesthetic-science/). The prompt downloads both style packs from GitHub and asks which style to use before any workflow decision.
- **OpenCode / Claude Code / Codex:** clone this repository into your agent's skills directory:
  ```bash
  git clone https://github.com/wapsyed/aesthetic-science.git ~/.agents/skills/aesthetic-science
  ```
  The root `SKILL.md` routes to Nature or Science after the style choice.
- **Offline bundles:** each zip is self-contained for one style:
  - [Nature skill bundle](https://wapsyed.github.io/aesthetic-science/assets/nature-news-and-views-style-skill.zip) (`nature-news-and-views-style-skill.zip`)
  - [Science skill bundle](https://wapsyed.github.io/aesthetic-science/assets/aesthetic-science-science-skill.zip) (`aesthetic-science-science-skill.zip`)
  Each bundle carries the style skill as `SKILL.md`, its references, its examples, a style manifest, and the prompt. MP4 videos stay linked from the manifest and GitHub.

---

## Repository Contents

- [`SKILL.md`](SKILL.md): root style router
- [`styles/nature/SKILL.md`](styles/nature/SKILL.md): full Nature News and Views skill
- [`styles/science/SKILL.md`](styles/science/SKILL.md): full Science (AAAS) skill
- [`GEMINI_GEM_INSTRUCTIONS.md`](GEMINI_GEM_INSTRUCTIONS.md): style-routing prompt that loads both packs and asks the style first
- [`references/References Nature/`](references/References%20Nature/): 11 curated Nature editorial reference plates
- [`references/References Science/`](references/References%20Science/): 12 Science Graphics reference plates
- [`references/Skill generated examples/Nature/`](references/Skill%20generated%20examples/Nature/): Nature showcase outputs
- [`references/Skill generated examples/Science/`](references/Skill%20generated%20examples/Science/): Science showcase outputs
- [`references/MANIFEST.md`](references/MANIFEST.md) and [`references/MANIFEST.json`](references/MANIFEST.json): direct raw and mirror links separated by style
- [`index.html`](index.html): interactive guide with home, style-aware examples, and local style selectors
- [`charts.html`](charts.html): 18-chart gallery with local Nature and Science modes
- [`assets/charts/r-previews-science.js`](assets/charts/r-previews-science.js): Science typography previews for the chart gallery
- [`assets/Nature_News_and_Views_Design_System.pdf`](assets/Nature_News_and_Views_Design_System.pdf): 4-page pure-vector Nature manual
- [`assets/svg/`](assets/svg/) and [`assets/nature-nv-vector-kit.zip`](assets/nature-nv-vector-kit.zip): 9 standalone Nature chart SVGs (C1-C9)
- [`assets/colorbrewer/`](assets/colorbrewer/): archived ColorBrewer generator script and Nature SVG templates (saved in assets, no longer linked from the site)

---

Part of [**wapsyed public projects**](https://wapsyed.github.io/).
