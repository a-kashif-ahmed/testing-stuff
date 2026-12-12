/* All scroll / pointer motion, ported from the prototype. Runs once after mount; returns a cleanup. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export function initMotion() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const off = [];
  const on = (t, e, f, o) => { t.addEventListener(e, f, o); off.push(() => t.removeEventListener(e, f, o)); };
  let raf = 0, alive = true;

  /* Smooth scroll (Lenis) + anchor links */
  let lenis = null;
  const SS = window.__SS;
  if (!reduced && SS?.Lenis) {
    lenis = new SS.Lenis({ lerp: 0.1, smoothWheel: true });
    const loop = t => { if (!alive) return; lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    $$('a[href^="#"]').forEach(a => on(a, 'click', e => {
      const h = a.getAttribute('href'); if (h.length < 2) return;
      const el = $(h); if (!el) return;
      e.preventDefault(); closeMenu(); lenis.scrollTo(el, { offset: -24 });
    }));
  }
  const onScroll = fn => { lenis ? off.push(lenis.on('scroll', fn)) : on(window, 'scroll', fn, { passive: true }); fn(); };
  const y = () => (lenis ? lenis.scroll : scrollY);

  /* Hero: WebGL ampersand + comet trace */
  const hero = $('.hero');
  if (hero && SS?.loadHero) {
    try {
      const init = SS.loadHero();
      const h = init({ canvas: $('.hero__canvas'), slot: $('.hero__amp'), title: $('.hero__title') });
      if (h) { hero.classList.add('has-webgl'); off.push(() => h.destroy?.()); }
    } catch (e) { console.warn('Hero WebGL unavailable, using fallback', e); }
  }

  /* Custom cursor */
  if (finePointer && !reduced) {
    document.documentElement.classList.add('has-cursor');
    const c = document.createElement('div'); c.className = 'cursor'; c.innerHTML = '<span>View ↗</span>';
    document.body.appendChild(c);
    let tx = innerWidth / 2, ty = innerHeight / 2, cx = tx, cy = ty, cr = 0;
    on(window, 'pointermove', e => { tx = e.clientX; ty = e.clientY; }, { passive: true });
    const tick = () => { if (!alive) return; cx += (tx - cx) * 0.22; cy += (ty - cy) * 0.22; c.style.transform = `translate3d(${cx}px, ${cy}px, 0)`; cr = requestAnimationFrame(tick); };
    tick();
    on(document, 'pointerover', e => {
      const v = e.target.closest("[data-cursor='view']");
      const l = e.target.closest("a, button, input, textarea, label, [data-cursor='link']");
      c.classList.toggle('is-view', !!v); c.classList.toggle('is-link', !v && !!l);
      if (v) c.firstChild.textContent = v.dataset.cursorLabel || 'View ↗';
    });
    off.push(() => { cancelAnimationFrame(cr); c.remove(); document.documentElement.classList.remove('has-cursor'); });
  }

  /* Nav: solid on scroll, hide on scroll down, show on scroll up */
  const nav = $('.nav'); let last = 0;
  onScroll(() => {
    const s = y();
    nav.classList.toggle('is-scrolled', s > 40);
    nav.classList.toggle('is-hidden', s > 640 && s > last + 2 && !document.body.classList.contains('menu-open'));
    if (s < last - 2) nav.classList.remove('is-hidden');
    last = s;
  });

  /* Mobile menu */
  const menu = $('.menu'), openBtn = $('.nav__links .nav__menu-btn'), closeBtn = $('.menu__close');
  function openMenu() { menu.classList.add('is-open'); document.body.classList.add('menu-open'); openBtn.setAttribute('aria-expanded', 'true'); lenis?.stop(); closeBtn.focus(); }
  function closeMenu() { if (!menu.classList.contains('is-open')) return; menu.classList.remove('is-open'); document.body.classList.remove('menu-open'); openBtn.setAttribute('aria-expanded', 'false'); lenis?.start(); openBtn.focus(); }
  on(openBtn, 'click', openMenu); on(closeBtn, 'click', closeMenu);
  on(window, 'keydown', e => e.key === 'Escape' && closeMenu());
  $$('.menu a').forEach(a => on(a, 'click', closeMenu));

  /* Reveal on enter */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  $$('[data-rise], .section__index').forEach(el => io.observe(el));
  off.push(() => io.disconnect());

  /* Manifesto: words light up with scroll */
  const mf = $('.manifesto__text');
  if (mf && !$('.w', mf)) {
    const split = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const f = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(p => {
          if (!p.trim()) return f.appendChild(document.createTextNode(p));
          const s = document.createElement('span'); s.className = 'w'; s.textContent = p; f.appendChild(s);
        });
        n.replaceWith(f);
      } else if (n.nodeType === 1) split(n);
    });
    split(mf);
  }
  if (mf) {
    const words = $$('.w', mf);
    onScroll(() => {
      const r = mf.getBoundingClientRect();
      const p = clamp((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35));
      const n = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle('on', i < n));
    });
  }

  /* Services ticker: scroll-linked drift */
  const tk = $('.ticker');
  if (tk) {
    if (!tk.dataset.doubled) { tk.innerHTML += tk.innerHTML; tk.dataset.doubled = '1'; }
    let x = 0, prev = 0, w = 0;
    const measure = () => { w = tk.scrollWidth / 2; };
    measure(); on(window, 'resize', measure); document.fonts?.ready.then(measure);
    onScroll(() => {
      const s = y(), d = s - prev; prev = s;
      if (reduced) return;
      x = (x - d * 0.6) % w; if (x > 0) x -= w;
      tk.style.transform = `translate3d(${x}px,0,0)`;
    });
  }

  /* Process: comet travels the trajectory as you scroll */
  const pr = $('.process');
  if (pr) {
    const svg = $('.process__svg', pr), done = $('.traj-done', pr), base = $('.traj-base', pr);
    const head = $('.traj-head', pr), glow = $('.traj-glow', pr);
    const steps = $$('.step', pr), nodes = $$('.traj-node', pr);
    const len = base.getTotalLength(), vb = svg.viewBox.baseVal, stops = [];
    [0.02, 0.27, 0.52, 0.77].forEach((f, i) => {
      const px = vb.width * f; let lo = 0, hi = len;
      for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2; base.getPointAtLength(m).x < px ? (lo = m) : (hi = m); }
      stops.push(lo / len);
      const pt = base.getPointAtLength(lo); nodes[i].setAttribute('cx', pt.x); nodes[i].setAttribute('cy', pt.y);
    });
    const track = $('.process__track', pr) || pr;
    onScroll(() => {
      const r = track.getBoundingClientRect();
      const sticky = getComputedStyle($('.process__sticky', pr)).position === 'sticky';
      const raw = clamp(sticky ? -r.top / (r.height - innerHeight) : (innerHeight * 0.75 - r.top) / r.height);
      const p = reduced ? 1 : raw;
      done.style.strokeDashoffset = String(1 - p);
      const pt = base.getPointAtLength(p * len);
      [head, glow].forEach(el => { el.setAttribute('cx', pt.x); el.setAttribute('cy', pt.y); });
      let act = 0; stops.forEach((s, i) => { if (p >= s - 0.001) act = i; });
      steps.forEach((s, i) => { s.classList.toggle('is-active', i === act); s.classList.toggle('is-done', i < act); });
      nodes.forEach((n, i) => n.classList.toggle('is-done', p >= stops[i] - 0.001));
    });
  }

  /* Footer lockup: ampersand draws itself, comet lands on the dot */
  const ft = $('.ft-lockup');
  if (ft) {
    const m0 = $('.ft-m0', ft), m1 = $('.ft-m1', ft), path = $('.ft-path', ft), head = $('.ft-head', ft), glow = $('.ft-glow', ft);
    const ko = $$('.ft-ko', ft), split = 0.257, dur = 1600, len = path.getTotalLength();
    const set = t => {
      m0.setAttribute('stroke-dashoffset', String(1 - clamp(t / split)));
      m1.setAttribute('stroke-dashoffset', String(1 - clamp((t - split) / (1 - split))));
      const pt = path.getPointAtLength(t * len);
      [head, glow].forEach(el => { el.setAttribute('cx', pt.x); el.setAttribute('cy', pt.y); el.setAttribute('opacity', t > 0 ? 1 : 0); });
      ko.forEach(el => el.setAttribute('opacity', String(clamp((t - 0.97) / 0.03))));
    };
    if (reduced) set(1); else {
      const fo = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return; fo.disconnect();
        const t0 = performance.now();
        const step = now => { const t = clamp((now - t0) / dur); set(t); if (t < 1 && alive) requestAnimationFrame(step); };
        requestAnimationFrame(step);
      }, { threshold: 0.5 });
      fo.observe(ft); off.push(() => fo.disconnect());
    }
  }

  // /* Contact form */
  // const form = $('.form');
  // if (form) {
  //   $$('button.chip', form).forEach(b => on(b, 'click', () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true')));
  //   on(form, 'submit', e => {
  //     e.preventDefault(); let ok = true;
  //     $$('.field[data-required]', form).forEach(f => {
  //       const i = $('.input', f), v = i.value.trim();
  //       const bad = !v || (i.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
  //       f.classList.toggle('is-error', bad); i.setAttribute('aria-invalid', bad ? 'true' : 'false');
  //       if (bad && ok) { i.focus(); ok = false; }
  //     });
  //     if (ok) {
  //       const d = new FormData(form);
  //       const types = $$('button.chip[aria-pressed="true"]', form).map(b => b.textContent).join(', ');
  //       location.href = `mailto:flowlensaas@gmail.com?subject=${encodeURIComponent('New project - ' + d.get('name'))}&body=${encodeURIComponent(`${d.get('message')}\n\nNeed: ${types}\nReply to: ${d.get('email')}`)}`;
  //       form.classList.add('is-sent');
  //     }
  //   });
  // }

  /* Page transition: comet sweep */
  const sweep = $('.sweep');
  $$('a[data-transition]').forEach(a => on(a, 'click', e => {
    if (reduced || e.metaKey || e.ctrlKey) return;
    e.preventDefault(); sweep.classList.add('go'); setTimeout(() => { location.href = a.href; }, 640);
  }));
  on(window, 'pageshow', () => sweep?.classList.remove('go'));

  return () => { alive = false; cancelAnimationFrame(raf); off.forEach(f => f()); lenis?.destroy(); };
}
