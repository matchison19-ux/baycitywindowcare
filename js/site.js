/* Run fn once when el first comes on screen. Nothing is hidden beforehand, so text can never get stuck invisible. */
window.bcSeen = (el, fn) => { if (!el || !window.IntersectionObserver) return; const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); fn(el); } }); io.observe(el); };
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
gsap.registerPlugin(ScrollTrigger);

/* Phones with larger text can draw headings far bigger than asked. Measure each one and bring it back to size. */
window.bcTune = () => {
  if (!matchMedia('(max-width: 820px)').matches) return;
  const pen = document.createElement('canvas').getContext('2d');
  $$('h1,h2,.big,.total strong,.pool-sum strong,.panes b,.mq span,blockquote,.next b,.est strong,.home b,.home strong,dt,.dealbar b').forEach(el => {
    if (!el.offsetParent) return;
    const st = getComputedStyle(el), want = +st.getPropertyValue('--fs'); if (!want) return;
    const t = $('.ln>span', el) || $('.w', el) || $('.n', el) || el, word = t.textContent.trim(); if (!word) return;
    pen.font = `${st.fontWeight} 100px ${st.fontFamily}`;
    const em = pen.measureText(word).width / 100 + (parseFloat(st.letterSpacing) / parseFloat(st.fontSize) || 0) * word.length;
    const seen = () => { const old = t.getAttribute('style'); t.style.display = 'inline-block'; t.style.whiteSpace = 'nowrap'; t.style.width = 'max-content'; t.style.padding = '0'; t.style.border = '0'; const w = t.offsetWidth; old === null ? t.removeAttribute('style') : t.setAttribute('style', old); return w / em; };
    let set = want; el.style.fontSize = want + 'px';
    const first = seen(), goal = Math.min(first, want * 1.12);
    for (let i = 0; i < 3; i++) { const s = seen(); if (Math.abs(s - goal) < .6) break; set = Math.min(want * 1.3, Math.max(want * .5, set * goal / s)); el.style.fontSize = set.toFixed(2) + 'px'; }
  });
};
ScrollTrigger.config({ ignoreMobileResize: true });

window.bcHome = () => {
/* ---------- Hero: one squeegee pull clears the soap ---------- */
{
  const soap = $('#soap'), l = $('#pull line');
  if (calm) soap.remove();
  else {
    const o = { p: 0 }, S = 12, pics = $$('#glass img');
    const pull = () => gsap.to(o, { p: 1, duration: 1.5, delay: .35, ease: 'power2.inOut', onUpdate: () => { const x = -4 + o.p * (108 + S); soap.style.clipPath = `polygon(${x}% 0,120% 0,120% 100%,${x - S}% 100%)`; l.setAttribute('x1', x); l.setAttribute('x2', x - S); }, onComplete: () => { soap.remove(); $('#pull').remove(); } });
    Promise.race([Promise.all(pics.map(i => i.decode().catch(() => {}))), new Promise(r => setTimeout(r, 2500))]).then(pull);
    gsap.from('.ln>span', { yPercent: 110, duration: 1, ease: 'power4.out', stagger: .09, delay: .1 });
    gsap.from('.sub,.hero .row', { y: 24, opacity: 0, duration: .8, ease: 'power3.out', stagger: .1, delay: .6 });
    gsap.to('#glass', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });
  }
}

