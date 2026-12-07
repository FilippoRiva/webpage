# Writing slides

Add sections inside `.slides` in `index.html`. No slide-specific class is required.

Use the slide markup below as a starting point for new sections in `index.html`.

```html
<section data-auto-animate>
  <h2 class="slide-title">Your title</h2>

  <div class="content">
    <p>Your content.</p>
    <ul>
      <li>First point</li>
      <li>Second point</li>
    </ul>
  </div>

  <span class="footer" data-id="footer-arco">ARCO</span>
  <img class="logo"
       src="assets/polimi/polimi-horizontal-blue.svg#footer"
       alt="Politecnico di Milano" />
</section>
```

The only layout classes are:

- **`slide-title`** — heading at the top left.
- **`content`** — body vertically centered in the area between the heading and footer. Title and footer positions do not depend on content length.
- **`footer`** — ARCO at the bottom left.
- **`logo`** — Polimi at the bottom right.

Keep the footer's `data-id` and the logo's URL identical across slides so Reveal keeps them stationary during Auto-Animate. The `#footer` prevents matching the larger cover logo.

## Manual slide numbers

Set `data-slide-number` on each numbered section in `index.html`:

```html
<section data-auto-animate data-slide-number="7">
  <!-- slide content -->
</section>
```

The native Reveal counter displays that value at the top right. Omit the attribute
(or leave it empty) to hide the number; the cover, contribution banners and closing
slide deliberately have no number. Repeat the same value across Auto-Animate
states that build one logical slide. The objectives use `2` throughout, the
catalogue uses `11`, and policy training uses `12`.

These values are literal labels, not automatically recalculated positions. You
can renumber them directly without changing JavaScript or rebuilding styles.

## Contribution indicator

Add `data-contribution="1"`, `"2"`, or `"3"` to a content section to show a quiet
`01 / 03`, `02 / 03`, or `03 / 03` beside ARCO in the bottom-left footer. This is
independent of the manually assigned slide number:

```html
<section data-auto-animate data-slide-number="7" data-contribution="2">
  <!-- RL integration content -->
</section>
```

The marker is CSS text, not an image, and does not change the footer's layout or
the available content area. Introduction/objectives, contribution banners,
conclusions and the closing slide remain unmarked. Banners retain their existing
top-left contribution indices.

## Content space

Ordinary slides share a **35px outer gutter**, controlled by `--slide-gutter` in
`css/theme/polimi.scss`. The title starts at the top/left gutter; footer branding
uses the same left/right/bottom inset. The number aligns to the right gutter and
the title's vertical centre.

The content region extends from 115px below the top to 84px above the bottom:
**1210 × 521px** on the 1280 × 720 canvas. This allows for the title and a compact
footer (18px ARCO label, 120px Polimi logo), with a small gap around the content.
The editorial title-page layout is separate and unchanged.

## General-purpose columns

`.columns` arranges any number of direct children side by side with equal widths. It adds no typography, labels, backgrounds, or borders. Wrap each column's content in a `div`.

```html
<div class="columns">
  <div>Software<br />Development</div>
  <div>Data<br />Analysis</div>
  <div>Customer<br />Support</div>
</div>
```

Two, three, or four children produce two, three, or four columns. Each child can contain headings, paragraphs, images, or lists. Place `.columns` inside `.content` as usual. For unequal widths, use e.g. `style="flex: 2;"` on a child.

## Section covers

Use `section-cover` for a full-slide divider. Put a plain `h2` inside `.content`—do not add `.slide-title`, since that class pins a heading to the top.

```html
<section class="section-cover" data-auto-animate>
  <div class="content">
    <h2>ARCO Framework</h2>
  </div>

  <span class="footer" data-id="footer-arco">ARCO</span>
  <img class="logo"
       src="assets/polimi/polimi-horizontal-blue.svg#footer"
       alt="Politecnico di Milano" />
</section>
```

The deck has three contribution dividers: `ARCO Framework`, `Runtime Optimization`, and `Experimental Evaluation`. Add `<p class="section-index">01 / 03</p>` before `.content` for a quiet top-left contribution marker, and an optional `<p class="section-subtitle">…</p>` after the heading. Use `02 / 03` and `03 / 03` on the following dividers. Footer and logo positions remain unchanged.

## Editing the context workflow illustration

Edit the inline `svg.workflow-illustration` in `index.html`. Keeping the SVG in the slide lets Reveal sequence its fragments when the deck is opened directly from disk. The heading, footer, and logo are HTML. The slide number comes from `data-slide-number`.

## Editing styles

Edit shared positions, font sizes, and spacing in **`css/theme/polimi.scss`**. The cover's special layout is isolated in **`css/theme/polimi/_cover.scss`**; ordinary slides do not need it.

After editing Sass, rebuild just the theme with the [optional Sass command](../README.md#editing-the-theme). No Reveal.js source checkout or Vite build is required. HTML edits do not require rebuilding.

Native Reveal fragments work normally; add `class="fragment"` to anything you want to reveal on the next advance. No custom animation code is required.

For optional card layouts, use **`.boxes`** and **`.box`**. See [boxes.md](boxes.md) for columns, rows, positioning, dimming, and native Auto-Animate examples.

For editable architecture diagrams and the experimental pipeline, see [diagrams.md](diagrams.md). The framework and RL slides in `index.html` use manual pacing, native Auto-Animate, and synchronized fragments.

For the experimental-section demo, verified outcome values, candidate thesis figures, and drop-in image panels, see [experiments.md](experiments.md). Its layouts are in `css/theme/polimi/_experiments.scss`.
