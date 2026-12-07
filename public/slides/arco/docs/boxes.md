# Boxes

Two layout classes: **`.boxes`** is a wrapping flex container; **`.box`** is a card. Place the container inside `.content` for vertical centering. Each row is horizontally centered automatically, including incomplete rows.

## Basic layout

```html
<div class="content">
  <div class="boxes">
    <div class="box" data-id="box-a">
      <header>First heading</header>
      <div>Short content.</div>
    </div>
    <div class="box" data-id="box-b">
      <header>Second heading</header>
      <div>Short content.</div>
    </div>
    <div class="box" data-id="box-c">
      <header>Third heading</header>
      <div>Short content.</div>
    </div>
  </div>
</div>
```

The default maximum is **3 cards per row**, with equal card widths:

- 1 card: centered.
- 2 cards: centered together.
- 3 cards: a complete row.
- 4 cards: three above, one centered below.
- 5 cards: three above, two centered below.

No empty slots, placement styles, or extra wrappers are needed.

## Change the maximum per row

```html
<div class="boxes" style="--columns: 2;">
  <!-- Three cards produce two above and one centered below. -->
</div>
```

Use `--columns: 2`, `3`, or `4`. This is a **maximum**, not the number currently visible. Keep the same setting across 1 → 2 → 3 animation states if you want card widths to stay constant.

Cards follow HTML order; reorder them to change their positions. The old grid-specific `grid-column` and `grid-row` styles are no longer needed and have no effect in this flex layout.

## Dimming and color

- Add **`.dimmed`** to dim the entire card to 20%, including its background and border.
- Set `style="--box-bg: #e6f6ff;"` to override a card's fill.
- Keep copy short, especially with three rows. Text does not shrink automatically.

## Native animation

1. Put `data-auto-animate` on consecutive sections.
2. Give each repeated **box** the same unique `data-id` across states. Do not give the `.boxes` container a matching ID.
3. Add, remove, or reorder cards. Flexbox centers each row; Reveal animates existing cards into their new positions.
4. Add or remove `.dimmed` on a card in the next state to animate its emphasis.

Use `<header>` and `<div>` inside cards as shown, or ordinary headings, paragraphs, and lists. Reveal automatically matches repeated `h3`, `p`, and `li` elements as well as the card itself. A scoped CSS rule suppresses transforms on matched descendants so each card moves as one unit, without a second translation of its children. Nested color and opacity animations are still allowed; independent Auto-Animate movement inside a card is intentionally disabled. No custom matching code is used.

For a simple reveal within one section, native `class="box fragment"` works, but hidden fragments still reserve their space. Use separate Auto-Animate states when the visible cards should re-center.


## Shared experimental evaluation

The selected research-objectives design uses a **shared bracket**, with both contributions kept fully readable. The full sequence is in the Research Objectives slides in `index.html`.

Place the example's `<svg class="box-bracket">…</svg>` between the first two cards and `experimental-box`. It takes a full flex row, forcing the experimental card onto a new centered row. The SVG joins the contributions and labels the relationship “Evaluated together”; it is not a directional data-flow arrow. Keep the default three-card width for this example; the SVG coordinates assume that width and the theme's 1136px content area.

Do not add `.dimmed` to the contributions in this layout. The experimental card uses `--box-bg: #e6f6ff` for a restrained emphasis change.
