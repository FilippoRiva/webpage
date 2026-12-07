# Experimental section: editable demo

The slides after the Experimental Evaluation divider follow `speech.md`.
The earlier slides are unchanged. The closing slide now uses the standard branding.

## Story and candidate thesis figures

| Slide anchor | Demo visual | Candidate thesis figure |
| --- | --- | --- |
| `study-flexibility-title` | Two tool-use examples, then three inherited sales control strategies | `ch2-sales-workflows.pdf`, `ch2-poc-workflows.pdf` |
| `study-setup-title` | Objectives, planned-sales scope, two datasets (20/12 prompts), four shared difficulty levels, execution environment | No figure needed |
| `study-search-title` | Four steps narrowing the search | `ch4-static-model-energy-quality.pdf`; optionally `ch4-reasoning-energy-quality.pdf` |
| `study-profiles-title` | Benchmark profiles: 18 configs per specialist, from 3 × 3 × 2 settings | `ch4-marginal-agent-difficulty-effects.pdf` |
| `study-profiles-insight-title` | Smaller finding box below the catalogue, joined by a nondirectional line | Same finding, no additional figure |
| `study-training-profiles-title` | Formula and method fade; the Benchmark profiles title and count remain centered | No figure needed |
| `study-training-title` | Add offline simulator to the right of benchmark profiles; training scales 0.3–1.0 | No figure needed |
| `study-training-output-title` | Add nine trained policies on the right, completing the pipeline | No figure needed |
| `study-live-title` | Trained-policies output moves into the comparison with static Gemma; deployment scales below | A simplified training-to-live-evaluation diagram |
| `study-policy-grid-title` | Full-width policy heatmaps; compliance, quality and failure trade-offs | `assets/experiments/arco-policy-heatmaps.svg`, restyled from `ch4-rl-mixed-budget-outcomes.pdf` |
| `study-evaluator-title` | Centered 189 / 191 finding; training-profile implication revealed on click | `ch4-rl-agent-error-evaluator-quality.pdf` |
| `study-conclusions-title` | Three concise findings and a future-work panel, led by reliable evaluation and failure-aware training | No figure needed |

These are candidate replacements, not required additional slides. The four search
steps are intentionally compressed into one slide for the 15-minute talk.

The catalogue and training form five consecutive native Auto-Animate states,
without a separate group ID so neighboring slides retain their native handoffs.
Explanations appear below the main box; process arrows
run left to right. The finding disappears before training starts. The shared
`.boxes--connected` component supports `--columns: 3`, keeping the profile and
simulator cards the same size when the policy-output card is added. The changing
catalogue card uses `.box--independent`: its empty `.box-surface` and text animate
separately. The Benchmark profiles title and configuration count keep the same
tags and `data-id` values in every state; the formula and profiling-method labels
fade to zero opacity during the handoff instead of being abruptly removed.
The trained-policies output likewise uses an independent frame and persistent
label (`catalogue-policies-box`, `catalogue-policies-label`) so it moves into the
left side of the live comparison, rather than appearing as a new card. Ordinary
objective cards still move as single units.

Styles are scoped once under `.reveal .content` in `_experiments.scss`. Retired
factorial-card, policy-table, and extracted-results bar styles have been removed.
Keep the repeated HTML states and per-slide branding: native Auto-Animate needs
the matching elements, and scroll view needs branding on each slide. There is no
runtime templating or custom animation layer.

## Adding restyled figures

Use SVG or PNG exports in `assets/experiments/`. Browsers cannot display thesis
PDFs directly as ordinary `<img>` elements. The restyled policy heatmaps are included as `assets/experiments/arco-policy-heatmaps.svg`.

For text-left / image-right slides, replace the right-hand demo panel with:

```html
<figure class="study-figure">
  <img
    src="assets/experiments/configuration-effects.svg"
    alt="Describe the actual finding and the quantities compared"
  />
  <figcaption>One concise takeaway, if needed.</figcaption>
</figure>
```

Keep this inside `.diagram-layout`, beside `.diagram-caption`. The figure panel
is 680 slide pixels wide, with an image height of at most 400 pixels. A full-width
quantitative figure uses `.study-figure.study-figure--full` inside `.content`;
keep its quality/failure definitions legible.

For restyling: white background, Blue Heritage `#102C53`, Manrope, muted labels
`#526A87`, restrained cyan accents. Preserve original values, axes, units, legends,
missing-value markers, and sample counts. Prefer modifying plot-generation code
or vector sources over an image model redrawing numerical plots. Do not interpret
uncertainty bands as confidence intervals unless the original figure defines them
that way. A visual model can propose style/layout without regenerating the data.

## Data and interpretation

Sources: thesis Chapters 3–4 and Executive Summary Sections 4.2–4.3.

At deployment scale **0.5**, each condition has **36 executions**:

| Strategy | Either-budget violations | Execution failures | Mean nonfailed specialist quality |
| --- | ---: | ---: | ---: |
| Static G/G/G | 66.7% | 0.0% | 0.853 |
| RL trained at 0.5 | 2.8% | 16.7% | 0.636 |
| RL trained at 0.6 | 5.6% | 19.4% | 0.744 |

The full heatmap now replaces the separate “Budget compliance is not the whole result”
comparison slide. Its speaker notes cover both compliance gains and quality/failure
trade-offs, then lead directly into the evaluator diagnostic. Quality uses a 0–1 scale.

Quality is the minimum available specialist reference score, averaged over
nonfailed executions, not a workflow-success rate. Conditional means can involve
different task subsets. Budget thresholds do not terminate execution; exceeding
either time or energy counts as a violation. Energy is estimated with CodeCarbon.

Only `planned-sales` was quantitatively evaluated. Other workflows demonstrate
architectural flexibility, not comparative performance. The detailed evaluator
example is omitted from the main slide to keep it focused. Its columns, missing
`year` field, and score 0.4625 are documented in Chapter 4,
“Execution Failures and Evaluator Scores.” Positive credit on failed invocations
can distort profiles, but is not a proven explanation of every policy failure.

Styles: `css/theme/polimi/_experiments.scss`. Pacing uses native Reveal fragments
and Auto-Animate, with no timers or custom animation code. Speaker notes retain
the full speech; the catalogue/training paragraphs retain their wording. The
profiles-only state is an additional visual beat with no added narration.
