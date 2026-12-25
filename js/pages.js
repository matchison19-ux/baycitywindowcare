{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, PR = { 1: 180, 2: 250, 3: 300, 4: 350, 5: 400 };
const Q = { sub: '', beds: '', side: '', big: false, pool: false, reg: false, pan: 12 };

/* ---------- A house with n bedrooms, standing on the row's ground line ---------- */
const house = n => { const w = 98 + n * 88, x = 6; let o = `<svg viewBox="0 0 566 226" aria-hidden="true"><path d="M${x} 90 L${x + 58} 14 H${x + w - 10} L${x + w + 48} 90 Z" fill="#05213A"/><rect x="${x + 24}" y="86" width="${w}" height="140" fill="#fff"/><rect x="${x + 44}" y="128" width="50" height="98" fill="#24507A"/><circle cx="${x + 84}" cy="180" r="4" fill="#EDC36F"/>`;
  for (let i = 0; i < n; i++) { const a = x + 116 + i * 88; o += `<g class="wn"><rect x="${a}" y="116" width="70" height="66" fill="#05213A"/><rect x="${a + 5}" y="121" width="60" height="56" fill="#BFD8EA"/><polygon points="${a + 5},177 ${a + 5},160 ${a + 40},121 ${a + 60},121 ${a + 10},177" fill="#fff" opacity=".8"/><rect x="${a + 33}" y="121" width="4" height="56" fill="#05213A"/><rect x="${a - 3}" y="180" width="76" height="7" fill="#D7AE5C"/></g>`; }
  return o + '</svg>'; };
if ($('#homes')) $('#homes').innerHTML = [1, 2, 3, 4, 5].map(n => `<a class="home" href="quote.html" data-beds="${n}"><b>${n === 1 ? 'Unit or 1 bedroom' : n + ' bedrooms'}</b>${house(n)}<strong><small>from</small>$<span class="n">${PR[n]}</span></strong></a>`).join('');

/* ---------- Pool fence ---------- */
if ($('#pan')) {
  const r = $('#pan'), f = $('#fence'), st = { p: 120 };
  const set = () => { const n = +r.value, own = $('#pw2').checked, v = own ? Math.max(150, n * 10) : n * 10;
    $('#panN').textContent = n; while (f.children.length > n) f.lastChild.remove();
    while (f.children.length < n) { const i = document.createElement('i'); f.append(i); if (!calm) gsap.from(i, { scaleY: 0, duration: .45, ease: 'back.out(1.6)' }); }
    gsap.to(st, { p: v, duration: calm ? 0 : .4, overwrite: true, onUpdate: () => $('#panP').textContent = Math.round(st.p), onComplete: () => $('#panP').textContent = v });
    $('#panT').textContent = !own ? 'added to your window clean' : n * 10 < 150 ? 'for the visit. $150 is the minimum when fencing is booked on its own.' : 'for the visit, on its own'; };
  r.addEventListener('input', set); $$('[name=pw]').forEach(i => i.addEventListener('change', set)); set();
}

/* ---------- Quote: one card that writes the text ---------- */
const quote = !$('#qf') ? {
  // other pages: remember the choice, so the quote page opens with it filled in
  preset: o => { try { sessionStorage.setItem('bc-quote3', JSON.stringify(Object.assign(JSON.parse(sessionStorage.getItem('bc-quote3')) || {}, o))); } catch {} }
} : (() => {
  const v = n => $(`[name=${n}]:checked`)?.value || '', err = $('#qerr'), n = { p: 0 };
  const live = document.documentElement.classList.contains('deal'), deal = () => live && Q.nb && Q.side === 'both';
  const text = () => { const home = Q.beds === '1' ? 'unit or 1 bedroom home' : `${Q.beds === '6' ? '6+' : Q.beds} bedroom single-storey home`;
    return `Hi Michael, it's ${Q.name}. Can I please get a quote for my ${home} in ${Q.sub}? I'd like ${{ both: 'the inside and outside', out: 'just the outside', ins: 'just the inside' }[Q.side]} cleaned.${Q.big ? " It has a second living area." : ''}${Q.pool ? ` Also about ${Q.pan} glass pool fence panel${Q.pan === 1 ? '' : 's'}.` : ''}${Q.reg ? " I'm interested in regular cleans too." : ''}${deal() ? " I'm booking with a neighbour for the $30 off deal." : ''}${Q.email ? ` My email is ${Q.email}` : ''}\n\nThanks, ${Q.name}`; };
  const mailOk = () => !Q.email || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(Q.email);
  const show = () => {
    const p = PR[Q.beds], both = Q.side === 'both', out3 = Q.side === 'out' && Q.beds === '3' && !Q.big && !Q.pool;
    const full = p && both ? p + (Q.big ? 50 : 0) + (Q.pool ? Q.pan * 10 : 0) : out3 ? 180 : 0, val = full - (full && deal() ? 30 : 0), big = $('#est'), pre = both && (Q.big || Q.pool) ? 'Around $' : 'From $';
    gsap.killTweensOf(n);
    if (val) { gsap.to(n, { p: val, duration: calm ? 0 : .5, ease: 'power3.out', onUpdate: () => big.textContent = pre + Math.round(n.p), onComplete: () => big.textContent = pre + val }); $('#estn').textContent = deal() ? `$${full} less $30. Final price on the day.` : 'Final price on the day.'; }
    else { n.p = 0; big.textContent = Q.beds ? "I'll send a quote" : 'Tap your bedrooms'; $('#estn').textContent = Q.beds ? 'within 24 hours.' : 'to see a price.'; }
    $('#q-pans').hidden = !Q.pool; $('#nb-note').hidden = !(live && Q.nb); $('#nb-note').textContent = both ? 'You each get $30 off. Same street, same day. Book by 31 January.' : 'The $30 off is for cleans with both inside and outside.'; if (Q.beds && Q.name && Q.sub && mailOk()) err.textContent = '';
    $('#r-sms').href = 'sms:0419460386?&body=' + encodeURIComponent(text()); $$('.j-mail').forEach(m => m.href = 'mailto:baycitywindowcare@gmail.com?subject=' + encodeURIComponent('Window cleaning quote' + (Q.name ? ', ' + Q.name : '') + (Q.sub ? ', ' + Q.sub : '')) + '&body=' + encodeURIComponent(text()));
    try { sessionStorage.setItem('bc-quote3', JSON.stringify(Q)); } catch {} };
  const read = () => { Q.beds = v('qb'); Q.sub = $('#q-sub').value.trim(); Q.name = $('#q-name').value.trim(); Q.email = $('#q-email').value.trim(); Q.side = v('qs'); Q.big = $('#q-big').checked; Q.pool = $('#q-pool').checked; Q.reg = $('#q-reg').checked; Q.nb = $('#q-nb').checked; Q.pan = Math.max(1, +$('#q-pan').value || 1); show(); };
  const fill = () => { $$('[name=qb]').forEach(i => i.checked = i.value === String(Q.beds)); $$('[name=qs]').forEach(i => i.checked = i.value === Q.side); $('#q-sub').value = Q.sub; $('#q-name').value = Q.name || ''; $('#q-email').value = Q.email || ''; $('#q-big').checked = Q.big; $('#q-pool').checked = Q.pool; $('#q-reg').checked = !!Q.reg; $('#q-nb').checked = !!Q.nb; $('#q-pan').value = Q.pan; };
  ['input', 'change'].forEach(e => $('#qf').addEventListener(e, read));
  $('#alt').addEventListener('toggle', () => { ScrollTrigger.refresh(); if ($('#alt').open && !calm) gsap.from('#alt .snform', { y: 16, opacity: 0, duration: .4, ease: 'power3.out' }); });
  $('#qf').addEventListener('submit', e => { e.preventDefault(); document.activeElement.blur(); });
  $$('#r-sms,.j-mail,#r-copy').forEach(b => b.addEventListener('click', e => { const miss = !Q.beds ? ['#p-beds', $('[name=qb]'), 'Tap your bedrooms first.'] : !Q.name ? ['#q-name', $('#q-name'), 'Add your name first.'] : !Q.sub ? ['#q-sub', $('#q-sub'), 'Add your suburb first.'] : !mailOk() ? ['#q-email', $('#q-email'), 'Check your email address.'] : null;
    if (!miss) { if (b.id === 'r-copy') navigator.clipboard.writeText(text()).then(() => { b.textContent = 'copied'; setTimeout(() => b.textContent = 'copy the message', 2500); }).catch(() => { err.textContent = 'Copying is blocked here. Please call or email me instead.'; }); return; } e.preventDefault(); err.textContent = miss[2]; miss[1].focus(); if (!calm) gsap.fromTo(miss[0], { x: -7 }, { x: 0, duration: .6, ease: 'elastic.out(1.3,.25)' }); }));
  try { Object.assign(Q, JSON.parse(sessionStorage.getItem('bc-quote3')) || {}); } catch {}
  Q.side = ['both', 'out', 'ins'].includes(Q.side) ? Q.side : 'both'; if (location.hash === '#neighbour') Q.nb = true; fill();
  return { preset: o => { Object.assign(Q, o); fill(); }, show };
})();

/* ---------- Scroll scenes for the prices page ---------- */
const scenes = { home: () => window.bcHome(), prices: () => { if (calm) return;
  gsap.from('#v-prices .ph1,#v-prices .street .lead', { y: 50, opacity: 0, duration: .8, stagger: .1, ease: 'power3.out', delay: .25 });
  $$('.home').forEach(h => { const n = $('.n', h), v = +n.textContent, o = { v: 0 }, t = gsap.timeline({ scrollTrigger: { trigger: h, start: 'top 92%', once: true }, delay: .15 });
    t.from($('svg', h), { scaleX: .15, scaleY: .5, opacity: 0, transformOrigin: '0% 100%', duration: .8, ease: 'back.out(1.4)' }).from($$('.wn', h), { opacity: 0, y: 12, duration: .3, stagger: .07 }, .35).to(o, { v, duration: .8, ease: 'power3.out', onUpdate: () => n.textContent = Math.round(o.v) }, .1); });
  gsap.from('#fence', { yPercent: 70, ease: 'none', scrollTrigger: { trigger: '#pool', start: 'top 60%', end: 'bottom bottom', scrub: .5 } });
  $$('.lists li').forEach((l, i) => gsap.from(l, { x: -30, opacity: 0, duration: .5, ease: 'power3.out', scrollTrigger: { trigger: l, start: 'top 90%', once: true } }));
  $$('#v-prices h2,#v-prices blockquote').forEach(h => gsap.from(h, { y: 50, opacity: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 90%', once: true } }));
}, quote: () => { if (calm) return; gsap.from('#v-quote .q-head>*', { y: 50, opacity: 0, duration: .8, stagger: .1, ease: 'power3.out', delay: .25 }); gsap.from('.q-pic', { y: 60, opacity: 0, duration: 1, ease: 'power3.out', delay: .3 });
  $$('.next li,#v-quote .next h2,#v-quote blockquote').forEach(h => gsap.from(h, { y: 50, opacity: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 90%', once: true } })); } };

/* ---------- Start this page ---------- */
{
  const v = document.body.dataset.view, jump = (id, soft) => { const t = document.getElementById(id); if (t) id === 'hero' ? scrollTo({ top: 0, behavior: soft && !calm ? 'smooth' : 'auto' }) : t.scrollIntoView({ behavior: soft && !calm ? 'smooth' : 'auto' }); };
  if (v === 'quote') quote.show();
  scenes[v](); window.bcTune(); window.bcHeader();
  document.addEventListener('click', e => { const l = e.target.closest('a'); if (!l) return;
    if (l.dataset.beds) quote.preset({ beds: l.dataset.beds }); if (l.id === 'poolQ') quote.preset({ pool: true, pan: +$('#pan').value });
    if (l.closest('#price') && l.pathname.endsWith('/quote.html')) quote.preset({ beds: $('[name=beds]:checked').value, big: $('#extra').checked, side: 'both' });
    const h = l.getAttribute('href') || ''; if (h[0] === '#' && !e.metaKey && !e.ctrlKey) { e.preventDefault(); jump(h.slice(1), true); } });
  document.fonts.ready.then(() => { window.bcTune(); ScrollTrigger.refresh(); if (location.hash) jump(location.hash.slice(1)); });
  // coming back to the quote page with the back button: pick up any new choices
  addEventListener('pageshow', e => { if (e.persisted && v === 'quote') location.reload(); });
  let lw = innerWidth; addEventListener('resize', () => { if (innerWidth !== lw) { lw = innerWidth; window.bcTune(); } });
}
}