/* ---------- Price: a house that grows ---------- */
{
  const PR = { 1: 180, 2: 250, 3: 300, 4: 350, 5: 400 }, NS = 'http://www.w3.org/2000/svg', svg = $('#house');
  const el = (t, a, p = svg) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); p.append(n); return n; };
  const RM = 88, DOOR = 92, BASE = 372, TOP = 236;
  el('circle', { cx: 566, cy: 146, r: 44, fill: '#fff' });
  const body = el('rect', { y: TOP, height: BASE - TOP, fill: '#fff' }), roof = el('path', { fill: '#05213A' }), g = el('g', {}), ground = el('rect', { x: -42, y: BASE, width: 1500, height: 8, fill: '#05213A' });
  const door = el('g', {}, g); el('rect', { x: 20, y: 274, width: 50, height: 98, fill: '#24507A' }, door); el('circle', { cx: 60, cy: 326, r: 4, fill: '#EDC36F' }, door);
  const wins = [1, 2, 3, 4, 5].map(i => { const w = el('g', {}, g), x = DOOR + (i - 1) * RM + 4;
    el('rect', { x, y: 262, width: 70, height: 66, fill: '#05213A' }, w); el('rect', { x: x + 5, y: 267, width: 60, height: 56, fill: '#BFD8EA' }, w);
    const c = el('clipPath', { id: 'wc' + i }, w); el('rect', { x: x + 5, y: 267, width: 60, height: 56 }, c);
    const gl = el('g', { 'clip-path': `url(#wc${i})` }, w); w.sh = el('polygon', { points: `${x - 40},323 ${x - 10},267 ${x + 8},267 ${x - 22},323`, fill: '#fff' }, gl);
    el('rect', { x: x + 33, y: 267, width: 4, height: 56, fill: '#05213A' }, w); el('rect', { x: x - 3, y: 326, width: 76, height: 7, fill: '#D7AE5C' }, w); w.o = `${x + 35} 330`; return w; });
  const st = { w: 0, a: 300 }, amt = $('#amt');
  const draw = () => { const w = st.w, x = 320 - w / 2; body.setAttribute('x', x); body.setAttribute('width', w); g.setAttribute('transform', `translate(${x} 0)`); roof.setAttribute('d', `M${x - 24} ${TOP + 8} L${x + 40} ${TOP - 78} H${x + w - 40} L${x + w + 24} ${TOP + 8} Z`); };
  const glint = i => gsap.fromTo(wins[i].sh, { attr: { transform: 'translate(0 0)' } }, { attr: { transform: 'translate(150 0)' }, duration: .8, ease: 'power2.inOut' });
  const set = first => {
    const n = +$('input[name=beds]:checked').value, x = $('#extra').checked, val = PR[n] + (x ? 50 : 0), D = calm || first ? 0 : .7;
    gsap.to(st, { w: DOOR + n * RM + 6, duration: D, ease: 'back.out(1.5)', onUpdate: draw, onComplete: draw }); draw();
    gsap.to(st, { a: val, duration: D, ease: 'power3.out', overwrite: false, onUpdate: () => amt.textContent = Math.round(st.a), onComplete: () => amt.textContent = val });
    wins.forEach((w, i) => { gsap.to(w, { scale: i < n ? 1 : 0, opacity: i < n ? 1 : 0, svgOrigin: w.o, duration: D * .8, delay: i < n && D ? i * .04 : 0, ease: i < n ? 'back.out(2)' : 'power2.in' }); if (i < n && !calm) gsap.delayedCall(D * .6 + i * .09, glint, [i]); });
    $('#pre').textContent = x ? 'about' : 'from';
    const home = n === 1 ? 'a unit or 1 bedroom home' : `a ${n} bedroom home`;
    $('#smsBtn').href = 'sms:0419460386?&body=' + encodeURIComponent(`Hi Michael, can I please get a quote for ${home}${x ? ' with a second living area' : ''}? My suburb is `);
  };
  st.w = DOOR + 3 * RM + 6; set(true);
  $$('#price input').forEach(i => i.addEventListener('change', () => set()));
  if (!calm) ScrollTrigger.create({ trigger: '#house', start: 'top 75%', once: true, onEnter() { st.w = DOOR; st.a = 0; wins.forEach(w => gsap.set(w, { svgOrigin: w.o, scale: 0, opacity: 0 })); set(); } });
}

/* ---------- Reviews ---------- */
{
  const rail = $('#rail'), step = d => rail.scrollBy({ left: d * (rail.firstElementChild.offsetWidth + 20), behavior: calm ? 'auto' : 'smooth' });
  $('#prev').onclick = () => step(-1); $('#next').onclick = () => step(1);
  const n = rail.children.length, back = $('#rback'), next = $('#rnext'), at = () => rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 4 ? n - 1 : Math.round(rail.scrollLeft / (rail.firstElementChild.offsetWidth + 20));
  const count = () => { const i = at(); $('#rcount').textContent = `${i + 1} of ${n}`; back.disabled = i === 0; next.innerHTML = i === n - 1 ? 'Back to first' : 'Next review &#8594;'; };
  back.onclick = () => step(-1); next.onclick = () => at() === n - 1 ? rail.scrollTo({ left: 0, behavior: calm ? 'auto' : 'smooth' }) : step(1);
  rail.addEventListener('scroll', count, { passive: true }); count();
  // a small nudge the first time it is seen, so it is clear the row slides
  if (!calm) ScrollTrigger.create({ trigger: rail, start: 'top 55%', once: true, onEnter() { if (rail.scrollLeft > 4) return; const free = () => { gsap.killTweensOf(rail); rail.style.scrollSnapType = ''; }; rail.style.scrollSnapType = 'none'; rail.addEventListener('pointerdown', free, { once: true }); gsap.timeline({ delay: .9, onComplete: free }).to(rail, { scrollLeft: 90, duration: .5, ease: 'power2.out' }).to(rail, { scrollLeft: 0, duration: .6, ease: 'power2.inOut' }); } });
  rail.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } });
}

