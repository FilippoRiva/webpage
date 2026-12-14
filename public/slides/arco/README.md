# ARCO thesis defense

**ARCO: A Framework for Profiling and Runtime Optimization of Agentic Workflows**

Filippo Riva · Politecnico di Milano

A static Reveal.js 6.0.2 presentation. The repository keeps the runnable deck and
its authored sources, not a checkout of the Reveal.js development environment.

## Run the presentation

From this directory:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000/>. No Node.js, npm install, build step, or bundler is
needed to present. Use a local HTTP server rather than opening `index.html` as a
`file://` URL, especially for presenter notes.

- **Arrow keys / Space:** advance through slides and fragments.
- **S:** open the speaker view; allow the popup if prompted.
- **F:** fullscreen.
- **Esc:** slide overview.
- **`?view=scroll`:** scroll view.

The required JavaScript and CSS are bundled locally. The theme currently requests
Manrope from Google Fonts; if unavailable, the browser falls back to Arial.

## Export to PDF

With the local server running, open <http://localhost:8000/?print-pdf> in
Chromium or Chrome and choose **Print → Save as PDF**. Enable **Background
graphics** and turn off browser headers and footers. The deck exports each
slide in a single page with its reveals shown.

For a file URL, put the query directly after `index.html` as
`index.html?print-pdf`. A slash after the filename breaks relative asset paths.

## What is tracked

- `index.html`: slide content, native animations and full speaker notes.
- `dist/reveal.js`, `dist/reveal.css`, `dist/reset.css`: prebuilt Reveal.js runtime.
- `dist/plugin/notes.js`: presenter plugin, including its embedded speaker view.
- `dist/theme/polimi.css`: ready-to-use presentation theme.
- `assets/`: slide artwork and Polimi assets.
- `css/theme/polimi.scss`, `css/theme/polimi/`: editable presentation styles.
- `css/theme/template/`: three small Reveal.js Sass dependencies for that theme.
- `speech.md`, `docs/*.md`: authored speech and slide-writing resources.
- `LICENSE`: the Reveal.js MIT license, retained with its bundled code.

The local `.gitignore` is an allowlist. Upstream sources, React bindings, tests,
other themes/plugins, examples, package files and development dependencies
are deliberately excluded. If adding a new asset or resource, update the
allowlist too.

## Editing the theme

Edit slides and notes directly in `index.html`; no build is needed for HTML
changes. `speech.md` is a separate editable script—there is no automatic sync.
See [Writing slides](docs/writing-slides.md) for the layout conventions.

Only style changes require a compiler. With Node.js available, rebuild the one
tracked theme using Sass directly:

```sh
npx --yes sass@1.98.0 css/theme/polimi.scss dist/theme/polimi.css --style=compressed --no-source-map
```

This optional command downloads/caches Sass on first use; it does not require the
Reveal.js source tree, Vite, or a project-wide dependency installation. Commit the
updated source **and** `dist/theme/polimi.css`, then refresh the browser.

## Attribution

Reveal.js is MIT licensed; see [LICENSE](LICENSE). Politecnico di Milano marks are
subject to the university's usage rules, not the Reveal.js license; see
[asset attribution](assets/polimi/README.md).
