/* Animations GSAP. Règle : on ne masque que ce qui se trouve encore sous l'écran, et seulement une fois GSAP chargé.
   Chaque section possède son contexte, annulé quand l'éditeur la recharge. */
(() => {
  'use strict';
  const contextes = new Map();
  let g, ST, cfg, lenis = null, tick = null;
  const $$ = (s, r) => [...r.querySelectorAll(s)];
  const sousEcran = (el) => el.getBoundingClientRect().top > innerHeight * .92;
  const sortie = 'power3.out';

  const enMots = (el) => {
    if (el.dataset.mots) return $$('.mot', el);
    const texte = el.textContent.trim(); el.dataset.mots = '1';
    el.setAttribute('aria-label', texte); if (!/^H[1-6]$/.test(el.tagName)) el.setAttribute('role', 'text');
    el.textContent = '';
    texte.split(/\s+/).forEach((m, i) => { if (i) el.append(' '); const s = document.createElement('span'); s.className = 'mot'; s.setAttribute('aria-hidden', 'true'); s.style.display = 'inline-block'; s.textContent = m; el.append(s); });
    return $$('.mot', el);
  };

  const animer = (racine) => {
    const k = cfg.anim.intensite; const mobile = matchMedia('(max-width: 899px)').matches;
    const parallaxe = cfg.anim.parallaxe && (!mobile || cfg.anim.parallaxeMobile);

    // Hero : la photo se déplace et le texte s'efface au départ du défilement (jamais masqué au chargement)
    const hero = racine.querySelector('.hero') || (racine.matches?.('.hero') ? racine : null);
    if (hero) {
      if (parallaxe) g.to(hero.querySelector('[data-anim=hero-media]'), { yPercent: 9 * k, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
      if (cfg.anim.titres && scrollY < 40) {
        g.from(enMots(hero.querySelector('[data-anim=hero-titre]')), { y: 26 * k, opacity: .25, duration: .9, stagger: .05, ease: sortie, clearProps: 'all' });
        g.from(hero.querySelector('[data-anim=hero-suite]').children, { y: 18 * k, opacity: .35, duration: .9, delay: .25, stagger: .1, ease: sortie, clearProps: 'all' });
      }
    }

    // Titres : les mots montent l'un après l'autre
    if (cfg.anim.titres) $$('[data-anim=titre]', racine).forEach((t) => {
      if (!sousEcran(t)) return;
      g.from(enMots(t), { y: 34 * k, opacity: 0, duration: .85, stagger: .045, ease: sortie, clearProps: 'all', scrollTrigger: { trigger: t, start: 'top 90%', once: true } });
    });

    // Listes de cartes
    $$('[data-anim=serie]', racine).forEach((l) => {
      const items = $$('[data-anim-item]', l).filter(sousEcran); if (!items.length) return;
      g.set(items, { y: 44 * k, opacity: 0 });
      ST.batch(items, { start: 'top 94%', once: true, onEnter: (b) => g.to(b, { y: 0, opacity: 1, duration: .8, stagger: .08, ease: sortie, clearProps: 'transform,opacity' }) });
    });

    // Photos : un volet s'ouvre, puis l'image glisse légèrement
    $$('[data-anim=image]', racine).forEach((p) => {
      if (sousEcran(p)) g.from(p, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.15, ease: 'power3.inOut', clearProps: 'clipPath', scrollTrigger: { trigger: p.parentElement, start: 'top 82%', once: true } });
      const cadre = p.querySelector('[data-parallaxe]');
      if (cadre && parallaxe) g.fromTo(cadre, { yPercent: -4 * k }, { yPercent: 4 * k, ease: 'none', scrollTrigger: { trigger: p, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    // Texte qui s'éclaire à la lecture (reste lisible : opacité minimale .28)
    $$('[data-anim=texte-scroll]', racine).forEach((t) => {
      if (!sousEcran(t)) return;
      g.fromTo(enMots(t), { opacity: .28 }, { opacity: 1, stagger: .05, ease: 'none', scrollTrigger: { trigger: t, start: 'top 82%', end: 'bottom 55%', scrub: .4 } });
    });

    // Étapes : la ligne avance avec le défilement
    $$('[data-anim=etapes]', racine).forEach((l) => g.fromTo(l, { '--avance': 0 }, { '--avance': 1, ease: 'none', scrollTrigger: { trigger: l, start: 'top 80%', end: mobile ? 'bottom 60%' : 'top 35%', scrub: .4 } }));

    // Bande réfléchissante
    $$('[data-bande]', racine).forEach((b) => g.fromTo(b, { '--p': '-15%' }, { '--p': '115%', ease: 'none', scrollTrigger: { trigger: b, start: 'top bottom', end: 'bottom top', scrub: .3 } }));

    // La lampe balaie la veste, jusqu'à ce que le visiteur prenne la main
    $$('[data-anim=lampe]', racine).forEach((s) => {
      const o = { x: 12, y: 24 };
      g.to(o, { x: 82, y: 46, ease: 'none', onUpdate: () => { if (!s.dataset.guide) { s.style.setProperty('--mx', `${o.x}%`); s.style.setProperty('--my', `${o.y}%`); } }, scrollTrigger: { trigger: s, start: 'top 75%', end: 'bottom 45%', scrub: .6 } });
    });
  };

  const entrer = (el) => { if (!g || contextes.has(el)) return; contextes.set(el, g.context(() => animer(el), el)); ST.refresh(); };
  const sortir = (el) => { contextes.get(el)?.revert(); contextes.delete(el); };
  const arreter = () => { [...contextes.keys()].forEach(sortir); if (lenis) { g.ticker.remove(tick); lenis.destroy(); lenis = null; window.SecuAnim.lenis = null; } };

  const demarrer = (config) => {
    if (g) return;
    cfg = config; g = window.gsap; ST = window.ScrollTrigger; g.registerPlugin(ST); ST.config({ ignoreMobileResize: true });
    if (window.Lenis && cfg.anim.lenis && !cfg.editeur) {
      lenis = new window.Lenis({ duration: .9, anchors: { offset: -90 }, prevent: (n) => !!n.closest?.('dialog, [data-lenis-prevent], .filtre__liste') });
      window.SecuAnim.lenis = lenis; lenis.on('scroll', ST.update);
      tick = (t) => lenis?.raf(t * 1000); g.ticker.add(tick); g.ticker.lagSmoothing(0);
      if (document.querySelector('dialog[open]')) lenis.stop();
    }
    document.querySelectorAll('.shopify-section').forEach(entrer);
    matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', (e) => { if (e.matches) arreter(); });
    document.fonts?.ready.then(() => ST.refresh());
  };
  const rafraichir = () => { if (ST) requestAnimationFrame(() => ST.refresh()); };
  window.SecuAnim = { demarrer, entrer, sortir, arreter, rafraichir, lenis: null };
})();
