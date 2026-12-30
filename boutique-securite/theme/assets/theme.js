/* Sécurité Premium : interactions de la boutique.
   Tout passe par la délégation d'événements : rien à rebrancher quand l'éditeur Shopify recharge une section. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const lireConfig = () => { try { return JSON.parse($('#config-theme').textContent); } catch { return null; } };
  const cfg = lireConfig();
  if (!cfg) return;
  const T = cfg.textes;
  const calme = matchMedia('(prefers-reduced-motion: reduce)');
  const annoncer = (texte) => { const z = $('#annonce-vocale'); if (z) { z.textContent = ''; requestAnimationFrame(() => { z.textContent = texte; }); } };
  const differer = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
  const enHtml = (texte) => new DOMParser().parseFromString(texte, 'text/html');
  const chargerScript = (src) => new Promise((ok, ko) => {
    if ($(`script[src="${src}"]`)?.dataset.pret) return ok();
    const s = document.createElement('script');
    s.src = src; s.async = false; s.onload = () => { s.dataset.pret = '1'; ok(); }; s.onerror = ko;
    document.head.append(s);
  });

  /* ---------- Fenêtres et tiroirs ---------- */
  const ouvrir = (d) => {
    if (!d || d.open) return;
    d.showModal();
    window.SecuAnim?.lenis?.stop();
    if (d.id === 'recherche') $('input[type=search]', d)?.focus();
    if (d.id === 'panier-lateral') chargerRecommandations(d);
  };
  const fermer = (d) => { if (d?.open) d.close(); };
  document.addEventListener('close', (e) => { if (e.target.matches?.('dialog')) window.SecuAnim?.lenis?.start(); }, true);

  /* ---------- Sous-menus ---------- */
  const fermerSousMenus = (sauf) => $$('[data-sous-menu][aria-expanded=true]').forEach((b) => { if (b !== sauf) b.setAttribute('aria-expanded', 'false'); });
  const survol = matchMedia('(hover: hover) and (min-width: 1100px)');
  let minuterie;
  document.addEventListener('pointerover', (e) => {
    if (!survol.matches || e.pointerType !== 'mouse') return;
    const item = e.target.closest?.('.nav__item');
    if (item) {
      clearTimeout(minuterie);
      const b = $('[data-sous-menu]', item);
      minuterie = setTimeout(() => { fermerSousMenus(b); b?.setAttribute('aria-expanded', 'true'); }, 90);
    } else if ($('[data-sous-menu][aria-expanded=true]') && !e.target.closest('.panneau')) {
      clearTimeout(minuterie);
      minuterie = setTimeout(() => fermerSousMenus(), 220);
    }
  });

  /* ---------- Panier ---------- */
  const sectionsPanier = () => {
    const page = $('[data-page-panier]');
    return ['panier-lateral', page?.dataset.sectionPanier].filter(Boolean);
  };
  const rafraichirPanier = (sections) => {
    if (!sections) return;
    const lateral = sections['panier-lateral'];
    if (lateral) {
      const neuf = $('[data-panier-contenu]', enHtml(lateral));
      const ancien = $('#panier-lateral [data-panier-contenu]');
      if (neuf && ancien) {
        const haut = $('.tiroir__corps', ancien)?.scrollTop || 0;
        ancien.replaceWith(neuf);
        const corps = $('.tiroir__corps', neuf); if (corps) corps.scrollTop = haut;
        const n = Number(neuf.dataset.nombre);
        $$('[data-pastille]').forEach((p) => {
          p.textContent = n; p.hidden = n === 0;
          p.classList.remove('rebond'); void p.offsetWidth; p.classList.add('rebond');
        });
        if ($('#panier-lateral').open) chargerRecommandations($('#panier-lateral'));
      }
    }
    const page = $('[data-page-panier]');
    if (page && sections[page.dataset.sectionPanier]) {
      const neuf = $('[data-page-panier]', enHtml(sections[page.dataset.sectionPanier]));
      if (neuf) page.replaceWith(neuf);
    }
  };
  const requetePanier = async (url, corps) => {
    const r = await fetch(`${url}.js`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...corps, sections: sectionsPanier(), sections_url: location.pathname }) });
    const d = await r.json();
    if (!r.ok || d.status >= 400) throw new Error(typeof d.description === 'string' ? d.description : d.errors || d.message || T.erreur);
    return d;
  };
  const changerLigne = async (cle, quantite, zone) => {
    const ligne = zone.closest('[data-ligne-panier]');
    ligne?.classList.add('en-attente');
    try {
      const d = await requetePanier(cfg.modif, { id: cle, quantity: quantite });
      rafraichirPanier(d.sections);
      annoncer(T.panier_maj);
    } catch (err) {
      ligne?.classList.remove('en-attente');
      const champ = $('input[data-ligne]', ligne); if (champ) champ.value = champ.defaultValue;
      annoncer(err.message);
      if (ligne) { let m = $('.message', ligne); if (!m) { m = document.createElement('p'); m.className = 'message message--erreur champ--large'; m.style.gridColumn = '1 / -1'; ligne.append(m); } m.textContent = err.message; }
    }
  };
  const changerLigneBientot = differer(changerLigne, 350);

  const ajouter = async (form, bouton) => {
    const boutons = [bouton, ...$$('button[type=submit]', form)].filter(Boolean);
    const libelle = $('[data-libelle]', form);
    const texte = libelle?.textContent;
    const erreur = $('[data-erreur]', form);
    if (erreur) erreur.hidden = true;
    boutons.forEach((b) => { b.disabled = true; });
    if (libelle) libelle.textContent = T.ajout_en_cours;
    const data = new FormData(form);
    data.append('sections', sectionsPanier().join(','));
    data.append('sections_url', location.pathname);
    let reussi = false;
    try {
      const r = await fetch(`${cfg.ajout}.js`, { method: 'POST', headers: { Accept: 'application/json' }, body: data });
      const d = await r.json();
      if (!r.ok || d.status) throw new Error(typeof d.description === 'string' ? d.description : d.message || T.erreur);
      reussi = true;
      rafraichirPanier(d.sections);
      annoncer(T.ajoute);
      if (libelle) libelle.textContent = T.ajoute;
      ouvrir($('#panier-lateral'));
    } catch (err) {
      annoncer(err.message);
      if (erreur) { erreur.textContent = err.message; erreur.hidden = false; }
      if (libelle) libelle.textContent = texte;
    }
    boutons.forEach((b) => { b.disabled = false; });
    if (reussi && libelle) setTimeout(() => { libelle.textContent = texte; }, 1800);
  };

  /* ---------- Recommandations (chargées à l'approche de l'écran) ---------- */
  const charger = async (zone) => {
    if (zone.dataset.charge) return;
    zone.dataset.charge = '1';
    const { produit, section, limite, intention } = zone.dataset;
    if (!produit) return;
    const u = `${cfg.racine.replace(/\/$/, '')}/recommendations/products?product_id=${produit}&limit=${limite}&section_id=${section}&intent=${intention}`;
    try {
      const r = await fetch(u); if (!r.ok) return;
      const doc = enHtml(await r.text());
      const source = $('[data-recommandations]', doc) || $('.shopify-section', doc);
      if (source && source.innerHTML.trim()) { zone.innerHTML = source.innerHTML; window.SecuAnim?.rafraichir?.(); }
    } catch { /* bloc facultatif : on n'affiche rien */ }
  };
  const chargerRecommandations = (racine) => $$('[data-recommandations]', racine).forEach(charger);
  const guetteur = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { guetteur.unobserve(e.target); charger(e.target); } }), { rootMargin: '500px' });
  const guetter = (r = document) => $$('main [data-recommandations]', r).forEach((z) => guetteur.observe(z));

  /* ---------- Fiche produit : variantes ---------- */
  let demandeVariante;
  const changerVariante = async (champ) => {
    const zone = champ.closest('[data-produit]');
    const choisis = $$('.option input:checked', zone);
    const url = champ.dataset.url || zone.dataset.url;
    const ids = choisis.map((c) => c.dataset.valeur).join(',');
    demandeVariante?.abort();
    demandeVariante = new AbortController();
    const focus = champ.id;
    try {
      const r = await fetch(`${url}?option_values=${ids}&section_id=${zone.dataset.section}`, { signal: demandeVariante.signal });
      if (!r.ok) throw new Error(T.erreur);
      const doc = enHtml(await r.text());
      $$('[data-maj]', doc).forEach((neuf) => {
        const ancien = $(`[data-maj="${neuf.dataset.maj}"]`, zone);
        if (!ancien) return;
        if (neuf.dataset.maj === 'achat') {
          const qte = $('input[name=quantity]', ancien)?.value; const q = $('input[name=quantity]', neuf); if (qte && q) q.value = qte;
          $$('[name^="properties"]', ancien).forEach((p) => { const n = $(`[name="${CSS.escape(p.name)}"]`, neuf); if (n) n.value = p.value; });
          if ($('.perso', ancien)?.open) $('.perso', neuf)?.setAttribute('open', '');
        }
        ancien.innerHTML = neuf.innerHTML;
      });
      $(`#${CSS.escape(focus)}`)?.focus({ preventScroll: true });
      window.Shopify?.PaymentButton?.init?.();
      const id = $('.achat input[name=id]', zone)?.value;
      if (id) history.replaceState({}, '', `${url}?variant=${id}`);
      const vue = $('.galerie__piste', doc)?.dataset.variante;
      if (vue) allerPhoto(zone, vue);
    } catch (err) { if (err.name !== 'AbortError') annoncer(T.erreur); }
  };
  const allerPhoto = (zone, id) => {
    const vue = $(`[data-media="${id}"]`, zone); const piste = $('.galerie__piste', zone);
    if (vue && piste) piste.scrollTo({ left: vue.offsetLeft - piste.offsetLeft, behavior: calme.matches ? 'auto' : 'smooth' });
  };
  const suivreGalerie = (r = document) => $$('[data-galerie]', r).forEach((g) => {
    const vignettes = $$('[data-vignette]', g); if (!vignettes.length) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      vignettes.forEach((v) => (v.dataset.vignette === e.target.dataset.media ? v.setAttribute('aria-current', 'true') : v.removeAttribute('aria-current')));
    }), { root: $('.galerie__piste', g), threshold: .6 });
    $$('.galerie__vue', g).forEach((v) => io.observe(v));
  });
  const suivreSommaire = (r = document) => $$('.legale__sommaire', r).forEach((s) => {
    const liens = new Map($$('a', s).map((a) => [document.getElementById(decodeURIComponent(a.hash.slice(1))), a])); liens.delete(null);
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      liens.forEach((a, bloc) => (bloc === e.target ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    }), { rootMargin: '-20% 0px -70%' });
    liens.forEach((a, bloc) => io.observe(bloc));
  });
  const suivreAchat = (r = document) => {
    const barre = $('[data-achat-fixe]', r); const cible = $('[data-maj=achat]', r);
    if (!barre || !cible) return;
    const pied = $('.pied'); let passe = false; let finPage = false;
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.target === pied) finPage = e.isIntersecting; else passe = !e.isIntersecting && e.boundingClientRect.top < 0; });
      const vue = passe && !finPage; barre.classList.toggle('est-visible', vue); barre.inert = !vue;
    });
    io.observe(cible); if (pied) io.observe(pied);
  };

  /* ---------- Recherche instantanée ---------- */
  let demandeRecherche;
  const chercher = differer(async (terme) => {
    const zone = $('#resultats-recherche'); if (!zone) return;
    demandeRecherche?.abort();
    if (terme.length < 2) { zone.innerHTML = ''; return; }
    demandeRecherche = new AbortController();
    const p = new URLSearchParams({ q: terme, section_id: 'recherche-predictive', 'resources[type]': 'product,collection,page,article', 'resources[limit]': '6', 'resources[options][unavailable_products]': 'last', 'resources[options][fields]': 'title,product_type,variants.title,variants.sku,tag,vendor' });
    try {
      const r = await fetch(`${cfg.recherche}?${p}`, { signal: demandeRecherche.signal }); if (!r.ok) return;
      zone.innerHTML = $('.shopify-section', enHtml(await r.text()))?.innerHTML || '';
    } catch { /* requête remplacée par la suivante */ }
  }, 220);

  /* ---------- Filtres et tri ---------- */
  const filtrer = async (url, pousser = true) => {
    const zone = $('[data-resultats]'); if (!zone) { location.href = url; return; }
    const partie = $('[data-zone]', zone); partie.classList.add('en-attente');
    try {
      const u = new URL(url, location.origin); if (pousser) { history.pushState({ filtres: true }, '', u); adresse = u.pathname + u.search; }
      u.searchParams.set('section_id', zone.dataset.section);
      const r = await fetch(u); if (!r.ok) throw new Error();
      const doc = enHtml(await r.text());
      const ouverts = $$('.filtre[open]', zone).map((d) => d.id); const focus = document.activeElement?.id;
      partie.innerHTML = $('[data-zone]', doc).innerHTML;
      const form = $('[data-filtres-form]', zone); const neuf = $('[data-filtres-form]', doc);
      if (form && neuf) { $$('.filtre', neuf).forEach((d) => { d.open = ouverts.includes(d.id); }); form.innerHTML = neuf.innerHTML; }
      const pied = $('.filtres__pied', zone); const np = $('.filtres__pied', doc); if (pied && np) pied.innerHTML = np.innerHTML;
      if (focus) document.getElementById(focus)?.focus({ preventScroll: true });
      annoncer($('.outils__nombre', partie)?.textContent || '');
      window.SecuAnim?.rafraichir?.();
    } catch { location.href = url; return; }
    partie.classList.remove('en-attente');
  };
  const filtrerForm = differer((form) => {
    const p = new URLSearchParams(); new FormData(form).forEach((v, k) => { if (v !== '') p.append(k, v); });
    filtrer(`${form.getAttribute('action')}?${p}`);
  }, 250);
  let adresse = location.pathname + location.search;
  addEventListener('popstate', () => { const a = location.pathname + location.search; if (a !== adresse && $('[data-resultats]')) { adresse = a; filtrer(location.href, false); } });

  /* ---------- Marquage ---------- */
  const majMarquage = (form) => {
    const scene = $('[data-scene]', form.closest('section')); if (!scene) return;
    const [societe, numero] = $$('input[type=text]', form);
    const nom = (societe.value || societe.placeholder).toUpperCase();
    $$('[data-societe]', scene).forEach((t) => {
      t.textContent = nom; t.removeAttribute('textLength');
      const max = Number(t.dataset.max);
      const estimation = nom.length * (max > 100 ? 16 : 8.8);
      if (estimation > max) { t.setAttribute('textLength', max); t.setAttribute('lengthAdjust', 'spacingAndGlyphs'); }
    });
    $$('[data-numero]', scene).forEach((t) => { t.textContent = numero.value || numero.placeholder; });
  };
  document.addEventListener('pointermove', (e) => {
    const s = e.target.closest?.('[data-scene]'); if (!s) return;
    const b = s.getBoundingClientRect(); s.dataset.guide = 'visiteur';
    s.style.setProperty('--mx', `${e.clientX - b.left}px`); s.style.setProperty('--my', `${e.clientY - b.top}px`);
  }, { passive: true });

  /* ---------- Formulaires ---------- */
  const preremplir = async () => {
    const etat = $('[data-etat]'); if (etat) etat.focus();
    const form = $('[data-prerempli]'); if (!form) return;
    const p = new URLSearchParams(location.search);
    const zone = $('[data-message]', form);
    $$('[data-param]', form).forEach((c) => { const v = p.get(c.dataset.param); if (v && !c.value) c.value = v; });
    $$('[data-param-case]', form).forEach((c) => { if (p.get(c.dataset.paramCase)) c.checked = true; });
    if (zone && !zone.value && p.get('produit')) zone.value = `${p.get('produit')}${p.get('ref') ? ` (réf. ${p.get('ref')})` : ''}\n`;
    if (zone && !zone.value && p.get('panier')) {
      try {
        const c = await (await fetch(`${cfg.panier}.js`)).json();
        zone.value = c.items.map((i) => `${i.quantity} × ${i.title}${i.sku ? ` (réf. ${i.sku})` : ''}`).join('\n');
      } catch { /* le champ reste vide */ }
    }
  };
  const preparerRetractation = () => $$('[data-retractation]').forEach((form) => {
    const suivant = $('[data-suivant]', form); const confirmer = $('[data-confirmer]', form); if (!suivant || suivant.dataset.pret) return;
    suivant.dataset.pret = '1'; suivant.hidden = false; confirmer.hidden = true;
  });

  const cookies = (b) => {
    if (window.privacyBanner?.showPreferences) window.privacyBanner.showPreferences();
    else if (b.dataset.repli) location.href = b.dataset.repli;
    else annoncer(T.erreur);
  };

  /* ---------- Écouteurs ---------- */
  document.addEventListener('click', (e) => {
    const c = e.target; if (!(c instanceof Element)) return;
    const ouvreur = c.closest('[data-ouvrir]');
    if (ouvreur) { const d = $(ouvreur.dataset.ouvrir); if (d && !(e.metaKey || e.ctrlKey)) { e.preventDefault(); ouvrir(d); } return; }
    if (c.closest('[data-fermer]')) { fermer(c.closest('dialog')); return; }
    if (c.matches('dialog') && c.open) { const b = c.getBoundingClientRect(); if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) fermer(c); return; }

    const sm = c.closest('[data-sous-menu]');
    if (sm) {
      const ouvert = sm.getAttribute('aria-expanded') === 'true';
      if (survol.matches && e.detail > 0) { clearTimeout(minuterie); fermerSousMenus(sm); sm.setAttribute('aria-expanded', 'true'); return; }
      fermerSousMenus(); sm.setAttribute('aria-expanded', String(!ouvert)); return;
    }
    if (!c.closest('.panneau')) fermerSousMenus();

    const retirer = c.closest('[data-retirer]');
    if (retirer) { e.preventDefault(); changerLigne(retirer.dataset.retirer, 0, retirer); return; }
    const pas = c.closest('[data-pas]');
    if (pas) {
      const champ = $('input', pas.closest('[data-quantite]'));
      const avant = champ.value; if (pas.dataset.pas > 0) champ.stepUp(); else champ.stepDown();
      if (champ.value !== avant) champ.dispatchEvent(new Event('change', { bubbles: true })); return;
    }
    const vignette = c.closest('[data-vignette]'); if (vignette) { allerPhoto(vignette.closest('[data-galerie]'), vignette.dataset.vignette); return; }
    const zoom = c.closest('[data-zoom]');
    if (zoom) { const d = $('#zoom'); const img = $('img', d); img.src = zoom.dataset.zoom; img.alt = $('img', zoom)?.alt || ''; img.hidden = false; ouvrir(d); return; }
    if (c.closest('[data-zoom-cadre]')) { fermer($('#zoom')); return; }
    const fl = c.closest('[data-filtre-lien]'); if (fl) { e.preventDefault(); filtrer(fl.href); return; }
    const vb = c.closest('[data-vue-bouton]');
    if (vb) { const s = vb.closest('[data-scene]'); s.dataset.vue = vb.dataset.vueBouton; $$('[data-vue-bouton]', s).forEach((b) => b.setAttribute('aria-pressed', String(b === vb))); return; }
    const onglet = c.closest('[role=tab]'); if (onglet) { activerOnglet(onglet); return; }
    const ck = c.closest('[data-cookies]'); if (ck) { cookies(ck); return; }

    const suivant = c.closest('[data-suivant]');
    if (suivant) {
      const form = suivant.closest('form'); if (!form.reportValidity()) return;
      const dl = $('dl', form); dl.innerHTML = '';
      $$('[data-etape="1"] .champ', form).forEach((ch) => {
        const v = $('input, textarea', ch).value; if (!v) return;
        const l = document.createElement('div'); const dt = document.createElement('dt'); const dd = document.createElement('dd');
        dt.textContent = $('label', ch).textContent.replace('*', '').trim(); dd.textContent = v; l.append(dt, dd); dl.append(l);
      });
      $('[data-etape="1"]', form).hidden = true; $('[data-recapitulatif]', form).hidden = false; $('[data-confirmer]', form).hidden = false; $('[data-confirmer]', form).focus(); return;
    }
    const modifier = c.closest('[data-modifier]');
    if (modifier) { const form = modifier.closest('form'); $('[data-etape="1"]', form).hidden = false; $('[data-recapitulatif]', form).hidden = true; $('[data-confirmer]', form).hidden = true; $('input:not([type=hidden])', form).focus(); }
  });

  const activerOnglet = (o) => {
    $$('[role=tab]', o.closest('[role=tablist]')).forEach((t) => {
      const actif = t === o; t.setAttribute('aria-selected', String(actif)); t.tabIndex = actif ? 0 : -1;
      const p = document.getElementById(t.getAttribute('aria-controls')); if (p) p.hidden = !actif;
    });
    o.focus({ preventScroll: true }); window.SecuAnim?.rafraichir?.();
  };
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { const b = $('[data-sous-menu][aria-expanded=true]'); if (b) { fermerSousMenus(); b.focus(); } }
    const o = e.target.closest?.('[role=tab]');
    if (o && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      const l = $$('[role=tab]', o.closest('[role=tablist]')); const i = l.indexOf(o) + (e.key === 'ArrowRight' ? 1 : -1); e.preventDefault(); activerOnglet(l.at(i % l.length));
    }
    // Entrée ne doit pas sauter l'étape de vérification de la rétractation
    if (e.key === 'Enter' && e.target.matches?.('[data-retractation] [data-etape="1"] input')) { e.preventDefault(); $('[data-suivant]', e.target.form)?.click(); }
  });
  document.addEventListener('submit', (e) => {
    const f = e.target;
    if (f.matches('[data-ajout-panier]')) { e.preventDefault(); ajouter(f, e.submitter); }
    if (f.matches('[data-filtres-form]')) { e.preventDefault(); filtrerForm(f); }
  });
  document.addEventListener('change', (e) => {
    const c = e.target;
    if (c.matches('.option input')) changerVariante(c);
    else if (c.matches('input[data-ligne]')) changerLigneBientot(c.dataset.ligne, Number(c.value), c);
    else if (c.closest('[data-filtres-form]')) filtrerForm(c.closest('form'));
    else if (c.matches('[data-soumettre]')) c.form.submit();
    else if (c.matches('[data-note]')) requetePanier(cfg.maj, { note: c.value }).catch(() => {});
  });
  document.addEventListener('input', (e) => {
    const c = e.target;
    if (c.id === 'champ-recherche') chercher(c.value.trim());
    if (c.form?.matches('[data-marquage]')) majMarquage(c.form);
  });

  /* ---------- En-tête compact ---------- */
  const sentinelle = $('#sentinelle');
  if (sentinelle) new IntersectionObserver(([e]) => $('[data-entete]')?.classList.toggle('est-compact', !e.isIntersecting)).observe(sentinelle);

  /* ---------- Animations : chargées après l'essentiel, jamais bloquantes ---------- */
  const chargerAnimations = async () => {
    if (!cfg.anim.actives || calme.matches) return;
    try {
      await chargerScript(cfg.scripts.gsap); await chargerScript(cfg.scripts.scroll);
      if (cfg.anim.lenis && !cfg.editeur && matchMedia('(hover: hover) and (pointer: fine)').matches) await chargerScript(cfg.scripts.lenis);
      await chargerScript(cfg.scripts.animations); window.SecuAnim?.demarrer(cfg);
    } catch { /* sans GSAP, la page reste complète et lisible */ }
  };

  const lottie = (r = document) => $$('[data-lottie]', r).forEach((z) => {
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return; io.disconnect(); if (calme.matches) return;
      try {
        await chargerScript(cfg.scripts.lottie); const boite = document.createElement('div');
        const a = window.lottie.loadAnimation({ container: boite, renderer: 'svg', loop: z.dataset.boucle === 'true', autoplay: true, path: z.dataset.lottie });
        a.addEventListener('DOMLoaded', () => z.replaceChildren(boite)); z._lottie = a;
      } catch { /* l'icône fixe reste affichée */ }
    }, { rootMargin: '100px' });
    io.observe(z);
  });

  const initialiser = (r = document) => { guetter(r); suivreGalerie(r); suivreSommaire(r); suivreAchat(r); preparerRetractation(); lottie(r); };
  initialiser(); preremplir();
  if (document.readyState === 'complete') chargerAnimations(); else addEventListener('load', () => (window.requestIdleCallback || setTimeout)(chargerAnimations, { timeout: 1500 }));

  /* ---------- Éditeur de thème ---------- */
  document.addEventListener('shopify:section:load', (e) => { initialiser(e.target); window.SecuAnim?.entrer(e.target); });
  document.addEventListener('shopify:section:unload', (e) => { $$('[data-lottie]', e.target).forEach((z) => z._lottie?.destroy()); window.SecuAnim?.sortir(e.target); });
  document.addEventListener('shopify:section:select', (e) => { if ($('#panier-lateral', e.target)) ouvrir($('#panier-lateral')); });
  document.addEventListener('shopify:section:deselect', (e) => fermer($('dialog[open]', e.target)));
  document.addEventListener('shopify:block:select', (e) => { const p = e.target.closest('[role=tabpanel]'); if (p) { const o = document.getElementById(p.getAttribute('aria-labelledby')); if (o) activerOnglet(o); } });
})();