/* ---------- Scroll scenes ---------- */
if (!calm) {
  // statement: every word starts smudged and comes clear
  const big = $('#big'); const wrap = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/\s+/).filter(Boolean).forEach(w => { const s = document.createElement('span'); s.className = 'w'; s.textContent = w; f.append(s, ' '); }); c.replaceWith(f); } else wrap(c); }); };
  wrap(big);
  gsap.timeline({ scrollTrigger: matchMedia('(max-width: 820px)').matches ? { trigger: '#big', start: 'top 92%', end: 'bottom 62%', scrub: .3 } : { trigger: '#weird', start: 'top 45%', end: 'bottom bottom', scrub: .4 } })
    .fromTo('#big .w', { opacity: .16, filter: 'blur(14px)' }, { opacity: 1, filter: 'blur(0px)', stagger: .5, duration: 1, ease: 'none' })
    .fromTo('.weird .small', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1 }, '-=.3').to({}, { duration: .5 });

  // how: a squeegee pulls each photo across the last
  const ph = $$('.ph'), caps = $$('.cap'), bars = $$('.prog i'), lines = [$('#e1'), $('#e2')], S = 14;
  const cut = (i, p) => { const x = -4 + p * (108 + S); ph[i].style.clipPath = `polygon(0 0,${x}% 0,${x - S}% 100%,0 100%)`; ph[i].style.webkitClipPath = ph[i].style.clipPath; const l = lines[i - 1]; l.setAttribute('x1', x); l.setAttribute('x2', x - S); l.style.opacity = p > 0 && p < 1 ? 1 : 0; };
  const cap = gsap.utils.clamp(0, 1); let now = -1;
  const show = i => { if (i === now) return; now = i; caps.forEach((c, k) => { gsap.killTweensOf(c); gsap.to(c, k === i ? { opacity: 1, y: 0, duration: .5, ease: 'power3.out' } : { opacity: 0, y: k < i ? -50 : 50, duration: .3 }); c.setAttribute('aria-hidden', 'false'); }); };
  gsap.set(caps.slice(1), { opacity: 0, y: 50 });
  const how = p => { cut(1, cap((p - .2) / .24)); cut(2, cap((p - .6) / .24)); show(p < .33 ? 0 : p < .73 ? 1 : 2); bars.forEach((b, i) => b.style.setProperty('--p', cap(p * 3 - i))); };
  how(0); ScrollTrigger.create({ trigger: '#how', start: 'top top', end: 'bottom bottom', scrub: true, onUpdate: s => how(s.progress), onRefresh: s => how(s.progress) });
  gsap.fromTo('.ph img', { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '#how', start: 'top bottom', end: 'bottom bottom', scrub: true } });

  // headings rise in
  $$('.price h2,.meet h2,.rev h2,.inc h2,.faq h2,.end h2').forEach(h => bcSeen(h, () => gsap.from(h, { y: 60, opacity: 0, duration: .9, ease: 'power3.out' })));
  bcSeen($('.meet-copy'), () => gsap.from('.meet-copy p,.meet-copy dl div', { y: 30, opacity: 0, duration: .7, stagger: .09, ease: 'power3.out' }));
  bcSeen($('.rail'), () => gsap.from('.rail figure', { x: 160, opacity: 0, duration: .9, stagger: .1, ease: 'power3.out' }));
  gsap.fromTo('.glint', { left: '-50%' }, { left: '130%', duration: 1.3, ease: 'power2.inOut', scrollTrigger: { trigger: '#frame', start: 'top 55%', once: true } });
  gsap.from('.pic img', { scale: 1.18, ease: 'none', scrollTrigger: { trigger: '#frame', start: 'top bottom', end: 'bottom 40%', scrub: true } });
  gsap.fromTo('.end-img img', { yPercent: -13 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '#end', start: 'top bottom', end: 'bottom bottom', scrub: true } });

  // each pane starts filthy
  $$('.panes li').forEach((li, i) => { const m = document.createElement('i'); m.className = 'muck'; m.style.backgroundPosition = `${i * 37 % 100}% ${i * 61 % 100}%`; li.append(m);
    const o = { p: 1 }; gsap.to(o, { p: 0, duration: 1, delay: (i % 3) * .16, ease: 'power2.inOut', scrollTrigger: { trigger: li, start: 'top 78%', once: true }, onUpdate: () => { const x = o.p * 130; m.style.clipPath = `polygon(${100 - x + 30}% 0,130% 0,130% 100%,${100 - x}% 100%)`; }, onComplete: () => m.remove() }); m.style.clipPath = 'none'; });

  // suburbs drift, and lean into the scroll
  ['#mq1', '#mq2'].forEach((q, i) => { const r = $(q), html = r.innerHTML; r.innerHTML = html + `<span aria-hidden="true" style="display:contents">${html}</span>`; const t = gsap.fromTo(r, { xPercent: i ? -50 : 0 }, { xPercent: i ? 0 : -50, duration: 46, ease: 'none', repeat: -1, paused: true });
    ScrollTrigger.create({ trigger: '.areas', start: 'top bottom', end: 'bottom top', onToggle: s => s.isActive ? t.play() : t.pause(), onUpdate: s => { gsap.to(t, { timeScale: 1 + Math.min(6, Math.abs(s.getVelocity()) / 350), duration: .2, overwrite: true }); gsap.to(t, { timeScale: 1, duration: 1.2, delay: .25 }); } }); });

  // mouse only: buttons lean toward the pointer, the photo tilts
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $$('.btn').forEach(b => { const x = gsap.quickTo(b, 'x', { duration: .4, ease: 'power3' }), y = gsap.quickTo(b, 'y', { duration: .4, ease: 'power3' });
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * .22); y((e.clientY - r.top - r.height / 2) * .3); }); b.addEventListener('pointerleave', () => { x(0); y(0); }); });
    const f = $('#frame'), p = $('.pic'), rx = gsap.quickTo(p, 'rotationX', { duration: .6, ease: 'power3' }), ry = gsap.quickTo(p, 'rotationY', { duration: .6, ease: 'power3' });
    f.addEventListener('pointermove', e => { const r = f.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - .5) * 14); rx((.5 - (e.clientY - r.top) / r.height) * 12); }); f.addEventListener('pointerleave', () => { rx(0); ry(0); });
  }
  if (document.readyState !== 'complete') addEventListener('load', () => ScrollTrigger.refresh());
}
};
/* ---------- Header and phone bar ---------- */
{
  const top = $('#top'), bar = $('#mbar'); let y0 = 0;
  const move = () => { const y = scrollY, v = document.body.dataset.view || 'home', h = v === 'home' ? innerHeight : 160, turn = v !== 'home' ? 0 : ($('#glass').offsetHeight || h) - 84; if (v !== 'home' || y > turn) top.classList.add('solid'); else if (y < turn - 30) top.classList.remove('solid'); if (bar) bar.classList.add('on'); y0 = y; };
  addEventListener('scroll', move, { passive: true }); addEventListener('resize', move); document.fonts.ready.then(() => setTimeout(move, 1600)); move(); window.bcHeader = () => { y0 = 0; move(); };
}

}

/* Before and after slider: drag anywhere on the photo, or use the arrow keys */
(() => { const b = document.getElementById('ba'); if (!b) return; const r = b.querySelector('input'), set = v => { v = Math.max(0, Math.min(100, v)); b.style.setProperty('--x', v + '%'); r.value = v; }; let on = false, tw;
  const at = e => { const q = b.getBoundingClientRect(); set((e.clientX - q.left) / q.width * 100); };
  b.addEventListener('pointerdown', e => { if (tw) tw.kill(); on = true; b.setPointerCapture(e.pointerId); at(e); }); b.addEventListener('pointermove', e => { if (on) at(e); });
  ['pointerup', 'pointercancel'].forEach(n => b.addEventListener(n, () => { on = false; })); r.addEventListener('input', () => { if (tw) tw.kill(); set(+r.value); });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) bcSeen(b.querySelector('.ba-bar svg'), () => { const o = { v: 50 }; tw = gsap.timeline({ onUpdate: () => set(o.v) }).to(o, { v: 82, duration: .7, ease: 'power2.inOut' }).to(o, { v: 22, duration: 1, ease: 'power2.inOut' }).to(o, { v: 50, duration: .7, ease: 'power2.inOut' }); });
})();
