// Touch/stylus tracing canvas with a real overlap measurement against the rendered glyph.
const FONT = { arabic: "'Noto Naskh Arabic', serif", coptic: "'Noto Sans Coptic', sans-serif", syriac: "'Noto Sans Syriac', sans-serif" };

export function mountTrace(host, glyph, course) {
  host.innerHTML = `<div class="trace-wrap"><div class="trace-guide script-${course.script}">${glyph}</div><canvas aria-label="Handwriting area"></canvas></div>`;
  const wrap = host.firstElementChild, guide = wrap.firstElementChild, cv = wrap.querySelector('canvas');
  const ctx = cv.getContext('2d');
  const strokes = [];
  let cur = null;
  const size = () => { const r = wrap.getBoundingClientRect(); const d = window.devicePixelRatio || 1; cv.width = r.width * d; cv.height = r.height * d; ctx.setTransform(d, 0, 0, d, 0, 0); redraw(); };
  const color = () => getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#222';
  function redraw() {
    const r = wrap.getBoundingClientRect(); ctx.clearRect(0, 0, r.width, r.height);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = color();
    for (const s of strokes) { ctx.beginPath(); s.forEach((p, i) => { ctx.lineWidth = 6 + (p.p || 0.5) * 6; i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); }); ctx.stroke(); }
  }
  const pos = e => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, p: e.pressure || 0.5 }; };
  cv.addEventListener('pointerdown', e => { e.preventDefault(); cv.setPointerCapture(e.pointerId); cur = [pos(e)]; strokes.push(cur); });
  cv.addEventListener('pointermove', e => { if (!cur) return; e.preventDefault(); const evs = e.getCoalescedEvents?.() || [e]; evs.forEach(x => cur.push(pos(x))); redraw(); });
  const end = () => { cur = null; };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  requestAnimationFrame(size);
  window.addEventListener('resize', size);

  function mask(drawFn) {
    const r = wrap.getBoundingClientRect(); const W = 160, H = 160;
    const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    x.scale(W / r.width, H / r.height); drawFn(x, r);
    const d = x.getImageData(0, 0, W, H).data; const m = new Uint8Array(W * H);
    for (let i = 0; i < m.length; i++) m[i] = d[i * 4 + 3] > 40 ? 1 : 0;
    return m;
  }
  function glyphMask(extra) {
    return mask((x, r) => {
      const gs = getComputedStyle(guide);
      x.font = `${gs.fontSize} ${FONT[course.script] || gs.fontFamily}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#000'; x.strokeStyle = '#000';
      x.direction = course.dir === 'rtl' ? 'rtl' : 'ltr';
      x.fillText(glyph, r.width / 2, r.height / 2 + 4);
      if (extra) { x.lineWidth = extra; x.lineJoin = 'round'; x.strokeText(glyph, r.width / 2, r.height / 2 + 4); }
    });
  }
  function inkMask(width) {
    return mask(x => { x.lineCap = 'round'; x.lineJoin = 'round'; x.lineWidth = width; x.strokeStyle = '#000'; for (const s of strokes) { x.beginPath(); s.forEach((p, i) => (i ? x.lineTo(p.x, p.y) : x.moveTo(p.x, p.y))); x.stroke(); } });
  }
  return {
    clear() { strokes.length = 0; redraw(); },
    toggleGuide() { guide.style.opacity = guide.style.opacity === '0' ? '' : '0'; },
    score() {
      const g = glyphMask(0), gThick = glyphMask(22), ink = inkMask(8), inkThick = inkMask(26);
      let inkN = 0, inkOn = 0, gN = 0, gCov = 0;
      for (let i = 0; i < g.length; i++) { if (ink[i]) { inkN++; if (gThick[i]) inkOn++; } if (g[i]) { gN++; if (inkThick[i]) gCov++; } }
      return { ink: inkN, precision: inkN ? inkOn / inkN : 0, recall: gN ? gCov / gN : 0 };
    },
  };
}
