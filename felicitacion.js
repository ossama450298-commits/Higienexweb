/* Felicitación de Navidad y Año Nuevo, en el idioma de la web.
   Sale una sola vez por visitante y temporada, del 15 de diciembre al 6 de enero,
   cuando ya no está el aviso de cookies. ?felicitacion=1 la fuerza para probarla. */
(function () {
  'use strict';
  var hoy = new Date(), mes = hoy.getMonth(), dia = hoy.getDate();
  var forzar = /[?&]felicitacion=1\b/.test(location.search);
  if (!forzar && !((mes === 11 && dia >= 15) || (mes === 0 && dia <= 6))) return;
  var anyo = mes === 11 ? hoy.getFullYear() + 1 : hoy.getFullYear();
  var CLAVE = 'hx_felicitacion_' + anyo;
  try { if (!forzar && localStorage.getItem(CLAVE)) return; } catch (e) { /* sin almacenamiento */ }

  var T = {
    ca: ['Bon Nadal i feliç Any Nou!', "Tot l'equip d'HIGIENEX et desitja unes bones festes i un " + anyo + " ple d'èxits.", 'Gràcies', 'Tancar'],
    es: ['¡Feliz Navidad y próspero Año Nuevo!', 'Todo el equipo de HIGIENEX te desea unas felices fiestas y un ' + anyo + ' lleno de éxitos.', 'Gracias', 'Cerrar'],
    en: ['Merry Christmas and a Happy New Year!', 'The whole HIGIENEX team wishes you happy holidays and a successful ' + anyo + '.', 'Thank you', 'Close'],
    fr: ['Joyeux Noël et bonne année !', "Toute l'équipe HIGIENEX vous souhaite de joyeuses fêtes et une année " + anyo + ' pleine de réussite.', 'Merci', 'Fermer'],
    de: ['Frohe Weihnachten und ein gutes neues Jahr!', 'Das ganze HIGIENEX-Team wünscht Ihnen frohe Festtage und ein erfolgreiches Jahr ' + anyo + '.', 'Danke', 'Schließen'],
    ar: ['عيد ميلاد مجيد وسنة جديدة سعيدة!', 'يتمنى لك فريق HIGIENEX بأكمله أعيادًا سعيدة وعام ' + anyo + ' مليئًا بالنجاح.', 'شكرًا', 'إغلاق']
  };
  function idioma() {
    var l = 'ca';
    try { l = localStorage.getItem('hx_lang') || 'ca'; } catch (e) { /* sin almacenamiento */ }
    return T[l] ? l : 'ca';
  }

  var CSS =
    '#hxFeliz{position:fixed;inset:0;z-index:1000001;display:flex;align-items:center;justify-content:center;padding:1.2rem;background:rgba(8,22,34,.55);opacity:0;transition:opacity .35s}' +
    '#hxFeliz.on{opacity:1}' +
    '#hxFeliz .fz-caja{position:relative;max-width:440px;width:100%;overflow:hidden;text-align:center;color:#fff;border-radius:18px;padding:2.4rem 1.8rem 1.8rem;' +
      'background:radial-gradient(80% 60% at 50% 0%,rgba(79,169,210,.35),transparent 70%),#0E2A3F;box-shadow:0 24px 60px rgba(0,0,0,.45);transform:translateY(14px) scale(.97);transition:transform .35s}' +
    '#hxFeliz.on .fz-caja{transform:none}' +
    '#hxFeliz .fz-logo{font-family:Georgia,"Times New Roman",serif;font-size:1.05rem;letter-spacing:3px;opacity:.9;margin-bottom:1rem}' +
    '#hxFeliz .fz-logo span{color:#F2A900}' +
    '#hxFeliz .fz-estrella{font-size:2.6rem;line-height:1;margin-bottom:.6rem;color:#F2A900;text-shadow:0 0 18px rgba(242,169,0,.6)}' +
    '#hxFeliz h2{font-family:Georgia,"Times New Roman",serif;font-weight:normal;font-size:clamp(1.55rem,5vw,1.95rem);line-height:1.2;margin:0 0 .8rem;color:#fff}' +
    '#hxFeliz p{font-size:1rem;line-height:1.6;color:rgba(255,255,255,.88);margin:0 0 1.6rem}' +
    '#hxFeliz .fz-ok{font:inherit;font-weight:700;font-size:.98rem;background:#F2A900;color:#1A1A1A;border:0;border-radius:10px;padding:.8rem 2rem;cursor:pointer}' +
    '#hxFeliz .fz-ok:hover{background:#FFBA1F}' +
    '#hxFeliz .fz-x{position:absolute;top:.6rem;inset-inline-end:.7rem;width:36px;height:36px;border:0;border-radius:50%;background:rgba(255,255,255,.1);color:#fff;font-size:1.3rem;line-height:1;cursor:pointer}' +
    '#hxFeliz .fz-x:hover{background:rgba(255,255,255,.2)}' +
    '#hxFeliz button:focus-visible{outline:3px solid #F2A900;outline-offset:2px}' +
    '#hxFeliz .fz-copo{position:absolute;top:-10px;color:#fff;opacity:.7;pointer-events:none;animation:fzCae linear infinite}' +
    '@keyframes fzCae{to{transform:translateY(520px) rotate(200deg)}}' +
    '@media (prefers-reduced-motion:reduce){#hxFeliz,#hxFeliz .fz-caja{transition:none}#hxFeliz .fz-copo{display:none}}';

  var abierto = false, antesFoco = null;
  function mostrar() {
    if (abierto || document.getElementById('hxFeliz')) return;
    abierto = true;
    var l = idioma(), t = T[l];
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var copos = '';
    for (var i = 0; i < 14; i++) {
      copos += '<span class="fz-copo" aria-hidden="true" style="left:' + (Math.random() * 100).toFixed(1) + '%;font-size:' + (8 + Math.random() * 10).toFixed(0) +
        'px;animation-duration:' + (5 + Math.random() * 6).toFixed(1) + 's;animation-delay:-' + (Math.random() * 8).toFixed(1) + 's">❄</span>';
    }
    var d = document.createElement('div');
    d.id = 'hxFeliz';
    d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'hxFelizT');
    d.setAttribute('lang', l); d.setAttribute('dir', l === 'ar' ? 'rtl' : 'ltr');
    d.innerHTML = '<div class="fz-caja">' + copos +
      '<button type="button" class="fz-x" aria-label="' + t[3] + '">×</button>' +
      '<div class="fz-logo" dir="ltr">HIGIENE<span>X</span></div>' +
      '<div class="fz-estrella" aria-hidden="true">★</div>' +
      '<h2 id="hxFelizT">' + t[0] + '</h2><p>' + t[1] + '</p>' +
      '<button type="button" class="fz-ok">' + t[2] + '</button></div>';
    document.body.appendChild(d);
    antesFoco = document.activeElement;
    requestAnimationFrame(function () { d.classList.add('on'); d.querySelector('.fz-ok').focus(); });
    d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('.fz-ok, .fz-x')) cerrar(); });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') cerrar();
      else if (e.key === 'Tab') {   // el foco no sale de la ventana
        var b = d.querySelectorAll('button'), f = b[0], u = b[b.length - 1];
        if (e.shiftKey && document.activeElement === f) { e.preventDefault(); u.focus(); }
        else if (!e.shiftKey && document.activeElement === u) { e.preventDefault(); f.focus(); }
      }
    });
  }
  function cerrar() {
    var d = document.getElementById('hxFeliz');
    if (!d) return;
    try { localStorage.setItem(CLAVE, '1'); } catch (e) { /* sin almacenamiento */ }
    d.classList.remove('on');
    setTimeout(function () { d.remove(); }, 350);
    if (antesFoco && antesFoco.focus) antesFoco.focus();
  }

  // Esperar a que no esté el aviso de cookies, para no poner una ventana encima de otra.
  function cookiesVisible() {
    var c = document.getElementById('hgCookieModal');
    if (!c) return false;
    var s = getComputedStyle(c);
    return s.display !== 'none' && s.visibility !== 'hidden' && c.getBoundingClientRect().height > 0;
  }
  var intentos = 0;
  function esperar() {
    if (cookiesVisible()) { if (++intentos < 600) setTimeout(esperar, 1000); return; }
    setTimeout(function () { if (!cookiesVisible()) mostrar(); else esperar(); }, 1200);
  }
  if (document.readyState === 'complete') esperar();
  else window.addEventListener('load', esperar);
})();
