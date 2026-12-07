# Politecnico di Milano brand notes for the presentation

Current source: [Politecnico di Milano Brand guidelines, release 5.0 — October 2025](https://www.polimi.it/fileadmin/user_upload/Il-Politecnico/brand/Politecnico_di_Milano_Brand_manual.pdf), 184 pages, downloaded from the [official Politecnico website](https://www.polimi.it/fileadmin/user_upload/Il-Politecnico/brand/Politecnico_di_Milano_Brand_manual.pdf).

This supersedes the release 4.0 reference (174 pages). Downloaded PDFs may be kept locally for comparison but are not versioned with the deck. Page references below use the PDF page order because some printed page labels in the manual are inconsistent.

## What changed from release 4.0

- The core primary/secondary/department colors, Manrope/Arial and Frank Ruhl Libre/Georgia typography, and logo construction rules are unchanged.
- The thematic-initiative formats and imagery guidance are reorganized into section 7.1 (pp. 87–110).
- A new section 7.2 (pp. 111–122) expands formats for collaborations and exhibitions. It distinguishes Polimi-owned initiatives (case A: Polimi mark in the header, institutional partner block at the bottom) from shared-ownership initiatives (case B: Polimi alongside other partners in the bottom block). These are event/promotional formats, not a requirement to add a banner to every thesis slide.
- Signage guidance is expanded (pp. 152–155), including external totems and a Material Symbols-based pictogram system. This is distinct from the digital icon guidance, which still specifies outline Unicons (p. 160).
- The presentation guidance remains substantively unchanged, now at pp. 142–146. No redesign of our theme is required solely by the version update.

## What is useful for this deck

- **Core character:** rigorous, contemporary, rational, human, inclusive, and oriented toward research, innovation, and measurable progress. The visual system should feel structured rather than decorative.
- **Primary color:** Blue Heritage — `#102C53` (RGB 16, 44, 83; Pantone 539 C). Use it for institutional backgrounds, headings, rules, and primary UI elements.
- **Neutrals:** white `#FFFFFF`, black `#000000`, and Corporate Gray `#E0DCDC` (RGB 224, 220, 220). White space is important and supports legibility.
- **Secondary colors:** Matte Red `#FF8C8C` (Architecture), Acid Green `#AEDD00` (Design), and Bright Blue `#4DC9FF` (Engineering). For this computer-science/engineering presentation, Bright Blue is the most natural accent. Use secondary colors sparingly and semantically, not as decoration.
- **Department palette (p. 55):** the manual provides blue-derived tertiary colors. DEIB (Electronics, Information and Bioengineering) uses Silicon Green `#8DB9CD`. If we explicitly brand the deck as DEIB, this is the relevant department accent, whereas Bright Blue is the broader engineering-area accent. Using a restrained subset for charts is our design choice, not an official chart-color prescription.
- **Gradients:** same-hue gradients are preferred. Blue Heritage-to-discipline-color gradients are possible for special uses, but should not become the default treatment.
- **Accessibility:** color combinations must maintain WCAG AA-level contrast. In practice: use dark Blue Heritage text on white/light gray, and white text on Blue Heritage; do not put small text directly on bright accent colors unless contrast is checked.
- **Primary typeface:** Manrope, a geometric, modern sans-serif. Use it for titles and body copy. Web/open-document fallback: Arial. The theme therefore uses `Manrope, Arial, sans-serif`.
- **Secondary typeface:** Frank Ruhl Libre, with Georgia as fallback. It is intended for institutional/special occasions; it is not necessary for the core technical deck, but could be useful for a short quotation or a deliberately editorial title.
- **Logo:** the preferred mark is the horizontal emblem + logotype. Preserve its proportions, colors, and clear space; never redraw, outline, stretch, recolor arbitrarily, add effects, or separate the symbol from the logotype. The theme does not embed a logo because the official mark should be supplied as an approved asset by the presentation author.
- **Format language:** the visual concept is built from a circle, a rational grid/structure, variable related forms, and a color system expressing evolution. For slides, this translates well into a consistent grid, aligned columns, circular focal points, and restrained line/rule motifs.
- **Photography and imagery:** prefer authentic, relevant, inclusive images with natural light and clear subjects. Avoid staged-looking, cluttered, overly dark, empty, or extreme-angle imagery. A blue-toned or cool treatment is generally more compatible with the institutional system.

## Presentation-specific guidance (pp. 142–146)

- Follow the manual's color and font rules; use Arial when Manrope is unavailable.
- The manual explicitly says visible grids and circular forms **must not interfere with content legibility** (p. 142). They are not a reason to draw a line through or immediately above every slide's content.
- The institutional examples (p. 143) show dark Blue Heritage covers/section dividers/closing slides alongside white content slides, including a simple text layout and a text-plus-image layout. This is a useful direction for later slide layouts, not a mandated HTML template.
- School and department examples (pp. 144–146) adapt the same visual language using their own colors and approved organizational marks.
- AI-themed promotional imagery (pp. 93–94) favors cool blue organic/abstract technology imagery and avoids robot/android clichés. This guidance applies to thematic-initiative imagery; it does not replace scientific diagrams, application screenshots, or result plots in the defense.

## Implications for this reveal.js theme

`css/theme/polimi.scss` is intentionally a theme rather than a complete slide template. It provides the institutional foundation:

- white canvas with Blue Heritage typography;
- Manrope with Arial fallback;
- Bright Blue as a restrained engineering-oriented accent (for example, blockquote borders); links, controls, and progress use Blue Heritage;
- no automatic slide-top rules, circles, or heading underlines: these were removed after reviewing the test slides;
- restrained progress bar, tables, blockquotes, and code treatment;
- explicit CSS custom properties for the Polimi palette.

The existing thesis example is content-rich and technically clear, but visually dense: many slides use long prose blocks, small annotations, and multiple competing chart elements. The new theme should support a cleaner defense narrative by keeping one main claim per slide, using larger diagrams/charts, and reserving accent colors for meaning (for example, selected model, energy, or quality) rather than applying them everywhere.
