// Only project pages opt in. Home keeps its bar visible at all times.
const topbar = document.querySelector<HTMLElement>('[data-auto-hide]');

if (topbar) {
  let lastY = Math.max(0, window.scrollY);
  let downwardDistance = 0;
  let frame = 0;

  const show = () => {
    topbar.removeAttribute('data-hidden');
    downwardDistance = 0;
  };

  const update = () => {
    frame = 0;
    // Clamp overscroll so mobile rubber-banding doesn't change direction falsely.
    const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const y = Math.min(maxY, Math.max(0, window.scrollY));
    const delta = y - lastY;

    // Keyboard focus keeps navigation visible; a mouse click must not pin it open.
    if (y <= topbar.offsetHeight || delta < 0 || topbar.querySelector(':focus-visible')) {
      show();
    } else if (delta > 0) {
      downwardDistance += delta;
      if (downwardDistance > 8) topbar.setAttribute('data-hidden', '');
    }

    lastY = y;
  };

  window.addEventListener('scroll', () => {
    if (!frame) frame = window.requestAnimationFrame(update);
  }, { passive: true });

  topbar.addEventListener('focusin', show);
  window.addEventListener('pageshow', () => {
    lastY = Math.max(0, window.scrollY);
    show();
  });
}
