/* Sonny Jin · résumé site behaviour. All text lives in index.html; this file only adds behaviour. */
(() => {
  'use strict';
  const D = document, R = D.documentElement, $ = id => D.getElementById(id);
  const reduceMQ = matchMedia('(prefers-reduced-motion: reduce)');
  const fineMQ = matchMedia('(hover: hover) and (pointer: fine)');
  let reduce = reduceMQ.matches;
  const bar = $('bar');
  const behavior = () => (reduce ? 'instant' : 'smooth');

  /* ---------- the six cases ---------- */
  const cases = [...D.querySelectorAll('.case')];
  const N = cases.length, ids = cases.map(c => c.id.replace(/^case-/, ''));
  const cards = [...D.querySelectorAll('.cd')];
  /* old links (#maple, #neo-soul/evidence, #aramark) still land on the right case */
  const LEGACY = { aramark: 'cps' };
  const caseIndex = id => ids.indexOf(LEGACY[id] || id);
  const setHash = h => history.replaceState(history.state, '', h ? '#' + h : location.pathname + location.search);
  const gcEvent = (path, title) => {
    const gc = window.goatcounter;
    if (gc && typeof gc.count === 'function') { try { gc.count({ path, title: title || path, event: true }); } catch (e) { /* ignore */ } }
  };

  /* ---------- how the glass bends and catches light ----------
     The optics follow glisse by Kelvin Zhang (MIT, see licenses/glisse.txt), rewritten here without React.
     Light enters a rounded edge and is refracted by glass of index 1.5, so the pull is strong at the rim and gone
     30% of the way in. Red is pulled a little further than blue. Only Chromium can do this to a live page. */
  const NS = 'http://www.w3.org/2000/svg';
  const bends = !!(navigator.userAgentData && navigator.userAgentData.brands.some(b => b.brand === 'Chromium'));
  const edge = (() => {
    const s = [];
    for (let i = 0; i < 256; i++) {
      const t = Math.max(0.004, i / 255), up = (1 - (1 - t) ** 4) ** 0.25, hit = Math.atan((1 - t) ** 3 / up ** 3);
      s.push(Math.tan(hit - Math.asin(Math.sin(hit) / 1.5)) * (0.6 + up));
    }
    const top = Math.max(...s);
    return t => t >= 1 ? 0 : s[Math.round(Math.max(0, t) * 255)] / top;
  })();
  /* walks a rounded box pixel by pixel: how far in from the edge, and which way out is */
  const walk = (w, h, rad, k, paint) => {
    const c = D.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k);
    const cx = c.getContext('2d'), im = cx.createImageData(c.width, c.height);
    for (let y = 0, o = 0; y < c.height; y++) for (let x = 0; x < c.width; x++, o += 4) {
      const px = (x + 0.5) / k - w / 2, py = (y + 0.5) / k - h / 2;
      const qx = Math.abs(px) - (w / 2 - rad), qy = Math.abs(py) - (h / 2 - rad);
      const ox = Math.max(qx, 0), oy = Math.max(qy, 0), len = Math.hypot(ox, oy);
      let nx = 0, ny = 0;
      if (len > 0) { nx = ox / len * Math.sign(px); ny = oy / len * Math.sign(py); }
      else if (qx > qy) nx = Math.sign(px); else ny = Math.sign(py);
      paint(im.data, o, rad - len - Math.min(Math.max(qx, qy), 0), nx, ny);
    }
    cx.putImageData(im, 0, 0);
    return c.toDataURL();
  };
  /* the rim light: brightest where the edge faces the top left or the bottom right, thicker round the corners */
  const rims = new Map();
  const rimFor = (w, h, rad) => {
    const key = [w, h, rad].join('-'), k = Math.min(devicePixelRatio || 1, 3);
    if (!rims.has(key)) rims.set(key, walk(w, h, rad, k, (d, o, deep, nx, ny) => {
      const face = Math.abs(nx + ny), along = Math.max(0, deep) / (1.22 * Math.sqrt(Math.max(1, face)));
      const cover = Math.max(0, Math.min(1, deep * k + 0.5));
      d[o] = d[o + 1] = d[o + 2] = 255;
      d[o + 3] = along < 1 ? 255 * (0.22 + 0.78 * Math.min(1, face) ** 1.5) * (1 - along ** 1.5) * cover : 0;
    }));
    return rims.get(key);
  };
  const lenses = new Map();
  let shelf = null;
  const make = (n, a) => { const el = D.createElementNS(NS, n); Object.entries(a).forEach(([q, val]) => el.setAttribute(q, val)); return el; };
  const lensFor = (w, h, rad, own) => {
    const key = own || [w, h, rad].join('-');
    if (lenses.has(key)) return lenses.get(key);
    if (!shelf) { shelf = make('svg', { width: 0, height: 0, 'aria-hidden': 'true' }); shelf.style.position = 'absolute'; D.body.append(shelf); }
    const band = Math.min(0.3 * Math.min(w, h), 36), id = 'lens' + lenses.size;
    const map = walk(w, h, rad, 2, (d, o, deep, nx, ny) => {
      const m = deep < 0 ? 0 : edge(deep / band);
      d[o] = 128 - nx * m * 127; d[o + 1] = 128 - ny * m * 127; d[o + 2] = 128; d[o + 3] = 255;
    });
    const f = make('filter', { id, x: 0, y: 0, width: w, height: h, filterUnits: 'userSpaceOnUse', primitiveUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB' });
    const img = make('feImage', { href: map, x: 0, y: 0, width: w, height: h, result: 'map', preserveAspectRatio: 'none' });
    const rays = [[1.12, '1 0 0 0 0 0 0 0 0 0 0 0 0 0 0'], [1.06, '0 0 0 0 0 0 1 0 0 0 0 0 0 0 0'], [1, '0 0 0 0 0 0 0 0 0 0 0 0 1 0 0']].map(([more, only], i) => {
      const ray = make('feDisplacementMap', { in: 'SourceGraphic', in2: 'map', xChannelSelector: 'R', yChannelSelector: 'G', result: 'd' + i });
      f.append(...(i ? [] : [img]), ray, make('feColorMatrix', { in: 'd' + i, values: only + ' 0 0 0 1 0', result: 'c' + i }));
      return [ray, more];
    });
    f.append(make('feBlend', { in: 'c0', in2: 'c1', mode: 'screen', result: 'c01' }), make('feBlend', { in: 'c01', in2: 'c2', mode: 'screen' }));
    const pull = by => rays.forEach(([ray, more]) => ray.setAttribute('scale', (by * more).toFixed(2)));
    pull(2 * band);
    shelf.append(f);
    const made = { id, pull, band, fit: to => { f.setAttribute('width', to); img.setAttribute('width', to); } };
    lenses.set(key, made);
    return made;
  };
  /* the capsule's own lens: one per row, stretched to the width it has at the moment */
  let lanes = 0;
  const bend = bends && ((pane, w, h, lift) => {
    if (!pane.lens) { pane.lens = lensFor(Math.max(Math.round(w), 2 * h), h, h / 2, 'row' + lanes++); pane.style.filter = `url(#${pane.lens.id})`; }
    pane.lens.fit(w.toFixed(1)); pane.lens.pull(0.36 * pane.lens.band * lift);
  });

  /* ---------- the sliding capsule ----------
     One glass capsule slides over a row of labels: the three parts of a story, the case filters and the top bar.
     It runs on a spring, so it can be redirected or caught mid-way, and settles without a bounce.
     The capsule takes the width of the label it is on, so the labels can differ in width.
     While it is held or travelling it lifts into a clear lens: the labels under it are hidden and the lens shows its own
     copy of them, a little larger, which works in every browser. Chromium also bends that copy at the rim (see bend).
     "mark" is told which label the capsule is over; letting go after a drag clicks that label. */
  function glide(track, btns, mark) {
    const thumb = track.querySelector('.segt'), last = btns.length - 1;
    let x = 0, v = 0, to = 0, lift = 0, held = false, grab = null, moved = false, raf = 0, t0 = 0, at = -1, cells = [], high = 0;
    let lens = track.querySelector('.segl');
    if (!lens) { lens = D.createElement('i'); lens.className = 'segl'; lens.setAttribute('aria-hidden', 'true'); track.append(lens); }
    const pane = D.createElement('i'), row = D.createElement('i');
    pane.className = 'segp'; row.className = 'segr';
    const copies = btns.map(b => { const c = D.createElement('b'); c.dataset.t = b.textContent.trim(); row.append(c); return c; });
    pane.append(row); lens.append(pane);
    const size = () => {
      cells = btns.map(b => [b.offsetLeft, b.offsetWidth]);
      high = lens.offsetHeight;
      const f = getComputedStyle(btns[0]);
      row.style.font = f.font; row.style.letterSpacing = f.letterSpacing;
      copies.forEach((c, i) => { c.style.left = cells[i][0] + 'px'; c.style.width = cells[i][1] + 'px'; c.hidden = !cells[i][1]; });
    };
    const draw = () => {
      /* what a hand pulls past either end is taken off the width, so the capsule never leaves the track */
      const p = Math.max(0, Math.min(last, x)), a = cells[Math.floor(p)], b = cells[Math.ceil(p)], f = p % 1, past = x - p;
      const full = a[1] + (b[1] - a[1]) * f, l = a[0] + (b[0] - a[0]) * f + Math.max(0, past) * full, w = full * (1 - Math.abs(past));
      thumb.style.width = lens.style.width = w.toFixed(1) + 'px';
      thumb.style.transform = lens.style.transform = `translateX(${l.toFixed(1)}px) scaleY(${(1 + lift * 0.04).toFixed(4)})`;
      track.style.setProperty('--lift', lift.toFixed(3));
      const up = lift > 0 && w > 0;
      lens.classList.toggle('up', up);
      if (up) {
        const m = 1 + lift * 0.12;
        row.style.transform = `translate(${(w / 2 - (l + w / 2) * m).toFixed(2)}px,${(high / 2 * (1 - m)).toFixed(2)}px) scale(${m.toFixed(4)})`;
        if (bend && high) bend(pane, w, high, lift);
      }
      btns.forEach((q, i) => {
        const from = l - cells[i][0], end = from + w;
        const cut = up && end > 0 && from < cells[i][1]
          ? `linear-gradient(90deg,#000 ${from.toFixed(1)}px,transparent 0,transparent ${end.toFixed(1)}px,#000 0)` : '';
        q.style.webkitMaskImage = q.style.maskImage = cut;
      });
    };
    const over = k => { if (k !== at) { at = k; mark(k); } };
    const frame = t => {
      let dt = Math.min(0.05, (t - t0) / 1000 || 0.016); t0 = t;
      const K = 190, C = 27;                                       // response about 0.45 s, critically damped
      for (; dt > 0; dt -= 0.004) {
        const h = Math.min(0.004, dt);
        if (!held) { v += (K * (to - x) - C * v) * h; x += v * h; }
        const want = held || Math.abs(to - x) > 0.04 || Math.abs(v) > 0.5 ? 1 : 0;
        lift += (want - lift) * h * (want ? 14 : 8);
      }
      const still = !held && Math.abs(to - x) < 0.001 && Math.abs(v) < 0.01 && lift < 0.01;
      if (still) { x = to; v = 0; lift = 0; }
      draw();
      raf = still ? 0 : requestAnimationFrame(frame);
    };
    const run = () => { if (!raf) { t0 = performance.now(); raf = requestAnimationFrame(frame); } };
    const jump = k => { to = x = k; v = lift = 0; over(k); draw(); };
    const go = k => {
      to = k; over(k);
      if (reduce) jump(k); else run();
      if (track.scrollWidth > track.clientWidth + 2) track.scrollTo({ left: cells[k][0] - (track.clientWidth - cells[k][1]) / 2, behavior: behavior() });
    };
    track.addEventListener('dragstart', e => e.preventDefault());
    track.addEventListener('pointerdown', e => {
      moved = false;
      if (e.button || !e.isPrimary || (e.pointerType === 'touch' && track.scrollWidth > track.clientWidth + 2)) return;
      const r = thumb.getBoundingClientRect();
      grab = { id: e.pointerId, x0: e.clientX, w: r.width, on: e.clientX >= r.left && e.clientX <= r.right, from: x, trail: [[e.timeStamp, e.clientX]] };
      if (grab.on && !reduce) { held = true; v = 0; run(); }
    });
    addEventListener('pointermove', e => {
      if (!grab || e.pointerId !== grab.id || !grab.on) return;
      const d = e.clientX - grab.x0;
      if (!moved && Math.abs(d) < 4) return;
      moved = true;
      let p = grab.from + d / grab.w;
      if (p < 0) p = -0.12 * (1 - 1 / (1 - p * 2)); else if (p > last) p = last + 0.12 * (1 - 1 / (1 + (p - last) * 2));
      x = p;
      grab.trail.push([e.timeStamp, e.clientX]); if (grab.trail.length > 5) grab.trail.shift();
      over(Math.max(0, Math.min(last, Math.round(p))));
      if (reduce) draw();
    });
    const drop = e => {
      if (!grab || e.pointerId !== grab.id) return;
      const g = grab; grab = null; held = false;
      if (!moved) { run(); return; }
      const [ta, xa] = g.trail[0], [tb, xb] = g.trail[g.trail.length - 1];
      v = tb > ta && e.timeStamp - tb < 80 ? (xb - xa) / (tb - ta) * 1000 / g.w : 0;
      const n = Math.max(0, Math.min(last, Math.round(x + v * 0.12)));
      go(n);
      setTimeout(() => { moved = false; btns[n].click(); }, 0);
    };
    addEventListener('pointerup', drop);
    addEventListener('pointercancel', drop);
    track.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
    btns.forEach((b, k) => {
      b.addEventListener('click', () => go(k));
      if (b.matches('button')) b.addEventListener('keydown', e => {
        const n = k + (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0);
        if (n !== k && btns[n]) { e.preventDefault(); btns[n].focus(); btns[n].click(); }
      });
    });
    const fix = () => { size(); draw(); };
    if ('ResizeObserver' in window) new ResizeObserver(fix).observe(track); else addEventListener('resize', fix);
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(fix);
    size(); jump(0);
    return { go, jump, get at() { return at; } };
  }
  const press1 = (btns, k) => btns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === k)));

  /* the gap, the move, the result: the column under the capsule reads in full, the other two go grey */
  const stories = new Map();
  D.querySelectorAll('.seg').forEach(seg => {
    const btns = [...seg.querySelectorAll('.segb')], beats = [...seg.nextElementSibling.querySelectorAll('.beat')];
    const g = glide(seg, btns, k => { press1(btns, k); beats.forEach((b, i) => b.classList.toggle('on', i === k)); });
    beats.forEach((b, k) => b.addEventListener('click', () => { if (k !== g.at) g.go(k); }));
    stories.set(seg.closest('.case'), () => g.jump(0));
  });
  function resetStory(c) {
    const f = stories.get(c); if (f) f();
    const h = c.querySelector('.how'); if (h) { h.classList.remove('open'); h.querySelector('.howb').setAttribute('aria-expanded', 'false'); }
  }
  D.querySelectorAll('.howb').forEach(b => b.addEventListener('click', () => {
    b.setAttribute('aria-expanded', String(b.closest('.how').classList.toggle('open')));
  }));

  /* ---------- the case panel ----------
     Opening pushes #case-<id> onto history so the browser's Back closes it; Esc, ×, and a click on the backdrop close it too.
     Focus moves into the panel, Tab cycles inside it, and returns to the card on close. */
  const cs = $('cs'), csp = $('csp');
  let caseOpen = -1, caseReturn = null, pushed = false, caseTimer = 0;
  function showCase(i) {
    cases.forEach((c, k) => c.classList.toggle('on', k === i));
    cs.setAttribute('aria-labelledby', cases[i].id + '-h');
    cs.removeAttribute('aria-label');
    csp.scrollTop = 0;
    caseOpen = i;
    $('csamb').src = cards[i].querySelector('.cimg').getAttribute('src');
    csp.style.setProperty('--acc', cases[i].style.getPropertyValue('--acc'));
    resetStory(cases[i]);
    requestAnimationFrame(fitPanel);
  }
  const moreBelow = () => csp.classList.toggle('below', csp.scrollHeight - csp.clientHeight - csp.scrollTop > 12);
  const fitPanel = () => { csp.style.setProperty('--ph', csp.clientHeight + 'px'); moreBelow(); };
  csp.addEventListener('scroll', moreBelow, { passive: true });
  if ('ResizeObserver' in window) { const fit = new ResizeObserver(fitPanel); fit.observe(csp); fit.observe($('csc')); }
  function openCase(i, opts = {}) {
    if (i < 0 || i >= N) return;
    clearTimeout(caseTimer);
    const wasOpen = caseOpen >= 0;
    if (!wasOpen) caseReturn = opts.opener || cards[i];
    showCase(i);
    const h = '#case-' + ids[i];
    if (opts.fromHash) { pushed = false; }
    else if (!wasOpen) { history.pushState({ sjCase: 1 }, '', h); pushed = true; }
    else history.replaceState(history.state, '', h);
    if (!wasOpen) {
      cs.classList.add('open');
      R.classList.add('locked');
      requestAnimationFrame(() => requestAnimationFrame(() => cs.classList.add('in')));
    }
    csp.focus({ preventScroll: true });
    gcEvent('view-' + ids[i], 'Case opened: ' + ids[i]);
  }
  function hideCase() {
    if (caseOpen < 0) return;
    if (panelOpen) closePanel();
    const i = caseOpen;
    caseOpen = -1;
    cs.classList.remove('in');
    R.classList.remove('locked');
    caseTimer = setTimeout(() => { if (caseOpen < 0) { cs.classList.remove('open'); cases.forEach(c => c.classList.remove('on')); } }, reduce ? 0 : 260);
    const back = caseReturn || cards[i];
    if (back && back.focus) back.focus({ preventScroll: true });
  }
  /* closing from the page: step back through history if we added the entry, otherwise just clear the hash */
  function closeCase() {
    if (caseOpen < 0) return;
    if (pushed) { pushed = false; history.back(); return; }   // popstate hides it
    setHash('');
    hideCase();
  }
  cards.forEach((a, i) => a.addEventListener('click', e => { e.preventDefault(); openCase(i, { opener: a }); }));
  $('csx').addEventListener('click', closeCase);
  $('csbg').addEventListener('click', closeCase);
  cs.addEventListener('click', e => { if (e.target === cs) closeCase(); });
  $('csprev').addEventListener('click', () => openCase((caseOpen - 1 + N) % N));
  $('csnext').addEventListener('click', () => openCase((caseOpen + 1) % N));
  D.querySelectorAll('.see').forEach(b => b.addEventListener('click', () => openPanel(+b.dataset.i, b)));

  /* ---------- timeline ---------- */
  const road = D.querySelector('.road'), trunk = $('trunk'), tlogos = D.querySelectorAll('.tlogo'), years = D.querySelectorAll('.yg');
  function updateTrunk() {
    const edge = innerHeight * 0.75;
    tlogos.forEach(l => l.classList.toggle('on', reduce || l.getBoundingClientRect().top < edge));
    years.forEach(y => y.classList.toggle('on', reduce || y.getBoundingClientRect().top < edge));
    if (reduce) { trunk.style.transform = 'scaleY(1)'; return; }
    const r = road.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.75 - r.top) / r.height));
    trunk.style.transform = 'scaleY(' + p.toFixed(4) + ')';
  }
  D.querySelectorAll('.more').forEach(b => b.addEventListener('click', () => {
    const node = b.closest('.node'), open = !node.classList.contains('open');
    node.classList.toggle('open', open);
    b.setAttribute('aria-expanded', String(open));
  }));
  function openNode(id) {
    const node = $(id), b = node && node.querySelector('.more');
    if (b && !node.classList.contains('open')) b.click();
  }

  /* ---------- top bar: solid once the page has scrolled ---------- */
  const opening = $('top'), contact = $('contact');
  function updateBar() {
    bar.classList.toggle('solid', scrollY >= 4);
    /* the bar takes the ground it is over: dark on the opening and Contact, white between them */
    const line = bar.offsetHeight / 2;
    bar.classList.toggle('dark', opening.getBoundingClientRect().bottom > line || contact.getBoundingClientRect().top < line);
  }
  /* the capsule in the top bar rests on the section you are in; after a click it goes straight there and waits for the page */
  const nseg = $('nseg'), nav = [...nseg.querySelectorAll('.segb')], rooms = nav.map(a => D.querySelector(a.getAttribute('href')));
  const spy = glide(nseg, nav, k => {
    nav.forEach((a, i) => { if (i === k) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    nseg.classList.toggle('off', !nav[k].offsetWidth);              // on phones some sections have no label
  });
  let waiting = 0;
  const wait = () => { clearTimeout(waiting); waiting = setTimeout(() => { waiting = 0; updateSpy(); }, 160); };
  nav.forEach(a => a.addEventListener('click', wait));
  function updateSpy() {
    if (waiting) { wait(); return; }
    let k = 0;
    rooms.forEach((r, i) => { if (r.getBoundingClientRect().top <= innerHeight * 0.4) k = i; });
    if (k !== spy.at && !nseg.matches(':active')) spy.go(k);
  }
  let ticking = false;
  function update() { ticking = false; updateBar(); updateSpy(); updateTrunk(); }
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  reduceMQ.addEventListener('change', () => { reduce = reduceMQ.matches; setCursor(); update(); });

  /* ---------- focus trap ---------- */
  /* ---------- focus trap ---------- */
  const FOCUSABLE = 'a[href],button:not([disabled]),iframe,[tabindex]:not([tabindex="-1"])';
  function trap(e, root) {
    const f = [...root.querySelectorAll(FOCUSABLE)].filter(el => el.tabIndex >= 0 && (el.offsetParent !== null || el === D.activeElement));
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (D.activeElement === first || !root.contains(D.activeElement))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (D.activeElement === last || !root.contains(D.activeElement))) { e.preventDefault(); first.focus(); }
  }

  /* ---------- the work: a full-screen Cover Flow viewer ----------
     Rows are built from the hidden .evd blocks in the HTML (one row per work group). The active item faces front;
     neighbours turn 55deg toward it and sit back. Click a side item to bring it front; click the front item to expand it. */
  const cf = $('cf'), cfb = $('cfb'), cft = $('cft'), cfz = $('cfz'), cfzi = $('cfzi'), cfzc = $('cfzc'), cfzt = $('cfzt');
  const flatMQ = matchMedia('(max-width: 767px)');
  let panelOpen = false, zoomOpen = false, panelFor = -1, panelReturn = null, rows = [], curRow = 0, zoom = null, cfTimer = 0;
  const flat = () => reduce || flatMQ.matches;
  function readGroup(item) {
    const chip = item.querySelector('.band .chip'), lbl = item.querySelector('.band .lbl'), note = item.querySelector('.band .note'), summ = item.querySelector('.summ');
    const label = (chip || lbl).textContent.trim();
    const entries = [];
    item.querySelectorAll('.spot iframe').forEach(f => {
      const title = f.title.replace(/^Spotify:\s*/, '');
      entries.push({ type: 'spot', src: f.dataset.src || f.src, title, ratio: 1 });
    });
    item.querySelectorAll('.shot img').forEach(im => entries.push({ type: 'img', src: im.dataset.src || im.getAttribute('src'), alt: im.alt, spot: im.dataset.spotify || '', title: im.dataset.title || '', caption: im.dataset.caption || '', ratio: (+im.getAttribute('width') || 4) / (+im.getAttribute('height') || 3) }));
    const press = item.querySelector('a.press');
    if (press) entries.push({ type: 'press', href: press.href, outlet: press.querySelector('b').textContent, year: (press.querySelector('span').textContent.match(/\d{4}/) || [''])[0], ratio: 0.8 });
    return { chip, label, note: [note && note.textContent.trim(), summ && summ.textContent.trim()].filter(Boolean).join('. '), entries };
  }
  function tileHTML(e, big) {
    if (e.type === 'spot') return `<span class="tile spot"><span class="caps">Release</span><b>${e.title}</b><span class="caps">Spotify <span class="ar">↗</span></span></span>`;
    if (e.type === 'press') return big
      ? `<a class="tile press" href="${e.href}" target="_blank" rel="noopener"><b>${e.outlet}</b><span class="caps">${e.year} · Read <span class="ar">↗</span></span></a>`
      : `<span class="tile press"><b>${e.outlet}</b><span class="caps">${e.year} · Read <span class="ar">↗</span></span></span>`;
    return `<img src="${e.src}" alt="${e.alt.replace(/"/g, '&quot;')}" draggable="false">`;
  }
  function buildRows(i) {
    const src = $('ev-' + ids[i]);
    cfb.innerHTML = '';
    rows = [...src.querySelectorAll(':scope > .item')].map((item, r) => {
      const g = readGroup(item);
      const el = D.createElement('section');
      el.className = 'cfr';
      el.setAttribute('aria-label', g.label);
      el.innerHTML = `<div class="cfl"></div><div class="cfs"><div class="cft"></div></div>`;
      const head = el.querySelector('.cfl');
      if (g.chip) head.append(g.chip.cloneNode(true)); else head.insertAdjacentHTML('beforeend', `<span class="caps cflt">${g.label}</span>`);
      if (g.note) head.insertAdjacentHTML('beforeend', `<span class="cfln">${g.note}</span>`);
      const track = el.querySelector('.cft');
      const items = g.entries.map((e, k) => {
        const b = D.createElement('button');
        b.type = 'button'; b.className = 'cfi';
        b.setAttribute('aria-label', `${g.label}, ${k + 1} of ${g.entries.length}`);
        b.innerHTML = `<span class="cfm">${tileHTML(e, false)}</span>`;
        b.addEventListener('click', ev => {
          if (dragMoved) { ev.preventDefault(); return; }
          curRow = r;
          if (k === rows[r].a) openZoom(r, k); else setActive(r, k);
        });
        track.append(b);
        return b;
      });
      cfb.append(el);
      return { el, track, head, items, g, a: 0 };
    });
    rows.forEach(x => { x.a = -1; });
  }
  /* A row opens folded: its pieces fanned in an overlapping stack so a strip of each shows (a = -1).
     Clicking a piece unfolds the row into Cover Flow with that piece in front. */
  function measureRow(row) {
    const st = row.el.querySelector('.cfs'), H = Math.round(st.clientHeight * 0.74), W = st.clientWidth;
    return { st, H, W, w: row.g.entries.map(e => Math.round(Math.min(H * Math.min(Math.max(e.ratio, 0.55), 1.9), W * 0.86))) };
  }
  /* where every piece sits when piece a is in front: x offset, depth, turn */
  function pose(w, a, isFlat) {
    const n = w.length, x = new Array(n).fill(0);
    for (let k = a + 1; k < n; k++) x[k] = isFlat ? x[k - 1] + w[k - 1] / 2 + 16 + w[k] / 2 : k === a + 1 ? w[a] / 2 + w[k] * 0.3 : x[k - 1] + w[k] * 0.24;
    for (let k = a - 1; k >= 0; k--) x[k] = isFlat ? x[k + 1] - w[k + 1] / 2 - 16 - w[k] / 2 : k === a - 1 ? -(w[a] / 2 + w[k] * 0.3) : x[k + 1] - w[k] * 0.24;
    return x.map((v, k) => (isFlat || k === a ? { x: v, z: 0, r: 0 } : { x: v, z: -160, r: k < a ? 55 : -55 }));
  }
  const poseCSS = p => `translateX(${p.x}px) translateZ(${p.z}px) rotateY(${p.r}deg)`;
  function layoutRow(row) {
    const { st, H, W, w } = measureRow(row), a = row.a, isFlat = flat(), folded = a < 0, n = w.length;
    let poses;
    if (folded) {
      // fan: each piece shows about 30% (3D) or 45% (flat) of itself; the whole stack is centred and never wider than the row
      const x = new Array(n).fill(0), share = isFlat ? 0.45 : 0.3;
      for (let k = 1; k < n; k++) x[k] = x[k - 1] + Math.max(w[k - 1], w[k]) * share;
      const span = x[n - 1] - x[0] + w[n - 1] / 2 + w[0] / 2, room = W * 0.9;
      const squeeze = span > room ? (room - w[0] / 2 - w[n - 1] / 2) / Math.max(1, x[n - 1]) : 1;
      for (let k = 0; k < n; k++) x[k] *= Math.min(1, squeeze);
      const mid = (x[0] - w[0] / 2 + x[n - 1] + w[n - 1] / 2) / 2;
      poses = x.map(v => ({ x: v - mid, z: isFlat ? 0 : -80, r: isFlat ? 0 : -28 }));
    } else poses = pose(w, a, isFlat);
    row.el.classList.toggle('folded', folded);
    row.track.style.transform = '';
    row.items.forEach((b, k) => {
      const d = k - a, ad = Math.abs(d);
      b.style.width = w[k] + 'px'; b.style.height = H + 'px'; b.style.marginLeft = -w[k] / 2 + 'px';
      b.style.transform = poseCSS(poses[k]);
      b.style.zIndex = folded ? k + 1 : 100 - ad;
      b.classList.toggle('act', !folded && d === 0);
      b.classList.toggle('far', !folded && !isFlat && ad > 7);
      b.tabIndex = (folded ? k === 0 : d === 0) ? 0 : -1;
    });
    // centre the pieces in their area, leaving room below for the reflection
    row.track.style.top = Math.max(0, Math.round((st.clientHeight - H * 1.22) / 2)) + 'px';
  }
  function layoutAll() { rows.forEach(layoutRow); }
  function setActive(r, k, focus) {
    const row = rows[r];
    if (!row) return;
    row.a = Math.max(0, Math.min(row.items.length - 1, k));
    layoutRow(row);
    if (focus) row.items[row.a].focus({ preventScroll: true });
  }
  function rowStep(r, d) { if (rows[r]) setActive(r, rows[r].a < 0 ? 0 : rows[r].a + d, true); }
  function markRow() { rows.forEach((x, r) => x.el.classList.toggle('here', r === curRow)); }
  function goRow(d) {
    curRow = Math.max(0, Math.min(rows.length - 1, curRow + d));
    markRow();
    cfb.scrollTo({ top: rows[curRow].el.offsetTop, behavior: behavior() });
    rows[curRow].items[Math.max(0, rows[curRow].a)].focus({ preventScroll: true });
  }
  function openPanel(i, opener) {
    if (!$('ev-' + ids[i])) return;
    clearTimeout(cfTimer);
    panelReturn = opener || D.activeElement;
    panelFor = i; curRow = 0;
    cft.textContent = $('ev-' + ids[i]).dataset.name;
    buildRows(i);
    cf.hidden = false;
    R.classList.add('locked');
    panelOpen = true;
    markRow();
    requestAnimationFrame(() => { layoutAll(); cf.classList.add('in'); });
    cfb.scrollTop = 0;
    setTimeout(() => { const r = rows[0]; if (r) r.items[Math.max(0, r.a)].focus({ preventScroll: true }); }, 30);
    gcEvent('work-' + ids[i]);
  }
  function closePanel() {
    if (!panelOpen) return;
    if (zoomOpen) closeZoom(true);
    panelOpen = false;
    cf.classList.remove('in');
    if (caseOpen < 0) R.classList.remove('locked');
    cfTimer = setTimeout(() => { if (!panelOpen) { cf.hidden = true; cfb.innerHTML = ''; rows = []; } }, reduce ? 0 : 360);
    if (panelReturn && panelReturn.focus) panelReturn.focus({ preventScroll: true });
  }
  function showZoom() {
    const row = rows[zoom.r], e = row.g.entries[zoom.k];
    const player = e.type === 'spot' ? e.src : e.spot;
    cfzi.innerHTML = tileHTML(e, true) + (player
      ? `<iframe src="${player}" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" title="Spotify: ${e.title}"></iframe>` : '');
    cfzi.className = 'cfzi ' + e.type + (e.type === 'img' && player ? ' withspot' : '');
    cfzt.textContent = e.caption || ''; cfzt.hidden = !e.caption;
    cfzc.textContent = `${row.g.label} · ${zoom.k + 1} / ${row.items.length}`;
  }
  function openZoom(r, k) {
    zoom = { r, k }; zoomOpen = true;
    showZoom();
    cfz.hidden = false;
    requestAnimationFrame(() => cf.classList.add('zoomed'));
    $('cfzx').focus({ preventScroll: true });
  }
  function closeZoom(silent) {
    if (!zoomOpen) return;
    zoomOpen = false;
    cf.classList.remove('zoomed');
    cfz.hidden = true; cfzi.innerHTML = '';
    setActive(zoom.r, zoom.k, !silent);
  }
  function zoomStep(d) {
    const n = rows[zoom.r].items.length;
    zoom.k = (zoom.k + d + n) % n;
    showZoom();
  }
  $('cfx').addEventListener('click', closePanel);
  $('cfzx').addEventListener('click', () => closeZoom());
  $('cfzp').addEventListener('click', () => zoomStep(-1));
  $('cfzn').addEventListener('click', () => zoomStep(1));
  cfz.addEventListener('click', e => { if (e.target === cfz) closeZoom(); });
  cfb.addEventListener('click', e => { if (!dragMoved && !e.target.closest('.cfi,.cfl')) closePanel(); });
  // horizontal wheel or trackpad swipe moves the row under the pointer
  let wheelAcc = 0, wheelAt = 0;
  // vertical wheel: one gesture glides to the next or previous row; momentum from the same gesture is ignored
  let vAt = -1e9, vLast = 0, vMag = 0;
  cfb.addEventListener('wheel', e => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      if (zoomOpen || Math.abs(e.deltaY) < 2) return;
      const now = performance.now(), quiet = now - vLast, mag = Math.abs(e.deltaMode ? e.deltaY * 33 : e.deltaY), prev = vMag;
      vLast = now; vMag = mag;
      const sameGesture = now - vAt < 750 || (quiet < 260 && !(mag >= 15 && mag > prev * 1.6) && now - vAt < 8000);
      if (sameGesture) return;
      vAt = now;
      goRow(e.deltaY > 0 ? 1 : -1);
      return;
    }
    e.preventDefault();
    const rowEl = e.target.closest('.cfr'), r = rows.findIndex(x => x.el === rowEl);
    if (r < 0) return;
    const now = performance.now();
    if (now - wheelAt > 300) wheelAcc = 0;
    wheelAt = now; wheelAcc += e.deltaX;
    if (Math.abs(wheelAcc) > 70) { curRow = r; rowStep(r, wheelAcc > 0 ? 1 : -1); wheelAcc = 0; }
  }, { passive: false });
  /* dragging (mouse or touch): the front piece stays under the hand one to one, the others turn as it passes them.
     On release the row settles on the piece the movement was heading for. A row can be caught again while it is still settling. */
  let drag = null, dragMoved = false;
  const shiftX = el => new DOMMatrixReadOnly(getComputedStyle(el).transform).m41;
  /* turn a hand offset in px into a position between pieces: 2.4 is 40% of the way from piece 2 to piece 3 */
  function positionAt(g, off) {
    const last = g.poses.length - 1;
    let p = g.a;
    while (off < 0 && p < last) { const step = -g.poses[p + 1][p].x; if (-off < step) return p - off / step; off += step; p++; }
    while (off > 0 && p > 0) { const step = g.poses[p - 1][p].x; if (off < step) return p - off / step; off -= step; p--; }
    return p;
  }
  /* what is left of the hand offset once the first or last piece is reached: it gives, but less and less */
  function overshoot(g, off) {
    const last = g.poses.length - 1, min = g.poses[last][g.a].x, max = g.poses[0][g.a].x;
    const over = off < min ? off - min : off > max ? off - max : 0;
    return Math.sign(over) * 120 * (1 - 1 / (Math.abs(over) / 220 + 1));
  }
  function drawDrag() {
    const g = drag, row = rows[g.r];
    if (g.a < 0) { row.track.style.transform = `translateX(${g.off * 0.6}px)`; return; }
    const p = positionAt(g, g.off), lo = Math.floor(p), hi = Math.ceil(p), f = p - lo;
    row.track.style.transform = `translateX(${overshoot(g, g.off)}px)`;
    row.items.forEach((b, k) => {
      const m = g.poses[lo][k], n = g.poses[hi][k];
      b.style.transform = poseCSS({ x: m.x + (n.x - m.x) * f, z: m.z + (n.z - m.z) * f, r: m.r + (n.r - m.r) * f });
      b.style.zIndex = 100 - Math.round(Math.abs(k - p) * 2);
      b.classList.toggle('act', k === Math.round(p));
      b.classList.toggle('far', !g.flat && Math.abs(k - p) > 7);
    });
  }
  cfb.addEventListener('pointerdown', e => {
    dragMoved = false;
    if (e.button || !e.isPrimary || zoomOpen) return;
    const r = rows.findIndex(x => x.el === e.target.closest('.cfr'));
    if (r < 0) return;
    drag = { r, id: e.pointerId, x0: e.clientX, y0: e.clientY, off: 0, hit: rows[r].items.indexOf(e.target.closest('.cfi')), track: [[e.timeStamp, e.clientX]] };
  });
  addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id || !panelOpen) return;
    const row = rows[drag.r];
    if (!dragMoved) {
      const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
      if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(dy)) return;
      dragMoved = true; curRow = drag.r; markRow();
      drag.a = row.a; drag.flat = flat();
      if (row.a >= 0) {
        const { w } = measureRow(row);
        drag.poses = w.map((_, k) => pose(w, k, drag.flat));
        drag.from = shiftX(row.items[row.a]);     // caught mid-way: carry on from where it is now
      } else drag.from = 0;
      drag.x0 = e.clientX;
      row.el.classList.add('held');
    }
    drag.off = drag.from + e.clientX - drag.x0;
    drag.track.push([e.timeStamp, e.clientX]);
    if (drag.track.length > 6) drag.track.shift();
    drawDrag();
  });
  function endDrag(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const g = drag, row = rows[g.r];
    drag = null;
    if (!dragMoved || !row) return;
    const [t0, x0] = g.track[0], [t1, x1] = g.track[g.track.length - 1];
    const v = e.timeStamp - t1 > 80 || t1 === t0 ? 0 : (x1 - x0) / (t1 - t0);     // px per ms; a pause before letting go means no throw
    row.el.classList.remove('held');
    void row.track.offsetWidth;                                                      // so the settle starts from the hand, not from the old place
    if (g.a < 0) { if (Math.abs(g.off) > 24) row.a = Math.max(0, g.hit); layoutRow(row); }
    else setActive(g.r, Math.round(positionAt(g, g.off + v * 180)));
    setTimeout(() => { dragMoved = false; }, 0);
  }
  addEventListener('pointerup', endDrag);
  addEventListener('pointercancel', endDrag);
  cfb.addEventListener('scroll', () => {
    const mid = cfb.getBoundingClientRect().top + cfb.clientHeight / 2;
    let best = 0, bd = 1e9;
    rows.forEach((x, r) => { const b = x.el.getBoundingClientRect(), d = Math.abs(b.top + b.height / 2 - mid); if (d < bd) { bd = d; best = r; } });
    if (best !== curRow && performance.now() - vAt > 900) { curRow = best; markRow(); }
  }, { passive: true });
  addEventListener('resize', () => { if (panelOpen) layoutAll(); });


  /* focus rings in the viewer only for keyboard users */
  addEventListener('keydown', e => { if (/^(Tab|Arrow|Enter| )/.test(e.key)) R.classList.add('kbd'); }, true);
  addEventListener('pointerdown', () => R.classList.remove('kbd'), true);

  /* ---------- keyboard ---------- */
  addEventListener('keydown', e => {
    if (zoomOpen) {
      if (e.key === 'Escape') { e.preventDefault(); closeZoom(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); zoomStep(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); zoomStep(-1); }
      else if (e.key === 'Tab') trap(e, cfz);
      return;
    }
    if (panelOpen) {
      if (e.key === 'Escape') { e.preventDefault(); closePanel(); }
      else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); rowStep(curRow, e.key === 'ArrowRight' ? 1 : -1); }
      else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); goRow(e.key === 'ArrowDown' ? 1 : -1); }
      else if (e.key === 'Tab') trap(e, cf);
      return;
    }
    if (caseOpen >= 0) {
      if (e.key === 'Escape') { e.preventDefault(); closeCase(); }
      else if (e.key === 'Tab') trap(e, csp);
    }
  });

  /* ---------- in-page links, deep links and the Back button ---------- */
  function route(hash, first) {
    const [raw, sub] = hash.replace(/^#/, '').split('/');
    const id = raw.replace(/^case-/, ''), i = caseIndex(id);
    if (i >= 0) {
      if (first) $('highlights').scrollIntoView({ behavior: 'instant', block: 'start' });
      openCase(i, { fromHash: true });
      if (sub === 'evidence' || sub === 'work') requestAnimationFrame(() => openPanel(i, cases[i].querySelector('.see')));
      return true;
    }
    if (caseOpen >= 0) hideCase();
    if (/^t-/.test(raw) && $(raw)) {
      openNode(raw);
      $(raw).scrollIntoView({ behavior: first ? 'instant' : behavior(), block: 'start' });
      return true;
    }
    return false;
  }
  addEventListener('popstate', () => {
    pushed = false;
    if (!route(location.hash, false) && caseOpen >= 0) hideCase();
  });
  /* links such as "Read the case" in the timeline open the panel without scrolling */
  D.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.classList.contains('cd')) return;
    const h = a.getAttribute('href').slice(1), id = h.replace(/^case-/, '').split('/')[0];
    if (/^case-/.test(h) || (caseIndex(id) >= 0 && h === id)) {
      e.preventDefault();
      openCase(caseIndex(id), { opener: a });
    }
  });

  /* ---------- email: copy on click, mailto as fallback ---------- */
  const mail = $('mail'), copied = $('copied');
  let copyTimer = 0;
  mail.addEventListener('click', e => {
    if (!navigator.clipboard || !window.isSecureContext) return;
    e.preventDefault();
    const addr = mail.textContent.trim();
    navigator.clipboard.writeText(addr).then(() => {
      copied.textContent = 'Copied';
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => { copied.textContent = ''; }, 2000);
    }, () => { location.href = mail.href; });
  });

  /* ---------- cursor and the hidden 金 ---------- */
  const curEl = $('cur'), lit = $('lit'), hero = $('top');
  const HOT = 'a,button,.lg,[role="button"]';
  let tx = innerWidth * 0.72, ty = innerHeight * 0.45, gx = tx, gy = ty, heroVisible = true, raf = 0, cursorOn = false;
  let lastMove = performance.now(), idleTimer = 0;
  function setCursor() {
    cursorOn = fineMQ.matches && !reduce;
    R.classList.toggle('cc', cursorOn);
    startGlow();
  }
  addEventListener('pointermove', e => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    tx = e.clientX; ty = e.clientY;
    lastMove = performance.now();
    if (!cursorOn) return;
    curEl.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)';
    curEl.classList.add('show');
    startGlow();
    clearTimeout(idleTimer);
    idleTimer = setTimeout(startGlow, 3050);
  }, { passive: true });
  D.addEventListener('pointerover', e => {
    if (!cursorOn) return;
    curEl.classList.toggle('big', !!e.target.closest(HOT));
  });
  D.addEventListener('pointerleave', () => curEl.classList.remove('show'));
  D.documentElement.addEventListener('mouseleave', () => curEl.classList.remove('show'));
  addEventListener('blur', () => curEl.classList.remove('show'));
  /* The gold light follows the cursor. With no pointer movement for 3s, or on touch screens,
     it drifts on its own along a slow Lissajous path (about 30s per loop): a slow searchlight. Off under reduced motion. */
  function glow() {
    raf = 0;
    if (reduce || !heroVisible) return;
    const now = performance.now(), r = lit.getBoundingClientRect();
    const drifting = !cursorOn || now - lastMove > 3000;
    if (drifting) {
      const right = Math.min(r.right, innerWidth), cx = (r.left + right) / 2, cy = r.top + r.height * 0.52;
      const t = now / 30000 * 2 * Math.PI;
      tx = cx + (right - r.left) * 0.18 * Math.sin(t);
      ty = cy + r.height * 0.18 * Math.sin(2 * t + Math.PI / 3);
    }
    const k = drifting ? 0.03 : 0.12;
    gx += (tx - gx) * k; gy += (ty - gy) * k;
    lit.style.setProperty('--gx', (gx - r.left).toFixed(1) + 'px');
    lit.style.setProperty('--gy', (gy - r.top).toFixed(1) + 'px');
    const moving = Math.abs(tx - gx) > 0.3 || Math.abs(ty - gy) > 0.3;
    if (drifting || moving || !glow.settled) { glow.settled = !moving; raf = requestAnimationFrame(glow); }
  }
  function startGlow() { glow.settled = false; if (!raf) raf = requestAnimationFrame(glow); }
  setTimeout(startGlow, 3050);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => { heroVisible = es[0].isIntersecting; if (heroVisible) startGlow(); }).observe(hero);
  }
  addEventListener('scroll', () => { if (heroVisible) startGlow(); }, { passive: true });

  /* ---------- top bar on the opening: seal and RÉSUMÉ only until 40% of the opening is scrolled ---------- */
  function updateBarMin() { bar.classList.toggle('min', scrollY < hero.offsetHeight * 0.4); }
  addEventListener('scroll', updateBarMin, { passive: true });
  addEventListener('resize', updateBarMin);
  updateBarMin();
  fineMQ.addEventListener('change', setCursor);

  /* ---------- small screens: the top bar hides on scroll down, returns on scroll up ---------- */
  const smallMQ = matchMedia('(max-width: 767px)');
  let lastY = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (!smallMQ.matches || panelOpen || caseOpen >= 0) { bar.classList.remove('away'); lastY = y; return; }
    if (Math.abs(y - lastY) < 6) return;
    bar.classList.toggle('away', y > lastY && y > bar.offsetHeight && !bar.contains(D.activeElement));
    lastY = y;
  }, { passive: true });
  bar.addEventListener('focusin', () => bar.classList.remove('away'));

  /* ---------- case files ----------
     Cards filter by ability; one for each ability shows first, "See all" adds the rest. A card opens a full-screen sheet:
     chapter band, three steps that build the drawing, and "Up next" at the foot. Opening pushes #how-<slug>. */
  const kf = $('cases');
  if (kf) {
    const kItems = [...kf.querySelectorAll('.kfc')], kEntries = [...kf.querySelectorAll('.kfe')];
    const kSlugs = kEntries.map(e => e.id.replace(/^how-/, ''));
    const kChips = [...kf.querySelectorAll('.kfchip')], kMore = $('kfmore');
    const kd = $('kfd'), kp = $('kfp'), kStep = $('kfstep'), kUp = $('kfup'), kHint = $('kfhint');
    let kFilter = 'all', kAll = false, kOpen = -1, kAt = 1, kPushed = false, kReturn = null, kRaf = 0;
    /* before "See all": one case for each ability (.kftop) */
    const shown = li => (kFilter === 'all' ? (kAll || li.classList.contains('kftop')) : li.dataset.g === kFilter);
    function applyFilter(animate) {
      kItems.forEach((li, i) => {
        const was = !li.hidden, on = shown(li);
        li.hidden = !on;
        li.classList.remove('rise');
        if (animate && on && !was && !reduce) { li.style.animationDelay = (i % 6) * 0.05 + 's'; void li.offsetWidth; li.classList.add('rise'); }
      });
      kItems.filter(li => !li.hidden).forEach((li, i) => { li.querySelector('.kfn').textContent = String(i + 1).padStart(2, '0'); });
      kMore.hidden = kFilter !== 'all' || kAll;
      kMore.setAttribute('aria-expanded', String(kAll));
    }
    glide(kf.querySelector('.kfchips'), kChips, k => press1(kChips, k));
    kChips.forEach(c => c.addEventListener('click', () => { kFilter = c.dataset.f; applyFilter(true); }));
    kMore.addEventListener('click', () => {
      const before = kItems.map(li => li.hidden);
      kAll = true; applyFilter(true);
      const first = kItems.find((li, i) => before[i] && !li.hidden);
      if (first) first.querySelector('a').focus({ preventScroll: true });
    });
    applyFilter(false);
    /* the reading order for "Up next": the cards as shown; a case opened from a link that isn't shown reads through all */
    const kOrder = () => {
      const o = kItems.map((li, i) => (li.hidden ? -1 : i)).filter(i => i >= 0);
      return o.includes(kOpen) ? o : kItems.map((_, i) => i);
    };
    function countUp(el) {
      cancelAnimationFrame(kRaf);
      const a = +el.dataset.from, b = +el.dataset.to, fmt = v => Math.round(v).toLocaleString('en-US');
      if (reduce) { el.textContent = fmt(b); return; }
      const t0 = performance.now();
      const tick = t => {
        const p = Math.min(1, (t - t0) / 1400);
        el.textContent = fmt(a + (b - a) * (1 - Math.pow(1 - p, 3)));
        if (p < 1) kRaf = requestAnimationFrame(tick);
      };
      kRaf = requestAnimationFrame(tick);
    }
    function setStep(n) {
      const e = kEntries[kOpen];
      if (!e) return;
      kAt = n;
      e.querySelectorAll('.kfs').forEach(s => {
        const on = +s.dataset.n === n;
        s.classList.toggle('on', on);
        s.querySelector('.kfsx').hidden = !on;
        s.querySelector('.kfsb').setAttribute('aria-expanded', String(on));
      });
      const v = e.querySelector('.kfvis');
      [1, 2, 3].forEach(k => v.classList.toggle('r' + k, k <= n));
      const c = v.querySelector('.kfcount');
      if (c) { if (n === 3) countUp(c); else { cancelAnimationFrame(kRaf); c.textContent = (+c.dataset.from).toLocaleString('en-US'); } }
      kStep.hidden = n === 3;
      kUp.classList.toggle('beckon', n === 3);
      kHint.innerHTML = n === 3 ? 'That’s the case. Keep going <span class="ar" aria-hidden="true">→</span>' : '';
    }
    function fillNav() {
      const o = kOrder(), at = o.indexOf(kOpen), nx = o[(at + 1) % o.length];
      $('kfpos').textContent = 'Case ' + (at + 1) + ' of ' + o.length;
      $('kfdots').innerHTML = o.length > 1 && o.length <= 14 ? o.map(i => '<i' + (i === kOpen ? ' class="on"' : '') + '></i>').join('') : '';
      const nxItem = kItems[nx];
      kUp.dataset.to = String(o.length > 1 ? nx : -1);
      $('kfupi').src = nxItem.querySelector('img').getAttribute('src');
      $('kfupk').textContent = o.length > 1 ? 'Up next · ' + nxItem.querySelector('.kfch').textContent.split(' · ')[0] : 'Back to all cases';
      $('kfupn').textContent = o.length > 1 ? nxItem.querySelector('.kft').textContent : 'See every case';
      kUp.setAttribute('aria-label', o.length > 1 ? 'Next case: ' + nxItem.querySelector('.kft').textContent : 'Back to all cases');
    }
    function openK(i, opts = {}) {
      if (i < 0 || i >= kEntries.length) return;
      const wasOpen = kOpen >= 0;
      if (!wasOpen) kReturn = opts.opener || kItems[i].querySelector('a');
      kOpen = i;
      kEntries.forEach((e, k) => e.classList.toggle('on', k === i));
      const e = kEntries[i];
      kd.setAttribute('aria-labelledby', e.id + '-h');
      kd.removeAttribute('aria-label');
      kp.dataset.g = e.dataset.g;
      e.querySelectorAll('img[data-src]').forEach(img => { img.src = img.dataset.src; img.removeAttribute('data-src'); });
      const v = e.querySelector('.kfvis');
      v.classList.remove('r1', 'r2', 'r3');
      const h = '#how-' + kSlugs[i];
      if (opts.fromHash) kPushed = false;
      else if (!wasOpen) { history.pushState({ sjHow: 1 }, '', h); kPushed = true; }
      else history.replaceState(history.state, '', h);
      if (!wasOpen) { kd.classList.add('open'); R.classList.add('locked'); }
      else { kp.style.animation = 'none'; void kp.offsetWidth; kp.style.animation = ''; }
      kp.scrollTop = 0;
      fillNav();
      void v.offsetWidth;
      setStep(1);
      kp.focus({ preventScroll: true });
      gcEvent('view-how-' + kSlugs[i], 'Case file opened: ' + kSlugs[i]);
    }
    function hideK() {
      if (kOpen < 0) return;
      const i = kOpen;
      kOpen = -1;
      cancelAnimationFrame(kRaf);
      kd.classList.remove('open');
      kEntries.forEach(e => e.classList.remove('on'));
      R.classList.remove('locked');
      const back = kReturn || kItems[i].querySelector('a');
      if (back && back.offsetParent !== null) back.focus({ preventScroll: true });
    }
    function closeK() {
      if (kOpen < 0) return;
      if (kPushed) { kPushed = false; history.back(); return; }
      setHash('');
      hideK();
    }
    kItems.forEach((li, i) => li.querySelector('a').addEventListener('click', ev => { ev.preventDefault(); openK(i, { opener: ev.currentTarget }); }));
    kEntries.forEach(e => e.querySelectorAll('.kfsb').forEach(b => b.addEventListener('click', () => setStep(+b.closest('.kfs').dataset.n))));
    kStep.addEventListener('click', () => setStep(Math.min(3, kAt + 1)));
    kUp.addEventListener('click', () => { const t = +kUp.dataset.to; if (t >= 0) openK(t); else closeK(); });
    $('kfclose').addEventListener('click', closeK);
    addEventListener('keydown', ev => {
      if (kOpen < 0) return;
      if (ev.key === 'Escape') { ev.preventDefault(); closeK(); }
      else if (ev.key === 'Tab') trap(ev, kp);
      else if (ev.key === 'ArrowRight' && kAt < 3) { ev.preventDefault(); setStep(kAt + 1); }
      else if (ev.key === 'ArrowLeft' && kAt > 1) { ev.preventDefault(); setStep(kAt - 1); }
    });
    const kRoute = (hash, first) => {
      const m = /^#how-(.+)$/.exec(hash || ''), i = m ? kSlugs.indexOf(m[1]) : -1;
      if (i >= 0) { if (first) kf.scrollIntoView({ behavior: 'instant', block: 'start' }); openK(i, { fromHash: true }); return true; }
      return false;
    };
    addEventListener('popstate', () => { kPushed = false; if (!kRoute(location.hash, false)) hideK(); });
    if (location.hash) requestAnimationFrame(() => kRoute(location.hash, true));
  }


  /* ---------- highlights: the page holds while the row of cards travels sideways ----------
     Scrolling down moves the row left one to one, from the first card to the last; then the page goes on.
     There is one position, the page's own scroll: a sideways swipe, a drag and Tab all move that. */
  const hl = $('highlights'), stage = $('hlstage'), lis = [...hl.querySelectorAll('.card')];
  let hzOn = false, step = 0, span = 0, wide = 0, room = 0, rowAt = 0, speed = 0, hzRaf = 0, hzT = 0, pull = null, pulled = false, sizeKey = '';
  const held = y => Math.max(0, Math.min(span, y));
  const rowGoal = () => held(scrollY - hl.offsetTop);
  const moveTo = (x, soft) => scrollTo({ top: hl.offsetTop + held(x), behavior: soft ? behavior() : 'instant' });
  /* The cards overlap: each lies over the one before. At the left margin a card slows, shrinks a little and darkens while the
     next slides over it. Moving draws the row slightly closer together and stopping lets it breathe out again, with no bounce;
     cards further right follow a touch later. */
  const press = lis.map(() => ({ u: 0, v: 0 }));
  const placeRow = () => lis.forEach((li, i) => {
    const p = i - rowAt / step, u = press[i].u, sink = Math.min(1, Math.max(0, -p));
    const x = p < 0 ? p * step * 0.5 : p * step * (1 - 0.06 * u);
    li.style.transform = `translate3d(${x.toFixed(2)}px,0,0) scale(${((1 - 0.06 * sink) * (1 - 0.012 * Math.abs(u))).toFixed(4)})`;
    li.firstElementChild.style.setProperty('--dim', (0.45 * sink).toFixed(3));
  });
  const springRow = dt => {
    const want = Math.max(-1, Math.min(1, speed / 2.4));
    let busy = false;
    press.forEach((s, i) => {
      const K = 70 - 7 * Math.max(0, Math.min(4, i - rowAt / step)), C = 2 * Math.sqrt(K);      // critically damped: it never overshoots
      for (let t = dt / 1000; t > 0; t -= 0.004) { const h = Math.min(0.004, t); s.v += (K * (want - s.u) - C * s.v) * h; s.u += s.v * h; }
      if (Math.abs(want) < 0.004 && Math.abs(s.u) < 0.002 && Math.abs(s.v) < 0.01) s.u = s.v = 0; else busy = true;
    });
    return busy;
  };
  function hzMeasure() {
    const on = !reduce;
    if (on !== hzOn) { hzOn = on; R.classList.toggle('hz', on); sizeKey = ''; }
    if (!on) { hl.style.height = ''; lis.forEach(li => { li.style.transform = ''; }); return; }
    const key = innerWidth + 'x' + stage.offsetHeight;
    if (key === sizeKey) return;
    sizeKey = key;
    wide = lis[0].offsetWidth;
    step = Math.round(wide * 0.88);
    room = lis[0].parentElement.clientWidth;
    span = Math.max(0, step * (lis.length - 1) + wide - room);      // the last card ends on the right margin
    stage.style.setProperty('--vis', step + 'px');
    hl.style.height = stage.offsetHeight + span + 'px';
    rowAt = rowGoal();
    placeRow();
  }
  function hzFrame(t) {
    hzRaf = 0;
    if (!hzOn) return;
    const dt = Math.min(50, t - hzT || 16); hzT = t;
    const goal = rowGoal(), gap = goal - rowAt, was = rowAt;
    rowAt = pull && pulled ? goal : Math.abs(gap) < 0.2 ? goal : rowAt + gap * (1 - Math.exp(-dt / 105));
    speed += ((dt ? (rowAt - was) / dt : 0) - speed) * Math.min(1, dt / 90);
    if (rowAt === goal && Math.abs(speed) < 0.01) speed = 0;
    const busy = springRow(dt);
    placeRow();
    if (rowAt !== goal || busy || speed) hzRaf = requestAnimationFrame(hzFrame);
  }
  const runRow = () => { if (!hzRaf) { hzT = performance.now(); hzRaf = requestAnimationFrame(hzFrame); } };
  addEventListener('scroll', runRow, { passive: true });
  addEventListener('resize', () => { hzMeasure(); runRow(); });
  reduceMQ.addEventListener('change', hzMeasure);
  stage.addEventListener('wheel', e => {
    if (!hzOn || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();                                            // also keeps a sideways swipe from going Back
    moveTo(rowGoal() + (e.deltaMode ? e.deltaX * 33 : e.deltaX));
  }, { passive: false });
  stage.addEventListener('dragstart', e => e.preventDefault());
  stage.addEventListener('pointerdown', e => {
    pulled = false;
    if (!hzOn || e.button || !e.isPrimary || !e.target.closest('.cards')) return;
    pull = { id: e.pointerId, x0: e.clientX, y0: e.clientY, from: 0, trail: [[e.timeStamp, e.clientX]] };
  });
  addEventListener('pointermove', e => {
    if (!pull || e.pointerId !== pull.id) return;
    if (!pulled) {
      const dx = Math.abs(e.clientX - pull.x0);
      if (dx < 6 || dx < Math.abs(e.clientY - pull.y0)) return;
      pulled = true; stage.classList.add('held');
      pull.x0 = e.clientX; pull.from = rowAt;                        // caught while gliding: carry on from here
    }
    moveTo(pull.from - (e.clientX - pull.x0));
    pull.trail.push([e.timeStamp, e.clientX]); if (pull.trail.length > 6) pull.trail.shift();
  });
  const letGo = e => {
    if (!pull || e.pointerId !== pull.id) return;
    const g = pull; pull = null;
    stage.classList.remove('held');
    if (!pulled) return;
    const [ta, xa] = g.trail[0], [tb, xb] = g.trail[g.trail.length - 1];
    if (tb > ta && e.timeStamp - tb < 80) moveTo(rowGoal() - (xb - xa) / (tb - ta) * 220);
    runRow();
    setTimeout(() => { pulled = false; }, 0);
  };
  addEventListener('pointerup', letGo);
  addEventListener('pointercancel', letGo);
  stage.addEventListener('click', e => { if (pulled) { e.preventDefault(); e.stopPropagation(); } }, true);
  /* Tab: the page stays held and the row turns to the focused card. The browser's own scroll-into-view is undone,
     because it cannot place an element inside a held section. */
  const turnTo = (i, from) => moveTo(Math.max(i * step + wide - room, Math.min(i * step, from)));
  stage.addEventListener('keydown', e => {
    if (!hzOn || e.key !== 'Tab') return;
    const i = lis.indexOf(e.target.closest('.card')), n = i + (e.shiftKey ? -1 : 1);
    if (i < 0 || !lis[n]) return;
    e.preventDefault();
    cards[n].focus({ preventScroll: true });
    turnTo(n, rowGoal());
  });
  stage.addEventListener('focusin', e => {
    const i = lis.indexOf(e.target.closest('.card'));
    if (!hzOn || i < 0 || !R.classList.contains('kbd') || stage.contains(e.relatedTarget)) return;
    const from = rowGoal();
    requestAnimationFrame(() => turnTo(i, from));
  });
  hzMeasure();

  /* ---------- liquid glass on every capsule and round button ----------
     The light in the glass follows the pointer, and a press makes it swell by a few pixels under the finger.
     The rim is drawn for each size and shows in every browser. In Chromium the glass also bends what is behind it. */
  const light = e => {
    const g = e.target.closest && (e.target.closest('.glass') || (e.target.closest('.cd') || R).querySelector('.copen'));
    if (!g || !(e.type === 'pointerdown' || g.matches(':hover') || g.closest('.cd'))) return;
    const r = g.getBoundingClientRect();
    g.style.setProperty('--lx', (e.clientX - r.left).toFixed(0) + 'px');
    g.style.setProperty('--ly', (e.clientY - r.top).toFixed(0) + 'px');
    if (e.type === 'pointerdown') g.style.setProperty('--grow', (1 + (e.pointerType === 'touch' ? 8 : 5) / Math.max(g.offsetWidth, g.offsetHeight)).toFixed(3));
  };
  D.addEventListener('pointermove', light, { passive: true });
  D.addEventListener('pointerdown', light, { passive: true });
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(es => es.forEach(({ target: el }) => {
      const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
      if (!w || !h) return;
      const rad = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, h / 2, w / 2);
      el.style.setProperty('--rim', 'url(' + rimFor(w, h, rad) + ')');
      if (bends) el.style.setProperty('--lens', 'url(#' + lensFor(w, h, rad).id + ')');
    }));
    D.querySelectorAll('.glass').forEach(el => ro.observe(el));
  }

  /* ---------- depth: the opening's layers fold under the name ----------
     Speeds as a share of the scroll: the 金 0.45 (farthest), the name 0.2 (top sheet, lingers),
     the line 0.85, the description 1.0, "See how I work" 1.15. Each faster layer slides up and tucks under the one above;
     the part that has gone under fades out through a soft mask. The logo row moves with the page, no easing,
     and its solid band rises like a curtain over the name and the 金.
     Uses the CSS translate property, so the entrance and writing animations (which use transform) are untouched.
     Off under reduced motion. */
  const intro = D.querySelector('.hero .intro');
  const nameEl = D.querySelector('.hero .namerow');
  const stack = ['.pos', '.who', '.hcta'].map(q => intro && intro.querySelector(q)).filter(Boolean);
  const far = [...hero.querySelectorAll('.g')];
  const V = { name: 0.2, far: 0.45, stack: [0.85, 1, 1.15] };
  let base = null, pyNow = scrollY, pyRaf = 0;
  const measure = () => {
    if (!nameEl) return;
    const all = [nameEl, ...stack];
    all.forEach(el => { el.style.translate = ''; });
    base = all.map(el => ({ top: el.offsetTop, h: el.offsetHeight }));
  };
  function depth() {
    pyRaf = 0;
    if (!base) measure();
    if (!base) return;
    const target = reduce ? 0 : Math.min(scrollY, hero.offsetHeight);
    const instant = window.__sjDepthInstant === true;
    pyNow = instant ? target : pyNow + (target - pyNow) * 0.18;
    if (Math.abs(target - pyNow) < 0.1) pyNow = target;
    const y = pyNow;
    if (reduce) {
      [nameEl, ...stack, ...far].forEach(el => { el.style.translate = ''; el.style.opacity = ''; el.style.removeProperty('--cut'); });
      return;
    }
    far.forEach(el => { el.style.translate = '0 ' + ((1 - V.far) * y).toFixed(2) + 'px'; });
    const tn = (1 - V.name) * y;
    nameEl.style.translate = '0 ' + tn.toFixed(2) + 'px';
    let line = base[0].top + base[0].h + tn;           // the lower edge of everything above, in .intro coordinates
    stack.forEach((el, i) => {
      const t = (1 - V.stack[i]) * y, b = base[i + 1], top = b.top + t;
      el.style.translate = '0 ' + t.toFixed(2) + 'px';
      const cut = line - top;
      el.style.setProperty('--cut', Math.max(-40, cut).toFixed(1) + 'px');
      el.style.opacity = (1 - 0.25 * Math.min(1, Math.max(0, cut / b.h))).toFixed(3);
      line = Math.max(line, top + b.h);
    });
    if (pyNow !== target) pyRaf = requestAnimationFrame(depth);
  }
  const startDepth = () => { if (!pyRaf) pyRaf = requestAnimationFrame(depth); };
  addEventListener('scroll', startDepth, { passive: true });
  let dT = 0;
  addEventListener('resize', () => { clearTimeout(dT); dT = setTimeout(() => { measure(); startDepth(); }, 120); });
  reduceMQ.addEventListener('change', startDepth);
  if (D.fonts && D.fonts.ready) D.fonts.ready.then(() => { measure(); startDepth(); });
  startDepth();

  /* ---------- depth further down: small offsets as each block passes the middle of the screen ----------
     Negative = the piece moves a little slower than the page (farther away). Pixel offsets for whole blocks;
     "up" caps the upward move so the Contact 金 is never cut by the top of its section;
     percentage offsets for photos and drawings, which sit oversized inside their frames. Wider screens only; off under reduced motion. */
  const drift = [
    ...[...D.querySelectorAll('.hlh, .kfhd, .bridge p:not(.bsub)')].map(el => ({ el, f: -0.06 })),
    ...[...D.querySelectorAll('.kfn')].map(el => ({ el, f: -0.05 })),
    ...[...D.querySelectorAll('.kfcv')].map(el => ({ el, f: -0.025 })),
    ...[...D.querySelectorAll('.close .g.found')].map(el => ({ el, f: -0.2, up: 0.03 })),
    ...[...D.querySelectorAll('.cd .cimg, .kfcv img')].map(el => ({ el, pct: el.matches('.cimg') ? 8 : 6, ref: el.parentElement }))
  ];
  drift.forEach(d => { d.t = 0; });
  let drRaf = 0, drOn = false;
  function driftFrame() {
    drRaf = 0;
    const on = !reduce && !smallMQ.matches;
    if (on !== drOn) { drOn = on; R.classList.toggle('drift', on); if (!on) drift.forEach(d => { d.el.style.translate = ''; d.t = 0; }); }
    if (!on) return;
    const vh = innerHeight, mid = vh / 2;
    const reads = drift.map(d => {
      const r = (d.ref || d.el).getBoundingClientRect();
      const top = r.top - (d.ref ? 0 : d.t);
      if (top > vh * 1.2 || top + r.height < -vh * 0.2) return null;
      return top + r.height / 2 - mid;
    });
    drift.forEach((d, i) => {
      const off = reads[i];
      if (off === null) return;
      if (d.pct) d.el.style.translate = '0 ' + (Math.max(-1, Math.min(1, off / vh)) * d.pct).toFixed(2) + '%';
      else { d.t = d.up ? Math.max(-d.up * vh, off * d.f) : off * d.f; d.el.style.translate = '0 ' + d.t.toFixed(2) + 'px'; }
    });
  }
  const startDrift = () => { if (!drRaf) drRaf = requestAnimationFrame(driftFrame); };
  addEventListener('scroll', startDrift, { passive: true });
  addEventListener('resize', startDrift);
  reduceMQ.addEventListener('change', startDrift);
  smallMQ.addEventListener('change', startDrift);
  startDrift();

  /* ---------- headlines rise line by line as they come into view ----------
     Each word sits in its own clipped box; words on the same visual line share a delay, so a line rises as one. */
  const riseEls = [...D.querySelectorAll('.hlh h2, .kfb, .kfhd h2, .bridge p:not(.bsub), .close h2')];
  if (!reduce && 'IntersectionObserver' in window && riseEls.length) {
    const wrapWords = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = D.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(t => {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.appendChild(D.createTextNode(t)); return; }
            const w = D.createElement('span'), i = D.createElement('span');
            w.className = 'rw'; i.className = 'rwi'; i.textContent = t; w.appendChild(i); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) wrapWords(n);
      });
    };
    const setDelays = el => {
      let top = null, line = -1;
      el.querySelectorAll('.rw').forEach(w => {
        const t = Math.round(w.offsetTop);
        if (top === null || Math.abs(t - top) > 4) { top = t; line++; }
        w.style.setProperty('--ln', line);
      });
    };
    riseEls.forEach(el => { wrapWords(el); el.classList.add('rise-on'); setDelays(el); });
    let rT = 0;
    addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(() => riseEls.forEach(setDelays), 150); });
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('risen'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -12% 0px' });
    riseEls.forEach(el => io.observe(el));
  }

  /* ---------- start ---------- */
  setCursor();
  update();
  if (location.hash && location.hash !== '#') requestAnimationFrame(() => route(location.hash, true));
})();
