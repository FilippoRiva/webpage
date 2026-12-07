# Politecnico di Milano brand assets

These files were downloaded unchanged from the current official university websites. University marks are not covered by the reveal.js MIT license; follow the university's usage rules and the [release 5.0 brand manual](https://www.polimi.it/fileadmin/user_upload/Il-Politecnico/brand/Politecnico_di_Milano_Brand_manual.pdf).

Only `polimi-horizontal-blue.svg`, used by the presentation, is versioned here. The optional assets described below and downloaded brand manuals may remain locally but are ignored by Git; their official source URLs are retained for reference.

## Full institutional mark — preferred for the defense

| Local file | Use | Original source |
| --- | --- | --- |
| `polimi-horizontal-blue.svg` | Blue Heritage (`#102C53`) on a light background | https://www.polimi.it/_assets/4b51f00386267395f41e0940abbcd656/Images/logo.svg |
| `polimi-horizontal-white.svg` | White on a dark background | https://www.polimi.it/_assets/4b51f00386267395f41e0940abbcd656/Images/logo-light.svg |

Both sources are linked by https://www.polimi.it/ (header and footer). They are genuine vector assets, not traced PNGs. Their nominal 131 × 43 dimensions do not limit rendering resolution.

Keep their aspect ratio (`height: auto`), provide clear space as specified on p. 40 of the manual, and use a descriptive alt attribute. Avoid CSS filters, stretching, shadows, and cropping. An example for a deck at the project root:

```html
<img src="assets/polimi/polimi-horizontal-blue.svg"
     alt="Politecnico di Milano" style="width: 220px; height: auto;">
```

## Department name assets — not complete lockups

| Local file | Dimensions | Original source |
| --- | --- | --- |
| `deib-name-blue-it.png` | 540 × 66 | https://www.deib.polimi.it/assets/img/logo/logo-deib-blu-it.png |
| `deib-name-white-it.png` | 539 × 66 | https://www.deib.polimi.it/assets/img/logo/logo-deib-bianco-it.png |

These transparent PNGs are linked by https://www.deib.polimi.it/ (header and footer). They contain **only the Italian department name**, not the Polimi emblem or a complete approved organizational lockup. They are limited-resolution web assets; do not treat wrapping them in SVG as a vector upgrade.

No public complete DEIB/School vector lockup was located during this search. For that asset, request the approved file from the department/school or `brandidentity@polimi.it`. We can display the affiliation as ordinary slide text in the meantime, separated from the full institutional mark; do not present a hand-rebuilt combination as an official logo.

## Replaced user-supplied files

At the user's request, `full.svg`, `full.png`, and `compressed.jpeg` were removed in favor of the current official downloads. The supplied SVG used `#001940`, which differs from the current Blue Heritage `#102C53`. This color mismatch does not establish that the original file was otherwise inauthentic, but the official current assets avoid the need to alter or recolor it.
