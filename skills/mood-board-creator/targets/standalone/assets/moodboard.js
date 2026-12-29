/* mood-board-creator — the round page (standalone target). Marks the current round tab, and makes the phones
   behave like the Design Lab's: a wheel over a phone scrolls the PAGE (phone.js inside each screen sends it up —
   no scroll traps) until the screen is clicked: then the wheel is its own until the pointer leaves. Each screen says
   how far it scrolls; that stands beside its name, and one that scrolls gets a scrollbar. Dragging scrolls inside
   the screen, ⌥/Alt + wheel scrolls it natively. Messages are only
   accepted from this page's own frames. Works from file:// (postMessage crosses the file-origin boundary).
   Phones load when they come within 1200 px of the viewport: the assembler frames them with data-src, because
   Chromium ignores loading="lazy" on file:// and would load every phone at once. Without IntersectionObserver,
   all load. */
(() => {
  const here = location.pathname.replace(/index\.html$/, '');
  for (const a of document.querySelectorAll('.mb-tabs a[href]')) {
    const target = new URL(a.getAttribute('href'), location.href).pathname.replace(/index\.html$/, '');
    if (target === here) a.setAttribute('aria-current', 'page');
  }

  const waiting = [...document.querySelectorAll('iframe[data-src]')];
  const load = (frame) => { if (!frame.getAttribute('src') && frame.dataset.src) frame.src = frame.dataset.src; };
  if ('IntersectionObserver' in window) {
    const near = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        load(entry.target);
        near.unobserve(entry.target);
      }
    }, { rootMargin: '1200px 0px' });
    for (const frame of waiting) near.observe(frame);
  } else waiting.forEach(load);

  const frames = () => [...document.querySelectorAll('iframe')];
  const ARROWS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M7 8l5-5 5 5M7 16l5 5 5-5"/></svg>';
  const parts = new WeakMap(); // figure → { mark, rail, thumb, hint, top, view, full }
  const post = (figure, message) => figure.querySelector('iframe').contentWindow.postMessage(message, '*');
  const add = (tag, className, parent) => { const el = document.createElement(tag); el.className = className; parent.append(el); return el; };
  let live = null; // the figure whose screen has the wheel
  const setLive = (figure) => {
    if (live === figure) return;
    for (const [f, on] of [[live, false], [figure, true]]) {
      if (!f) continue;
      f.toggleAttribute('data-inside', on);
      post(f, { mb: 'inside', on });
      parts.get(f).hint.textContent = on ? 'Scrolling inside. Move the pointer out to stop' : 'Click, then scroll inside';
    }
    live = figure;
  };
  const dress = (figure) => {
    if (parts.has(figure)) return parts.get(figure);
    const device = figure.querySelector('.mb-frame');
    const mark = document.createElement('span');
    mark.className = 'mb-extent';
    figure.querySelector('figcaption a').after(mark);
    const rail = add('div', 'mb-rail', device);
    rail.setAttribute('aria-hidden', 'true');
    const p = { mark, rail, thumb: add('i', '', rail), hint: add('p', 'mb-hint', device), top: 0, view: 1, full: 1 };
    p.hint.textContent = 'Click, then scroll inside';
    parts.set(figure, p);
    device.addEventListener('pointerleave', () => live === figure && setLive(null));
    rail.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      rail.setPointerCapture(e.pointerId);
      const box = rail.getBoundingClientRect();
      const thumb = p.thumb.getBoundingClientRect();
      const grip = e.clientY >= thumb.top && e.clientY <= thumb.bottom ? e.clientY - thumb.top : thumb.height / 2;
      const go = (ev) => post(figure, { mb: 'to', top: Math.min(1, Math.max(0, (ev.clientY - grip - box.top) / Math.max(1, box.height - thumb.height))) * (p.full - p.view) });
      go(e);
      rail.addEventListener('pointermove', go);
      for (const type of ['pointerup', 'pointercancel']) rail.addEventListener(type, () => rail.removeEventListener('pointermove', go), { once: true });
    });
    return p;
  };
  const extent = (figure, d) => {
    const p = Object.assign(dress(figure), { top: +d.top || 0, view: +d.view || 1, full: +d.full || 1 });
    const scrolls = p.full > p.view;
    if (!scrolls && live === figure) setLive(null);
    figure.dataset.extent = scrolls ? 'scrolls' : 'fits';
    const screens = (p.full / p.view).toFixed(1).replace(/\.0$/, '');
    const text = !scrolls ? 'Fits the frame' : screens === '1' ? 'Scrolls a little' : `Scrolls, ${screens} screens`;
    if (p.mark.textContent !== text) p.mark.innerHTML = (scrolls ? ARROWS : '') + text;
    const size = Math.max(0.08, p.view / p.full);
    p.thumb.style.height = `${size * 100}%`;
    p.thumb.style.top = `${(p.top / Math.max(1, p.full - p.view)) * (1 - size) * 100}%`;
    figure.toggleAttribute('data-scrolled', p.top > 4);
  };
  const LINE = 16;
  let pan = null;
  addEventListener('message', (e) => {
    const d = e.data;
    if (!d || typeof d.mb !== 'string' || !frames().some((f) => f.contentWindow === e.source)) return;
    const figure = frames().find((f) => f.contentWindow === e.source).closest('.mb-phone');
    if (d.mb === 'hello') e.source.postMessage({ mb: 'host' }, '*');
    else if (d.mb === 'extent') figure && extent(figure, d);
    else if (d.mb === 'press') figure && parts.get(figure)?.full > parts.get(figure)?.view && setLive(figure);
    else if (d.mb === 'wheel') {
      const unit = d.mode === 1 ? LINE : d.mode === 2 ? innerHeight : 1;
      scrollBy({ left: (+d.dx || 0) * unit, top: (+d.dy || 0) * unit, behavior: 'instant' });
    } else if (d.mb === 'pan') {
      if (d.phase === 'start') pan = { x: +d.sx, y: +d.sy };
      else if (d.phase === 'move' && pan) {
        scrollBy({ left: pan.x - +d.sx, top: pan.y - +d.sy, behavior: 'instant' });
        pan = { x: +d.sx, y: +d.sy };
      } else pan = null;
    }
  });
})();
