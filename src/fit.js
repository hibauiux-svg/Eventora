// Fit the whole app into one browser window on desktop: no page scrolling.
// The layout is designed for a window at least DESIGN_W × DESIGN_H. On smaller
// windows the whole app is zoomed down evenly (like Figma's "fit to screen"),
// so every screen still shows top-to-bottom without a scrollbar.
const DESIGN_W = 1280;
const DESIGN_H = 860;
const MIN_FIT_WIDTH = 900; // phones / narrow windows keep normal scrolling
let enabled = true; // the scrolling landing page turns fitting off

export function getFit() {
  return parseFloat(document.documentElement.style.getPropertyValue('--fit')) || 1;
}

function apply() {
  const root = document.getElementById('root');
  const w = window.innerWidth;
  const h = window.innerHeight;
  const html = document.documentElement;
  if (!enabled || w < MIN_FIT_WIDTH) {
    html.classList.remove('fit');
    html.style.setProperty('--fit', '1');
    root.style.zoom = '';
    root.style.width = '';
    root.style.height = '';
    return;
  }
  const z = Math.min(1, h / DESIGN_H, w / DESIGN_W);
  html.classList.add('fit');
  html.style.setProperty('--fit', String(z));
  root.style.zoom = z === 1 ? '' : String(z);
  root.style.width = `${w / z}px`;
  root.style.height = `${h / z}px`;
}

export function startFit() {
  apply();
  window.addEventListener('resize', apply);
}

export function setFit(on) {
  if (enabled === on) return;
  enabled = on;
  apply();
}
