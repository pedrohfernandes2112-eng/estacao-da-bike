/* Catálogo: abre só pelos botões [data-abre-catalogo] (menu e Hall), fecha no "Fechar", no Esc
   e no botão voltar do celular. Enquanto aberto, a página de trás não rola e o foco fica dentro dele. */
(function () {
  'use strict';
  var cat = document.querySelector('[data-catalogo]');
  if (!cat) return;
  var root = document.documentElement, rol = cat.querySelector('[data-rolagem]'), titulo = document.getElementById('h-cat');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var aberto = false, origem = null, comHistorico = false;
  var botoes = [].slice.call(document.querySelectorAll('[data-abre-catalogo]'));

  function marcar(v) { botoes.forEach(function (b) { b.setAttribute('aria-expanded', String(v)); }); }
  function fecharMenu() {
    var nav = document.getElementById('nav'), mb = document.querySelector('.menu-btn');
    if (nav) nav.classList.remove('is-open');
    if (mb) mb.setAttribute('aria-expanded', 'false');
  }

  function abrir(btn) {
    if (aberto) return;
    aberto = true; origem = btn || document.activeElement;
    fecharMenu();
    cat.classList.add('is-open');
    root.classList.add('catalogo-aberto');
    rol.scrollTop = 0;
    if (window.__lenis) window.__lenis.stop();
    marcar(true);
    try { history.pushState({ catalogo: 1 }, ''); comHistorico = true; } catch (e) { comHistorico = false; }
    titulo.focus({ preventScroll: true });
  }

  function fechar(pelaHistoria, devolverFoco) {
    if (!aberto) return;
    aberto = false;
    cat.classList.remove('is-open');
    root.classList.remove('catalogo-aberto');
    if (window.__lenis) window.__lenis.start();
    marcar(false);
    if (!pelaHistoria && comHistorico) { comHistorico = false; history.back(); }
    if (devolverFoco !== false && origem && origem.focus) origem.focus({ preventScroll: true });
  }

  document.addEventListener('click', function (e) {
    var ab = e.target.closest('[data-abre-catalogo]');
    if (ab) { e.preventDefault(); abrir(ab); return; }
    if (!aberto) return;
    if (e.target.closest('[data-fecha-catalogo]')) { fechar(); return; }
    var ir = e.target.closest('[data-ir]');
    if (ir) {
      var alvo = document.getElementById(ir.getAttribute('data-ir'));
      if (alvo) rol.scrollTo({ top: alvo.offsetTop - 4, behavior: reduce ? 'auto' : 'smooth' });
      return;
    }
    var ver = e.target.closest('[data-ver-na-vitrine]');
    if (ver) {
      // fecha o catálogo e abre essa bike no palco da vitrine
      fechar(false, false);
      var slug = ver.getAttribute('data-ver-na-vitrine');
      requestAnimationFrame(function () { if (window.__hall) window.__hall.abrir(slug); });
    }
  });

  document.addEventListener('keydown', function (e) {
    if (!aberto) return;
    if (e.key === 'Escape') { e.preventDefault(); fechar(); return; }
    if (e.key !== 'Tab') return;
    // o foco não sai do catálogo enquanto ele está aberto
    var f = [].slice.call(cat.querySelectorAll('a[href],button:not([disabled])')).filter(function (x) { return x.offsetParent !== null; });
    if (!f.length) return;
    var primeiro = f[0], ultimo = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === primeiro || document.activeElement === titulo)) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
  });

  window.addEventListener('popstate', function () { if (aberto) { comHistorico = false; fechar(true); } });
})();
