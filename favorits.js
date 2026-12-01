/* ============================================================
   HIGIENEX — Preferits i productes habituals
   · Un cor a cada targeta de producte per desar-lo als preferits.
   · A l'àrea de client (Inici): els preferits i el que més demana el client,
     amb «Afegir» i «Afegir-ho tot al cistell».
   Els preferits es guarden al servidor amb el compte (GET/POST /api/cuenta/favoritos),
   així es veuen des de qualsevol dispositiu. Textos en els 6 idiomes de la web.
   ============================================================ */
(function () {
  'use strict';
  var LANGS = ['ca', 'es', 'en', 'fr', 'de', 'ar'];
  var TX = {
    titol: ['Els teus preferits', 'Tus favoritos', 'Your favourites', 'Vos favoris', 'Ihre Favoriten', 'المفضلة لديك'],
    buit: ['Toca el cor ♡ d’un producte del catàleg per tenir-lo aquí.', 'Toca el corazón ♡ de un producto del catálogo para tenerlo aquí.', 'Tap the heart ♡ on a catalogue product to keep it here.', 'Touchez le cœur ♡ d’un produit du catalogue pour le retrouver ici.', 'Tippen Sie auf das Herz ♡ eines Produkts im Katalog, um es hier zu speichern.', 'اضغط على القلب ♡ في منتج من الكتالوج لحفظه هنا.'],
    habituals: ['El que més demanes', 'Lo que más pides', 'What you order most', 'Ce que vous commandez le plus', 'Was Sie am häufigsten bestellen', 'ما تطلبه أكثر'],
    afegir: ['Afegir', 'Añadir', 'Add', 'Ajouter', 'Hinzufügen', 'إضافة'],
    tots: ['Afegir-ho tot al cistell', 'Añadir todo al carrito', 'Add all to basket', 'Tout ajouter au panier', 'Alles in den Warenkorb', 'إضافة الكل إلى السلة'],
    marcar: ['Desar als preferits', 'Guardar en favoritos', 'Save to favourites', 'Ajouter aux favoris', 'Zu Favoriten hinzufügen', 'حفظ في المفضلة'],
    treure: ['Treure dels preferits', 'Quitar de favoritos', 'Remove from favourites', 'Retirer des favoris', 'Aus Favoriten entfernen', 'إزالة من المفضلة'],
    login: ['Inicia sessió per desar els teus preferits', 'Inicia sesión para guardar tus favoritos', 'Sign in to save your favourites', 'Connectez-vous pour enregistrer vos favoris', 'Melden Sie sich an, um Favoriten zu speichern', 'سجّل الدخول لحفظ المفضلة'],
    desat: ['Desat als preferits', 'Guardado en favoritos', 'Saved to favourites', 'Ajouté aux favoris', 'Zu Favoriten hinzugefügt', 'تم الحفظ في المفضلة'],
    tret: ['Tret dels preferits', 'Quitado de favoritos', 'Removed from favourites', 'Retiré des favoris', 'Aus Favoriten entfernt', 'تمت الإزالة من المفضلة'],
    error: ['No s’han pogut desar els preferits. Torna-ho a provar.', 'No se han podido guardar los favoritos. Vuelve a intentarlo.', 'Favourites could not be saved. Please try again.', 'Impossible d’enregistrer les favoris. Réessayez.', 'Favoriten konnten nicht gespeichert werden. Bitte erneut versuchen.', 'تعذّر حفظ المفضلة. حاول مرة أخرى.'],
    vegades: ['{0} comandes', '{0} pedidos', '{0} orders', '{0} commandes', '{0} Bestellungen', '{0} طلبات'],
  };
  function lang() {
    var l = 'ca';
    try { l = localStorage.getItem('hx_lang') || 'ca'; } catch (e) { /* sense emmagatzematge */ }
    return LANGS.indexOf(l) >= 0 ? l : 'ca';
  }
  function t(k, n) { var v = (TX[k] || [k])[LANGS.indexOf(lang())] || TX[k][0]; return n == null ? v : v.replace('{0}', n); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function toast(m, i) { if (typeof window.showToast === 'function') window.showToast(m, i || '✅'); }
  function logat() { return !!(window.HX_USER && window.HX_USER.role !== 'admin' && typeof window.hxApiToken === 'function' && window.hxApiToken()); }

  var FAV = { llista: [], carregat: false };
  function es(nom) { return FAV.llista.indexOf(nom) >= 0; }

  function carregar() {
    if (!logat()) { FAV.llista = []; FAV.carregat = true; pintarCors(); return; }
    // en iniciar sessió: si el cistell és buit es recupera el del compte; si no, es guarda al compte
    // (recordatori de cistell oblidat). Si s'hi ha arribat des del correu, s'obre el cistell.
    var rec = typeof window.hxRecuperarCarret === 'function' ? window.hxRecuperarCarret() : Promise.resolve();
    rec.then(function () {
      if (typeof window.hxSincronitzarCarret === 'function') window.hxSincronitzarCarret();
      var obrir = false;
      try { obrir = sessionStorage.getItem('hx_obrir_carret') === '1'; sessionStorage.removeItem('hx_obrir_carret'); } catch (e) { obrir = false; }
      if (obrir && typeof window.openCartDrawer === 'function') window.openCartDrawer();
    });
    window.hxApi('/cuenta/favoritos').then(function (d) {
      FAV.llista = (d && d.favoritos) || [];
      FAV.carregat = true;
      pintarCors();
      repintarArea();
    }).catch(function () { /* sense connexió: es tornarà a provar en iniciar sessió */ });
  }
  function desar(abans) {
    return window.hxApi('/cuenta/favoritos', { method: 'POST', body: { favoritos: FAV.llista } }).catch(function () {
      FAV.llista = abans; // si no s'ha pogut desar, es torna a com estava
      pintarCors();
      repintarArea();
      toast(t('error'), '⚠️');
    });
  }
  function canviar(nom) {
    if (!logat()) {
      toast(t('login'), '🔐');
      if (typeof window.openAuthModal === 'function') { window.openAuthModal(); if (typeof window.switchTab === 'function') window.switchTab('login'); }
      return;
    }
    var abans = FAV.llista.slice();
    if (es(nom)) { FAV.llista = FAV.llista.filter(function (x) { return x !== nom; }); toast(t('tret'), '♡'); }
    else { FAV.llista = [nom].concat(FAV.llista).slice(0, 40); toast(t('desat'), '♥'); }
    pintarCors();
    repintarArea();
    desar(abans);
  }

  /* ---------- Cors a les targetes del catàleg ---------- */
  function nomDeTargeta(card) {
    var b = card.querySelector('[onclick^="addToCart("]');
    var m = b && /addToCart\('((?:[^'\\]|\\.)+)'/.exec(b.getAttribute('onclick'));
    return m ? m[1].replace(/\\'/g, "'") : '';
  }
  function pintarCors() {
    [].forEach.call(document.querySelectorAll('#pedidosGrid .pedido-card-new'), function (card) {
      var nom = nomDeTargeta(card), wrap = card.querySelector('.prod-img-wrap') || card;
      if (!nom) return;
      var b = wrap.querySelector('.hx-fav');
      if (!b) {
        b = document.createElement('button');
        b.type = 'button';
        b.className = 'hx-fav';
        b.setAttribute('data-fav', nom);
        wrap.appendChild(b);
      }
      var on = es(nom);
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.setAttribute('aria-label', (on ? t('treure') : t('marcar')) + ': ' + nom);
      b.title = on ? t('treure') : t('marcar');
      b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.1 5.3 3 1.7-1.9 3.2-3 5.3-3 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>';
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.hx-fav[data-fav]');
    if (!b) return;
    e.preventDefault();
    e.stopPropagation();
    canviar(b.getAttribute('data-fav'));
  });

  /* ---------- Àrea de client: preferits i habituals ---------- */
  function preu(nom) {
    var l = window.PRODUCTS || [];
    for (var i = 0; i < l.length; i++) if (l[i].name === nom) return +l[i].price || 0;
    return 0;
  }
  function eur(n) { return typeof window.hxFormatPrice === 'function' ? window.hxFormatPrice(n) : (Number(n) || 0).toFixed(2) + ' €'; }
  // Productes que el client demana més (per nombre de comandes), amb la quantitat habitual
  function habituals(comandes) {
    var c = {};
    (comandes || []).forEach(function (o) {
      (o.items || []).forEach(function (it) {
        if (!it || !it.name) return;
        var x = c[it.name] || (c[it.name] = { nom: it.name, n: 0, q: 0 });
        x.n++;
        x.q += +it.qty || 1;
      });
    });
    return Object.keys(c).map(function (k) { var x = c[k]; x.qty = Math.max(1, Math.round(x.q / x.n)); return x; })
      .sort(function (a, b) { return b.n - a.n || b.q - a.q; });
  }
  function fila(nom, qty, extra) {
    return '<li><span class="hxa-fav-nom">' + esc(nom) + '<small>' + esc(extra) + '</small></span>' +
      '<button type="button" class="hxa-btn sec" data-acc="fav-afegir" data-num="' + esc(nom + '|' + qty) + '">' + esc(t('afegir')) + (qty > 1 ? ' ×' + qty : '') + '</button></li>';
  }
  function html(comandes) {
    if (!logat()) return '';
    var hab = habituals(comandes).filter(function (x) { return !es(x.nom); }).slice(0, 4);
    var h = '<div class="hxa-grid hxa-favs">';
    h += '<div role="group" class="hxa-card" aria-labelledby="hxaFav"><h2 id="hxaFav">♥ ' + esc(t('titol')) + '</h2>';
    if (!FAV.llista.length) h += '<p class="hxa-meta">' + esc(t('buit')) + '</p>';
    else {
      h += '<ul class="hxa-fav-llista">' + FAV.llista.map(function (n) { return fila(n, 1, preu(n) ? eur(preu(n)) : ''); }).join('') + '</ul>' +
        '<button type="button" class="hxa-btn" data-acc="fav-tots">' + esc(t('tots')) + '</button>';
    }
    h += '</div>';
    if (hab.length) {
      h += '<div role="group" class="hxa-card" aria-labelledby="hxaHab"><h2 id="hxaHab">↻ ' + esc(t('habituals')) + '</h2>' +
        '<ul class="hxa-fav-llista">' + hab.map(function (x) { return fila(x.nom, x.qty, t('vegades', x.n)); }).join('') + '</ul></div>';
    }
    return h + '</div>';
  }
  function afegir(nom, qty) {
    if (typeof window.hxpReposar === 'function') window.hxpReposar(nom, qty || 1);
  }
  function accio(a, num) {
    if (a === 'fav-afegir' && num) {
      var p = String(num).split('|');
      afegir(p[0], +p[1] || 1);
    }
    if (a === 'fav-tots') {
      FAV.llista.forEach(function (n) { afegir(n, 1); });
      if (window.hxArea) window.hxArea.tancar();
      if (typeof window.openCartDrawer === 'function') window.openCartDrawer();
    }
  }
  function repintarArea() { if (window.hxArea && typeof window.hxArea.repintar === 'function') window.hxArea.repintar(); }

  window.hxFavorits = { html: html, accio: accio, canviar: canviar, llista: function () { return FAV.llista.slice(); }, carregar: carregar };

  /* ---------- Quan s'inicia o es tanca la sessió ---------- */
  function embolcallar(nom) {
    var f = window[nom];
    if (typeof f !== 'function' || f._hxFav) return;
    var w = function () { var r = f.apply(this, arguments); setTimeout(carregar, 0); return r; };
    w._hxFav = true;
    window[nom] = w;
  }
  function iniciar() {
    embolcallar('setLoggedInUser');
    embolcallar('logout');
    carregar();
    // si canvia l'idioma, els textos dels cors es tornen a posar
    var aplicar = window.hxApplyLang;
    if (typeof aplicar === 'function' && !aplicar._hxFav) {
      var w = function () { var r = aplicar.apply(this, arguments); pintarCors(); return r; };
      w._hxFav = true;
      window.hxApplyLang = w;
    }
  }
  if (document.readyState === 'complete') setTimeout(iniciar, 0);
  else window.addEventListener('load', function () { setTimeout(iniciar, 0); });
})();
