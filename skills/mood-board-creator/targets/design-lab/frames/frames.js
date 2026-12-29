/* ============================================================
   LAB CHROME — sheet: which frames scroll. Beside a screen's name
   stands "Scrolls, 3.4 screens" or "Fits the frame", as the screen
   itself measures it (screen/extent.js). One that scrolls also has a
   scrollbar that is always there and can be dragged, and says how:
   a click hands it the wheel, until the pointer leaves the frame.
   Loaded by sheet/sheet.html, before sheet.js answers the screens.
   ============================================================ */

(() => {
  const sheet = document.querySelector('[data-lab-sheet]');
  if (!(sheet instanceof HTMLElement)) return;
  const frameOf = (figure) => figure.querySelector('iframe');
  const figureOf = (source) => [...sheet.querySelectorAll('.lab-screen')].find((f) => frameOf(f)?.contentWindow === source);
  const ARROWS =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M7 8l5-5 5 5M7 16l5 5 5-5"/></svg>';

  /** what a figure shows of its scrolling @type {WeakMap<Element, { mark: HTMLElement, rail: HTMLElement, thumb: HTMLElement, hint: HTMLElement, top: number, view: number, full: number }>} */
  const parts = new WeakMap();
  const make = (tag, className, parent) => {
    const el = document.createElement(tag);
    el.className = className;
    parent.append(el);
    return el;
  };

  let live = null; // the figure whose screen has the wheel
  const setLive = (figure) => {
    if (live === figure) return;
    for (const [f, on] of [
      [live, false],
      [figure, true],
    ]) {
      if (!f) continue;
      f.toggleAttribute('data-lab-inside', on);
      Lab.post(frameOf(f)?.contentWindow, 'sheet:inside', { on });
      say(f, on);
    }
    live = figure;
  };
  const say = (figure, on) => {
    const p = parts.get(figure);
    if (p) p.hint.textContent = on ? 'Scrolling inside. Move the pointer out to stop' : 'Click, then scroll inside';
  };

  const dress = (figure) => {
    let p = parts.get(figure);
    if (p) return p;
    const device = figure.querySelector('.phone-frame');
    const mark = document.createElement('span');
    mark.className = 'lab-extent';
    figure.querySelector('figcaption a')?.after(mark);
    const rail = make('div', 'lab-rail', device);
    p = { mark, rail, thumb: make('i', '', rail), hint: make('p', 'lab-inside-hint', device), top: 0, view: 1, full: 1 };
    rail.setAttribute('aria-hidden', 'true'); // the keyboard scrolls the screen itself
    parts.set(figure, p);
    say(figure, false);
    device.addEventListener('pointerleave', () => live === figure && setLive(null));

    // the thumb is dragged; a press on the rail beside it goes there
    rail.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      rail.setPointerCapture(e.pointerId);
      const box = rail.getBoundingClientRect();
      const thumb = p.thumb.getBoundingClientRect();
      const grip = e.clientY >= thumb.top && e.clientY <= thumb.bottom ? e.clientY - thumb.top : thumb.height / 2;
      const go = (ev) => {
        const share = (ev.clientY - grip - box.top) / Math.max(1, box.height - thumb.height);
        Lab.post(frameOf(figure)?.contentWindow, 'sheet:to', { top: Math.min(1, Math.max(0, share)) * (p.full - p.view) });
      };
      go(e);
      rail.addEventListener('pointermove', go);
      const end = () => rail.removeEventListener('pointermove', go);
      for (const type of ['pointerup', 'pointercancel']) rail.addEventListener(type, end, { once: true });
    });
    return p;
  };

  Lab.on('sheet:extent', (d, e) => {
    const figure = figureOf(e.source);
    if (!figure) return;
    const p = dress(figure);
    Object.assign(p, { top: +d.top || 0, view: +d.view || 1, full: +d.full || 1 });
    const scrolls = p.full > p.view;
    if (!scrolls && live === figure) setLive(null);
    figure.setAttribute('data-lab-extent', scrolls ? 'scrolls' : 'fits');
    const screens = (p.full / p.view).toFixed(1).replace(/\.0$/, '');
    const text = !scrolls ? 'Fits the frame' : screens === '1' ? 'Scrolls a little' : `Scrolls, ${screens} screens`;
    if (p.mark.textContent !== text) p.mark.innerHTML = (scrolls ? ARROWS : '') + text;
    const size = Math.max(0.08, p.view / p.full);
    p.thumb.style.height = `${size * 100}%`;
    p.thumb.style.top = `${(p.top / Math.max(1, p.full - p.view)) * (1 - size) * 100}%`;
    figure.toggleAttribute('data-lab-scrolled', p.top > 4);
  });
  Lab.on('sheet:press', (d, e) => {
    const figure = figureOf(e.source);
    if (figure && parts.get(figure)?.full > parts.get(figure)?.view) setLive(figure);
  });
})();
