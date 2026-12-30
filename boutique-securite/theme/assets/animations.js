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

    // Hero : la photo glisse au défilement. L'entrée (la lampe sur le marquage) est en CSS
    const hero = racine.querySelector('.hero') || (racine.matches?.('.hero') ? racine : null);
    if (hero) {
      if (parallaxe && !mobile) g.to(hero.querySelector('[data-anim=hero-media]'), { yPercent: 7 * k, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    }

    // Titres : un seul mouvement court, d'un bloc
    if (cfg.anim.titres) $$('[data-anim=titre]', racine).forEach((t) => {
      if (!sousEcran(t)) return;
      g.from(t, { y: 18 * k, opacity: 0, duration: .6, ease: sortie, clearProps: 'all', scrollTrigger: { trigger: t, start: 'top 90%', once: true } });
    });

    // Listes de cartes
    $$('[data-anim=serie]', racine).forEach((l) => {
      const items = $$('[data-anim-item]', l).filter(sousEcran); if (!items.length) return;
      g.set(items, { y: 24 * k, opacity: 0 });
      ST.batch(items, { start: 'top 94%', once: true, onEnter: (b) => g.to(b, { y: 0, opacity: 1, duration: .6, stagger: .06, ease: sortie, clearProps: 'transform,opacity' }) });
    });

    // Photos : un volet s'ouvre, puis l'image glisse légèrement
    $$('[data-anim=image]', racine).forEach((p) => {
      if (sousEcran(p)) g.from(p, { clipPath: 'inset(0% 0% 100% 0%)', duration: .9, ease: 'power3.out', clearProps: 'clipPath', scrollTrigger: { trigger: p.parentElement, start: 'top 82%', once: true } });
      const cadre = p.querySelector('[data-parallaxe]');
      if (cadre && parallaxe) g.fromTo(cadre, { yPercent: -4 * k }, { yPercent: 4 * k, ease: 'none', scrollTrigger: { trigger: p, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    // Texte qui s'éclaire à la lecture (reste lisible : opacité minimale .28)
    $$('[data-anim=texte-scroll]', racine).forEach((t) => {
      if (!sousEcran(t)) return;
      g.fromTo(enMots(t), { opacity: .62 }, { opacity: 1, stagger: .05, ease: 'none', scrollTrigger: { trigger: t, start: 'top 82%', end: 'bottom 55%', scrub: .4 } });
    });

    // Étapes : la ligne avance avec le défilement
    $$('[data-anim=etapes]', racine).forEach((l) => g.fromTo(l, { '--avance': 0 }, { '--avance': 1, ease: 'none', scrollTrigger: { trigger: l, start: 'top 80%', end: mobile ? 'bottom 60%' : 'top 35%', scrub: .4 } }));

    // Bande réfléchissante
    $$('[data-bande]', racine).forEach((b) => g.fromTo(b, { '--p': '-15%' }, { '--p': '115%', ease: 'none', scrollTrigger: { trigger: b, start: 'top bottom', end: 'bottom top', scrub: .3 } }));

    // Lampe éclatée : elle s'ouvre, chaque pièce se nomme, elle se referme, l'équipement se pose autour
    $$('[data-anim=eclate]', racine).forEach((s) => {
      if (innerHeight < 520 || (s.getBoundingClientRect().top < innerHeight * .5 && !cfg.editeur)) return; // écran trop bas ou section déjà visible : la version ouverte reste en place
      s.classList.add('is-anime');
      const q = (n) => s.querySelector(`[data-${n}]`); const vue = q('lampe').parentElement; const lampe = q('lampe'); const cible = q('cible');
      const u = () => lampe.offsetHeight / 11; const pieces = $$('[data-piece]', s); const noms = $$('[data-nom]', s); const objets = $$('[data-objet]', s);
      const cote = () => (mobile ? -vue.offsetWidth * .23 : 0);
      const vers = (axe) => () => { const v = vue.getBoundingClientRect(); const c = cible.getBoundingClientRect(); return axe === 'x' ? c.left - v.left - lampe.offsetLeft - lampe.offsetWidth / 2 : c.top - v.top - lampe.offsetTop - lampe.offsetHeight / 2; };
      const t = g.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: s, start: 'top top', end: 'bottom bottom', scrub: .5, invalidateOnRefresh: true, onUpdate: (x) => s.classList.toggle('est-posee', x.progress > .86) } });
      t.fromTo(lampe, { x: () => (mobile ? 0 : vue.offsetWidth * .2), y: () => u() * (mobile ? 4.6 : 3.4), scale: mobile ? 1.25 : 1.85, rotation: mobile ? -8 : -14 }, { x: cote, y: 0, scale: 1, rotation: 0, duration: 22, ease: 'power1.inOut' }, 8)
        .to(q('intro'), { opacity: 0, y: -40, duration: 7 }, 8)
        .to(q('faisceau'), { opacity: 0, duration: 6 }, 9)
        .fromTo(q('clair'), { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 11, ease: 'power1.inOut' }, 15);
      pieces.forEach((p) => t.fromTo(p, { y: 0 }, { y: () => -p.dataset.piece * u() * .9136, duration: 18, ease: 'power2.inOut' }, 17));
      noms.forEach((n, i) => t.fromTo(n, { opacity: 0, x: 24, '--trait-x': 0 }, { opacity: 1, x: 0, '--trait-x': 1, duration: 4, ease: 'power2.out' }, 31 + i * 1.6));
      if (q('milieu')) t.fromTo(q('milieu'), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 6, ease: 'power2.out' }, 30).to(q('milieu'), { opacity: 0, duration: 4 }, 57);
      t.to(noms, { opacity: 0, x: 16, duration: 4, stagger: .4 }, 57)
        .to(pieces, { y: 0, duration: 13, ease: 'power2.inOut' }, 60)
        .to(lampe, { x: vers('x'), y: vers('y'), rotation: 16, scale: () => cible.parentElement.offsetHeight * .66 / lampe.offsetHeight, duration: 14, ease: 'power2.inOut' }, 68);
      objets.forEach((o, i) => t.fromTo(o, { y: () => -innerHeight * 1.15, rotation: [-28, 22, -16][i] }, { y: 0, rotation: 0, duration: 13, ease: 'power3.out' }, 72 + i * 4));
      t.fromTo(q('fin-texte'), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 8, ease: 'power2.out' }, 80).to({}, { duration: 5 }, 95);
      // Au clavier : un lien de la fin amène la scène à la fin
      const fin = q('fin'); if (!fin.dataset.suivi) { fin.dataset.suivi = '1'; fin.addEventListener('focusin', () => { if (s.classList.contains('is-anime') && !s.classList.contains('est-posee')) scrollTo({ top: s.offsetTop + s.offsetHeight - innerHeight, behavior: 'instant' }); }); }
    });

    // Ronde de nuit : cent images calculées, dessinées selon le défilement ; les textes grossissent comme si l'on passait devant
    $$('[data-anim=ronde]', racine).forEach((s) => {
      if (innerHeight < 520 || navigator.connection?.saveData || (s.getBoundingClientRect().top < innerHeight * .5 && !cfg.editeur)) return;
      s.classList.add('is-anime');
      const N = 100; const pas = mobile ? 2 : 1; const toile = s.querySelector('[data-toile]'); const x = toile.getContext('2d', { alpha: false }); const vues = []; let voulue = 0; let peinte = -1;
      const peindre = () => { let d = 0; while (d < N && !vues[voulue - d]?.pret && !vues[voulue + d]?.pret) d++; const i = vues[voulue - d]?.pret ? voulue - d : voulue + d; if (i !== peinte && vues[i]?.pret) { x.drawImage(vues[i], 0, 0, 1280, 720); peinte = i; } };
      const charger = (i) => new Promise((ok) => { if (vues[i]) return ok(); const m = vues[i] = new Image(); m.onload = () => { (m.decode?.() || Promise.resolve()).catch(() => {}).then(() => { m.pret = true; if (Math.abs(i - voulue) < 9) { if (Math.abs(i - voulue) < Math.abs(peinte - voulue) || peinte < 0) peindre(); } ok(); }); }; m.onerror = ok; m.src = s.dataset.images.replace('ronde-000', `ronde-${String(i).padStart(3, '0')}`); });
      // D'abord une image sur huit, puis les intermédiaires : la scène répond avant la fin du chargement
      const file = []; [8, 4, 2, 1].filter((p) => p >= pas).forEach((p) => { for (let i = 0; i < N; i += p) if (!file.includes(i)) file.push(i); });
      let lance = false; const lancer = () => { if (lance) return; lance = true; const suivant = () => { const i = file.shift(); if (i !== undefined) charger(i).then(suivant); }; for (let k = 0; k < 6; k++) suivant(); };
      ST.create({ trigger: s, start: 'top bottom+=1400', onEnter: lancer, onEnterBack: lancer, onRefresh: (t) => { if (t.progress > 0) lancer(); } });
      const etapes = $$('[data-etape]', s); const points = $$('[data-point]', s); const avance = s.querySelector('.ronde__avance');
      points.forEach((p) => { p.style.left = `${p.dataset.point * 100}%`; });
      const etat = { t: 0 };
      const t = g.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: s, start: 'top top', end: 'bottom bottom', scrub: .4 } });
      t.to(etat, { t: 1, duration: 1, onUpdate: () => { voulue = Math.round(etat.t * (N - 1) / pas) * pas; if (voulue > N - 1) voulue = N - pas; peindre(); avance.style.setProperty('--p', etat.t); points.forEach((p) => p.classList.toggle('est-passe', etat.t >= p.dataset.point - .03)); etapes.forEach((e) => e.classList.toggle('est-active', Math.abs(etat.t - e.dataset.etape) < .09)); } }, 0);
      t.to(s.querySelector('[data-ronde-intro]'), { opacity: 0, scale: 1.4, duration: .07, ease: 'power1.in' }, .06);
      etapes.forEach((e, i) => { const c = +e.dataset.etape; t.fromTo(e, { opacity: 0, scale: .8 }, { opacity: 1, scale: 1, duration: .055, ease: 'power2.out' }, c - .105); if (i < etapes.length - 1) t.to(e, { opacity: 0, scale: 1.4, duration: .055, ease: 'power1.in' }, c + .05);
        if (!e.dataset.suivi) { e.dataset.suivi = '1'; e.addEventListener('focusin', () => { if (s.classList.contains('is-anime') && !e.classList.contains('est-active')) scrollTo({ top: s.getBoundingClientRect().top + scrollY + (s.offsetHeight - innerHeight) * c, behavior: 'instant' }); }); } });
    });

    // La lampe balaie la veste, jusqu'à ce que le visiteur prenne la main
    $$('[data-anim=lampe]', racine).forEach((s) => {
      const o = { x: 12, y: 24 };
      g.to(o, { x: 82, y: 46, ease: 'none', onUpdate: () => { if (!s.dataset.guide) { s.style.setProperty('--mx', `${o.x}%`); s.style.setProperty('--my', `${o.y}%`); } }, scrollTrigger: { trigger: s, start: 'top 75%', end: 'bottom 45%', scrub: .6 } });
    });
  };

  const entrer = (el) => { if (!g || contextes.has(el)) return; contextes.set(el, g.context(() => animer(el), el)); ST.refresh(); };
  const sortir = (el) => { contextes.get(el)?.revert(); contextes.delete(el); $$('.is-anime', el).forEach((s) => s.classList.remove('is-anime', 'est-posee')); };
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
