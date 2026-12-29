/* mood-board-creator — included by every screen (standalone target), last in <body>.
   1. Drag to scroll: a desktop mouse has no touch, so any scrollable area in the screen can be grabbed and dragged,
      the way a finger would move it. A drag never also clicks.
   2. Inside a round page: a wheel over the screen scrolls the round page instead (no scroll traps while reading
      the round) until the screen is clicked, then the wheel is its own until the pointer leaves. ⌥/Alt + wheel always
      scrolls the screen. It tells the page how far it scrolls. Pinch / Ctrl + wheel is left to the browser.
   Opened on its own, the screen scrolls normally with the wheel. */
(() => {
  const framed = window.parent !== window;
  let hosted = false;
  let inside = false; // clicked: the wheel is this screen's until the pointer leaves it
  let scroller = null;
  let queued = false;
  const root = () => document.scrollingElement;
  const over = (el) => el.scrollHeight - el.clientHeight;
  // what scrolls: the page, or the largest area inside an app screen (a small list in a corner doesn't count, nor does
  // a page a few pixels too tall around a long list)
  const main = () => {
    if (over(root()) > innerHeight * 0.25) return root();
    let best = null;
    for (const el of document.body.querySelectorAll('*')) {
      if (over(el) <= 8 || el.clientHeight < innerHeight * 0.4 || el.clientWidth < innerWidth * 0.35 || el.matches('textarea')) continue;
      if (!/(auto|scroll)/.test(getComputedStyle(el).overflowY)) continue;
      if (!best || el.clientHeight * el.clientWidth > best.clientHeight * best.clientWidth) best = el;
    }
    return best && over(best) > over(root()) ? best : over(root()) > 8 ? root() : best;
  };
  const tell = () => {
    queued = false;
    const s = scroller;
    window.parent.postMessage({ mb: 'extent', ...(s ? { top: s.scrollTop, view: s.clientHeight, full: s.scrollHeight } : { top: 0, view: 1, full: 1 }) }, '*');
  };
  const measure = () => { if (hosted) { scroller = main(); tell(); } };
  if (framed) {
    addEventListener('message', (e) => {
      if (e.source !== window.parent || !e.data) return;
      if (e.data.mb === 'host') { hosted = true; measure(); }
      else if (e.data.mb === 'inside') inside = !!e.data.on;
      else if (e.data.mb === 'to') scroller?.scrollTo({ top: +e.data.top || 0, behavior: 'instant' });
    });
    window.parent.postMessage({ mb: 'hello' }, '*');
    addEventListener('load', () => measure());
    addEventListener('resize', () => measure());
    new ResizeObserver(() => measure()).observe(document.body);
    addEventListener('click', () => setTimeout(measure, 350)); // what the click opened has its size
    addEventListener('scroll', () => { if (hosted && !queued) { queued = true; requestAnimationFrame(tell); } }, { capture: true, passive: true });
    addEventListener('pointerdown', (e) => hosted && e.button === 0 && window.parent.postMessage({ mb: 'press' }, '*'), true);
    addEventListener(
      'wheel',
      (e) => {
        if (inside && !e.ctrlKey && !e.metaKey) {
          // the wheel is this screen's; at an end nothing moves, so the page doesn't run off with it
          const y = scrollable(e.composedPath()[0], 'y') ?? (over(root()) > 0 ? root() : null);
          if (Math.abs(e.deltaY) >= Math.abs(e.deltaX) && (!y || (e.deltaY < 0 ? y.scrollTop <= 0 : y.scrollTop + y.clientHeight >= y.scrollHeight - 1))) e.preventDefault();
          return;
        }
        if (!hosted || e.altKey || e.ctrlKey || e.metaKey) return;
        e.preventDefault();
        window.parent.postMessage({ mb: 'wheel', dx: e.deltaX, dy: e.deltaY, mode: e.deltaMode }, '*');
      },
      { passive: false },
    );
  }

  const scrollable = (el, axis) => {
    for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
      const s = getComputedStyle(n);
      const o = axis === 'y' ? s.overflowY : s.overflowX;
      if (/(auto|scroll)/.test(o) && (axis === 'y' ? n.scrollHeight > n.clientHeight : n.scrollWidth > n.clientWidth)) return n;
    }
    return null;
  };
  let drag = null;
  document.addEventListener('dragstart', (e) => e.preventDefault());
  document.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch' || e.button !== 0 || e.target.closest('input, textarea, select')) return;
    const x = scrollable(e.target, 'x');
    const y = scrollable(e.target, 'y');
    if (x || y) drag = { x, y, sx: e.clientX, sy: e.clientY, moved: false, lx: e.clientX, ly: e.clientY };
  });
  document.addEventListener('pointermove', (e) => {
    if (!drag) return;
    if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 4) return;
    drag.moved = true;
    if (drag.x) drag.x.scrollLeft -= e.clientX - drag.lx;
    if (drag.y) drag.y.scrollTop -= e.clientY - drag.ly;
    drag.lx = e.clientX;
    drag.ly = e.clientY;
  });
  document.addEventListener('pointerup', () => {
    if (drag && drag.moved) addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); }, { capture: true, once: true });
    drag = null;
  });
  const style = document.createElement('style');
  style.textContent = '*{-webkit-user-select:none;user-select:none}input,textarea{-webkit-user-select:text;user-select:text}';
  document.head.append(style);
})();
