# Cover and transitions

The author writes the deck directly in `index.html`. The previously suggested context and objectives slides were removed; their special highlighting and Framework-transition styles have also been removed.

- `index.html` owns the slide content and Reveal configuration.
- `css/theme/polimi.scss` defines four ordinary-slide classes: `slide-title`, `content`, `footer`, and `logo`.
- `css/theme/polimi/_cover.scss` preserves the existing cover layout separately.
- Native Auto-Animate and fragments remain available. There is no custom animation JavaScript, matcher, or cloning.
- Reduced-motion preference disables Auto-Animate in the existing configuration and suppresses fragment transitions in CSS.

See [writing-slides.md](writing-slides.md) for a copy-paste slide template and build instructions.
