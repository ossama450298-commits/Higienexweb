/* ============================================================
   HIGIENEX — El focus del teclat queda dins de les finestres obertes
   Amb una finestra oberta (entrar, cistell, pagament, àrea de client…), la tecla Tab
   recorre només els seus controls i torna a començar; en obrir-la, el focus hi entra,
   i en tancar-la torna on era. Així qui fa servir teclat o lector de pantalla no es
   perd per la pàgina de darrere (WCAG 2.4.3).
   ============================================================ */
(function () {
  'use strict';
  // De la més «de sobre» a la més «de sota»: si n'hi ha dues d'obertes, mana la primera.
  var FINESTRES = [
    { sel: '#paymentModal', oberta: function (e) { return e.style.display && e.style.display !== 'none'; } },
    { sel: '#authModal', caixa: '#authModalBox', oberta: function (e) { return e.classList.contains('open'); } },
    { sel: '#hxaPag', oberta: function (e) { return !e.hidden && e.offsetParent !== null; } },
    { sel: '#hxArea', oberta: function (e) { return !e.hidden; } },
    { sel: '#pedidosSection', oberta: function (e) { return e.classList.contains('open'); } },
  ];
  var ENFOCABLES = 'a[href], button:not([disabled]), input:not([disabled]):not([type=hidden]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  function oberta() {
    for (var i = 0; i < FINESTRES.length; i++) {
      var f = FINESTRES[i], e = document.querySelector(f.sel);
      if (e && f.oberta(e)) return (f.caixa && document.querySelector(f.caixa)) || e;
    }
    return null;
  }
  function enfocables(c) {
    return [].filter.call(c.querySelectorAll(ENFOCABLES), function (x) {
      if (x.closest('[aria-hidden="true"]')) return false;
      var r = x.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && getComputedStyle(x).visibility !== 'hidden';
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    var c = oberta();
    if (!c) return;
    var l = enfocables(c);
    if (!l.length) return;
    var a = document.activeElement, primer = l[0], darrer = l[l.length - 1];
    if (!c.contains(a)) { e.preventDefault(); (e.shiftKey ? darrer : primer).focus(); return; }
    if (!e.shiftKey && a === darrer) { e.preventDefault(); primer.focus(); }
    else if (e.shiftKey && a === primer) { e.preventDefault(); darrer.focus(); }
  }, true);

  // En obrir una finestra el focus hi entra; en tancar-la torna on era.
  var anterior = null, actual = null;
  function revisar() {
    var c = oberta();
    if (c === actual) return;
    if (c && !actual) {
      anterior = document.activeElement;
      setTimeout(function () {
        if (c.contains(document.activeElement)) return; // la finestra ja ha posat el focus on calia
        var l = enfocables(c);
        if (l.length) l[0].focus({ preventScroll: true });
      }, 60);
    } else if (!c && actual) {
      var tornar = anterior;
      anterior = null;
      if (tornar && document.contains(tornar) && tornar.getBoundingClientRect().width > 0) {
        try { tornar.focus({ preventScroll: true }); } catch (x) { /* l'element ja no es pot enfocar */ }
      }
    }
    actual = c;
  }
  function iniciar() {
    var obs = new MutationObserver(revisar);
    FINESTRES.forEach(function (f) {
      var e = document.querySelector(f.sel);
      if (e) obs.observe(e, { attributes: true, attributeFilter: ['class', 'style', 'hidden'] });
    });
    // l'àrea de client i alguns panells es creen més tard
    new MutationObserver(function () {
      FINESTRES.forEach(function (f) {
        var e = document.querySelector(f.sel);
        if (e && !e._hxFocus) { e._hxFocus = true; obs.observe(e, { attributes: true, attributeFilter: ['class', 'style', 'hidden'] }); revisar(); }
      });
    }).observe(document.body, { childList: true });
  }
  // Preguntes freqüents: cada pregunta es pot obrir amb el teclat (Enter o espai) i diu si és oberta
  function preguntes() {
    [].forEach.call(document.querySelectorAll('.faq-q'), function (q) {
      if (q._hxTeclat) return;
      q._hxTeclat = true;
      q.setAttribute('role', 'button');
      q.setAttribute('tabindex', '0');
      var item = q.closest('.faq-item');
      var posar = function () { q.setAttribute('aria-expanded', item && item.classList.contains('open') ? 'true' : 'false'); };
      posar();
      if (item) new MutationObserver(posar).observe(item, { attributes: true, attributeFilter: ['class'] });
      q.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); q.click(); }
      });
    });
  }
  var iniciarFinestres = iniciar;
  iniciar = function () { iniciarFinestres(); preguntes(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
