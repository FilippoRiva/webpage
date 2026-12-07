# Framework and RL slides

`index.html` uses three section covers with quiet `01 / 03`, `02 / 03`, and `03 / 03` markers: ARCO Framework, Runtime Optimization, and Experimental Evaluation. The first two contributions contain five conceptual slides aligned with `speech.md`:

1. **ARCO: a common execution layer** — developer responsibilities, shared execution capabilities, and a profiling callout.
2. **ARCO: tools for experimentation** — CLI tools reuse the core; a small dark terminal is only an interface cue.
3. **ARCO: the experimental pipeline** — generation, execution, and analysis, with their commands and output artifacts.
4. **RL policy: objective and learning** — resource/quality objectives, catalogue-defined parameter choices, and offline profile-based learning.
5. **RL integration: runtime interaction** — an external policy returns configuration IDs; ARCO applies them and executes agents.

All five use manual pacing (`autoSlide: 0` in the shared Reveal configuration). The old timed text/image intermediate states are not used.

## Context workflow illustration

Edit the inline `svg.workflow-illustration` in `index.html` and refresh the deck. The [standalone SVG](../assets/diagrams/agentic-workflow.svg) is a static reference. The agent cards use the blue, green, and gold variants of `agent.svg` in `assets/icons/`. The database and outputs link to their own icons in the same folder. Keep its 1136 × 450 viewBox to preserve the placement. Each node has a named group with an editable label and a translation that sets its column center.

The first advance reveals three application examples beneath the title. The next three advances build the full-width diagram in speaking order: Retriever and database, Analyzer and text analysis, then Visualizer and plots. The fifth advance reveals the outer peer link and starts the agent exchange loop with the diagram still at full width. The sixth moves the diagram left and reveals the budget. The seventh reveals the configuration question while the dots keep moving.

The SVG’s `data-transfer-step` values tie each one-shot dot to a Reveal fragment index. `data-transfer-delay` lets the text-analysis and plot transfers start after their respective incoming transfers. The final stage follows the paths in `workflow-peer-links` in both directions. The standalone SVG shows all nodes and links. Reduced-motion mode retains the staged reveals with static arrows.

## Layout

Styles are isolated in `css/theme/polimi/_diagram.scss`, imported by `polimi.scss`.

- `.diagram-layout` places a 384px caption on the left and a 680px diagram on the right, with a 72px gap.
- `.diagram` is a relative-positioned 680 × 440px canvas inside the standard `.content` area.
- `.diagram-group` uses inline `--x`, `--y`, `--w`, and `--h` variables, in slide pixels.
- `.diagram-frame` supplies the border/background. `.diagram-heading` and `.diagram-body` hold text.
- `.diagram-node` and `.diagram-relations` show abstractions and their links; `.diagram-capabilities` groups shared features.
- `.diagram-commands` supplies the dark terminal panel. Only connectors use SVG; labels and commands are HTML.
- `.process` / `.process-stage` provide the full-width horizontal experimental pipeline.

Reveal scales the complete 1280 × 720 slide for mobile and scroll views. Footer and logo use the same markup as other content slides.

## Native reveals

- **Core:** the Workflow, Agent, and Evaluator icon row appears at index 0. The ARCO Core feature band appears at index 1.
- **Pipeline:** generation is initially visible; execution and its arrow share fragment index 0; analysis, its arrow, and the takeaway share index 1.
- **RL policy:** objective is initially visible; index 0 reveals catalogue-defined choices; index 1 reveals offline learning and the training strip. Specific parameter dimensions belong to the experimental campaign, not the general policy definition.
- **RL interaction:** indices 0–3 build the observation, send it, resolve the returned Config ID, and apply the configuration. Index 4 slides the Analyzer into the active position and replays the exchange. The transfer routes are SVG paths in `index.html`. The timing lives in `assets/diagrams/rl-runtime.js`, and the configuration symbol is `assets/icons/configuration.svg`.


Edit copy and speaker notes directly in `index.html`. HTML-only changes need no rebuild. After Sass edits, rebuild the theme with the [optional Sass command](../README.md#editing-the-theme). The full Reveal.js development environment is not needed.
