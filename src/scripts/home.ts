// Home-only parallax translates the artwork without resizing the fixed scene.
const artwork = document.querySelector<HTMLElement>('.hero-artwork');
if (artwork) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const limit = parseFloat(getComputedStyle(artwork).getPropertyValue('--parallax-distance'));
  let frame = 0;
  let previous = NaN;
  const update = () => {
    frame = 0;
    const drift = motion.matches ? 0 : -Math.min(limit, Math.max(0, scrollY) * 0.08);
    if (drift !== previous) {
      artwork.style.setProperty('--hero-drift', `${drift}px`);
      previous = drift;
    }
  };
  window.addEventListener('scroll', () => {
    if (!frame && !motion.matches) frame = requestAnimationFrame(update);
  }, { passive: true });
  motion.addEventListener('change', update);
  window.addEventListener('pageshow', update);
  update();
}

// The greeting works with CSS; Escape dismisses it without moving focus.
const mascot = document.querySelector<HTMLElement>('.footer-signature');

if (mascot) {
  const resetGreeting = () => mascot.removeAttribute('data-dismissed');
  mascot.addEventListener('pointerenter', resetGreeting);
  mascot.addEventListener('focus', resetGreeting);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mascot.matches(':hover, :focus')) {
      mascot.setAttribute('data-dismissed', '');
    }
  });
}
