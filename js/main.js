/* Castro & Lima · comportamento da landing */
(() => {
  'use strict';

  /* Número do WhatsApp (só dígitos, com DDI e DDD). Placeholder do projeto fictício. */
  const WHATSAPP_NUMBER = '5521900000000';

  /* Modo das barras fixas: 'single' (uma por borda) ou 'stack' (empilhadas). */
  /* No celular (até 760px) fica uma barra por vez, para o menu e as barras não ocuparem a tela. */
  const BARS_MODE_WIDE = 'stack';
  const BARS_MODE_PHONE = 'single';
  const phone = window.matchMedia('(max-width: 760px)');
  let BARS_MODE = phone.matches ? BARS_MODE_PHONE : BARS_MODE_WIDE;

  const root = document.documentElement;
  root.dataset.bars = BARS_MODE;
  phone.addEventListener('change', () => {
    BARS_MODE = phone.matches ? BARS_MODE_PHONE : BARS_MODE_WIDE;
    root.dataset.bars = BARS_MODE;
    requestAnimationFrame(updateBars);
  });
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- WhatsApp ---------- */
  document.querySelectorAll('[data-wa]').forEach((link) => {
    const text = link.getAttribute('data-wa');
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    link.target = '_blank';
    link.rel = 'noopener';
  });

  /* ---------- Menu mobile ---------- */
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('menu');
  const closeMenu = () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  };
  toggle?.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav?.addEventListener('click', (e) => { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(); toggle.focus(); }
  });

  /* ---------- Barras: qual pinta por cima ----------
     Em 'single', todas grudam no mesmo ponto do topo e do rodapé.
     No rodapé, a barra mais próxima (menor índice) fica por cima.
     No topo, a última seção alcançada fica por cima. */
  const bars = [...document.querySelectorAll('.bar')];
  const navLinks = [...document.querySelectorAll('.nav__link')];
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  const cssPx = (name) => parseFloat(getComputedStyle(root).getPropertyValue(name)) || 0;

  const updateBars = () => {
    const navH = cssPx('--nav-h');
    const vh = window.innerHeight;
    let nextIdx = -1;
    bars.forEach((bar, i) => {
      const r = bar.getBoundingClientRect();
      const passed = r.top <= navH + i * (BARS_MODE === 'stack' ? cssPx('--bar-h') : 0) + 1;
      bar.classList.toggle('is-passed', passed);
      bar.style.setProperty('--z', passed ? String(40 + i) : String(50 - i));
      if (!passed && nextIdx === -1) nextIdx = i;
      /* single: só a próxima barra espera no rodapé; as seguintes somem até chegar a vez delas */
      const stuckBottom = r.bottom >= vh - 1;
      bar.classList.toggle('is-queued', BARS_MODE === 'single' && !passed && i !== nextIdx && stuckBottom);
    });

    /* item ativo do menu */
    const probe = navH + cssPx('--bar-h') + 24;
    let current = sections[0];
    /* cada seção tem o próprio scroll-margin (no modo stack, as barras somam alturas diferentes) */
    sections.forEach((s) => {
      const margin = parseFloat(getComputedStyle(s).scrollMarginTop) || probe;
      if (s.getBoundingClientRect().top <= Math.max(margin, probe) + 24) current = s;
    });
    navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${current?.id}`));
  };

  /* ---------- Parallax interno das fotos ---------- */
  const frames = [...document.querySelectorAll('.frame[data-depth]')].map((el) => ({
    el,
    media: el.querySelector('.frame__media'),
    depth: Number(el.dataset.depth) || 20,
    current: 0,
    visible: false,
  }));

  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const f = frames.find((x) => x.el === entry.target);
          if (f) f.visible = entry.isIntersecting;
        });
      }, { rootMargin: '10% 0px' })
    : null;
  frames.forEach((f) => (io ? io.observe(f.el) : (f.visible = true)));

  const targetOffset = (f) => {
    const r = f.el.getBoundingClientRect();
    const vh = window.innerHeight;
    /* -1 quando a moldura entra por baixo, +1 quando sai por cima */
    const progress = ((r.top + r.height / 2) - vh / 2) / (vh / 2 + r.height / 2);
    const scale = window.innerWidth < 760 ? 0.6 : 1;
    return Math.max(-1, Math.min(1, progress)) * f.depth * scale;
  };

  let rafId = 0;
  const tick = () => {
    rafId = 0;
    updateBars();
    if (reduceMotion.matches) return;
    let moving = false;
    frames.forEach((f) => {
      if (!f.visible || !f.media) return;
      const target = targetOffset(f);
      f.current += (target - f.current) * 0.12;
      if (Math.abs(target - f.current) > 0.1) moving = true;
      else f.current = target;
      f.media.style.transform = `translate3d(0, ${f.current.toFixed(2)}px, 0)`;
    });
    if (moving) schedule();
  };
  const schedule = () => { if (!rafId) rafId = requestAnimationFrame(tick); };

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  reduceMotion.addEventListener?.('change', () => {
    frames.forEach((f) => { if (f.media) f.media.style.transform = ''; f.current = 0; });
    schedule();
  });

  frames.forEach((f) => { f.current = targetOffset(f); });
  schedule();
})();

