// The HTML ships one set of cards in a scrollable list. When motion is allowed, clone it
// twice for a seamless loop and expose a pause control.
const root = document.querySelector<HTMLElement>('[data-marquee]');
const toggle = document.querySelector<HTMLButtonElement>('[data-marquee-toggle]');
const track = root?.querySelector('ul');

if (root && toggle && track && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const cards = [...track.children];
  for (let i = 0; i < 2; i++) {
    for (const card of cards) {
      const copy = card.cloneNode(true) as HTMLElement;
      copy.setAttribute('aria-hidden', 'true');
      track.append(copy);
    }
  }
  const scroller = track.parentElement!;
  scroller.removeAttribute('tabindex');
  root.classList.add('is-running');
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    const paused = root.classList.toggle('is-paused');
    toggle.textContent = paused ? 'Play' : 'Pause';
    toggle.setAttribute('aria-label', `${paused ? 'Play' : 'Pause'} the moving questions`);
  });
}
