/* HIGIENEX — Àrea de clients: resum de l'any, detall de comanda, documents, incidències i avisos.
 * Ho fa servir area-cliente.js (window.hxAreaExtra). Sense aquest fitxer l'àrea funciona igual, sense aquests blocs.
 *   resum(comandes)          → targeta «Resum de l'any» amb la despesa per mes (últims 12 mesos)
 *   detall(comanda)          → taula de línies (producte, quantitat, preu per unitat, import)
 *   csv(comandes)            → descarrega les comandes en CSV (s'obre amb Excel)
 *   documents(comandes)      → secció Documents: fitxa tècnica i FDS de cada producte comprat + certificats
 *   incidencies() / avisos() → blocs d'Ajuda i de Les meves dades (es carreguen del servidor)
 */
(function () {
  'use strict';
  var LANGS = ['ca', 'es', 'en', 'fr', 'de', 'ar'];
  var LOC = { ca: 'ca-ES', es: 'es-ES', en: 'en-GB', fr: 'fr-FR', de: 'de-DE', ar: 'ar-u-nu-latn' };
  var TX = {
    documents: ['Documents', 'Documentos', 'Documents', 'Documents', 'Dokumente', 'المستندات'],
    docsSub: [
      'Fitxes tècniques, fitxes de seguretat i certificats dels productes que compres. Són els que et demanen a les auditories d’APPCC i ISO.',
      'Fichas técnicas, fichas de seguridad y certificados de los productos que compras. Son los que te piden en las auditorías de APPCC e ISO.',
      'Technical sheets, safety data sheets and certificates for the products you buy. These are what HACCP and ISO audits ask for.',
      'Fiches techniques, fiches de données de sécurité et certificats des produits que vous achetez. Ce sont ceux demandés lors des audits HACCP et ISO.',
      'Technische Datenblätter, Sicherheitsdatenblätter und Zertifikate der Produkte, die Sie kaufen. Diese werden bei HACCP- und ISO-Audits verlangt.',
      'البطاقات الفنية وبطاقات السلامة والشهادات للمنتجات التي تشتريها. هي ما يُطلب في تدقيقات HACCP وISO.',
    ],
    comprats: ['Productes que has comprat', 'Productos que has comprado', 'Products you have bought', 'Produits achetés', 'Gekaufte Produkte', 'المنتجات التي اشتريتها'],
    capComprat: [
      'Quan facis la primera comanda, aquí tindràs la documentació de cada producte.',
      'Cuando hagas el primer pedido, aquí tendrás la documentación de cada producto.',
      'After your first order, the documents for each product will be here.',
      'Après votre première commande, la documentation de chaque produit sera ici.',
      'Nach Ihrer ersten Bestellung finden Sie hier die Unterlagen zu jedem Produkt.',
      'بعد طلبك الأول ستجد هنا مستندات كل منتج.',
    ],
    fitxa: ['Fitxa tècnica', 'Ficha técnica', 'Technical sheet', 'Fiche technique', 'Technisches Datenblatt', 'البطاقة الفنية'],
    fds: ['Fitxa de seguretat', 'Ficha de seguridad', 'Safety data sheet', 'Fiche de sécurité', 'Sicherheitsdatenblatt', 'بطاقة السلامة'],
    ultimaCompra: ['Última compra: {0} · {1} unitats en total', 'Última compra: {0} · {1} unidades en total', 'Last bought: {0} · {1} units in total', 'Dernier achat : {0} · {1} unités au total', 'Zuletzt gekauft: {0} · insgesamt {1} Einheiten', 'آخر شراء: {0} · {1} وحدة إجمالًا'],
    empresa: ['Documents de HIGIENEX', 'Documentos de HIGIENEX', 'HIGIENEX documents', 'Documents HIGIENEX', 'HIGIENEX-Dokumente', 'مستندات HIGIENEX'],
    certificats: ['Certificats (ISO 14001, biocides, APPCC)', 'Certificados (ISO 14001, biocidas, APPCC)', 'Certificates (ISO 14001, biocides, HACCP)', 'Certificats (ISO 14001, biocides, HACCP)', 'Zertifikate (ISO 14001, Biozide, HACCP)', 'الشهادات (ISO 14001، المبيدات، HACCP)'],
    cataleg: ['Catàleg de productes', 'Catálogo de productos', 'Product catalogue', 'Catalogue des produits', 'Produktkatalog', 'كتالوج المنتجات'],
    resum: ['El teu {0} amb HIGIENEX', 'Tu {0} con HIGIENEX', 'Your {0} with HIGIENEX', 'Votre année {0} avec HIGIENEX', 'Ihr Jahr {0} mit HIGIENEX', 'عامك {0} مع HIGIENEX'],
    gastat: ['Gastat', 'Gastado', 'Spent', 'Dépensé', 'Ausgegeben', 'المصروف'],
    nComandes: ['Comandes', 'Pedidos', 'Orders', 'Commandes', 'Bestellungen', 'الطلبات'],
    mitjana: ['Mitjana per comanda', 'Media por pedido', 'Average order', 'Panier moyen', 'Durchschnitt pro Bestellung', 'متوسط الطلب'],
    perMes: ['Despesa per mes (últims 12 mesos)', 'Gasto por mes (últimos 12 meses)', 'Spending per month (last 12 months)', 'Dépenses par mois (12 derniers mois)', 'Ausgaben pro Monat (letzte 12 Monate)', 'الإنفاق الشهري (آخر 12 شهرًا)'],
    graficaTxt: ['Despesa per mes: {0}', 'Gasto por mes: {0}', 'Spending per month: {0}', 'Dépenses par mois : {0}', 'Ausgaben pro Monat: {0}', 'الإنفاق الشهري: {0}'],
    detall: ['Detall', 'Detalle', 'Details', 'Détail', 'Details', 'التفاصيل'],
    producte: ['Producte', 'Producto', 'Product', 'Produit', 'Produkt', 'المنتج'],
    quantitat: ['Quantitat', 'Cantidad', 'Quantity', 'Quantité', 'Menge', 'الكمية'],
    preuU: ['Preu/u.', 'Precio/u.', 'Unit price', 'Prix/u.', 'Stückpreis', 'سعر الوحدة'],
    import: ['Import', 'Importe', 'Amount', 'Montant', 'Betrag', 'المبلغ'],
    totalIva: ['Total (IVA inclòs)', 'Total (IVA incluido)', 'Total (VAT included)', 'Total (TVA incluse)', 'Gesamt (inkl. MwSt.)', 'الإجمالي (شامل الضريبة)'],
    totsAnys: ['Tots els anys', 'Todos los años', 'All years', 'Toutes les années', 'Alle Jahre', 'كل السنوات'],
    any: ['Any', 'Año', 'Year', 'Année', 'Jahr', 'السنة'],
    csv: ['Descarregar per a Excel', 'Descargar para Excel', 'Download for Excel', 'Télécharger pour Excel', 'Für Excel herunterladen', 'تنزيل لبرنامج Excel'],
    csvFet: ['Llistat descarregat.', 'Listado descargado.', 'List downloaded.', 'Liste téléchargée.', 'Liste heruntergeladen.', 'تم تنزيل القائمة.'],
    numero: ['Número', 'Número', 'Number', 'Numéro', 'Nummer', 'الرقم'],
    data: ['Data', 'Fecha', 'Date', 'Date', 'Datum', 'التاريخ'],
    estat: ['Estat', 'Estado', 'Status', 'Statut', 'Status', 'الحالة'],
    seu: ['Seu', 'Sede', 'Site', 'Site', 'Standort', 'الفرع'],
    incidencies: ['Les meves incidències', 'Mis incidencias', 'My reported problems', 'Mes signalements', 'Meine Meldungen', 'مشكلاتي المبلَّغ عنها'],
    capInc: [
      'No has notificat cap incidència. Si una comanda arriba malament, a Comandes toca «Notificar incidència».',
      'No has notificado ninguna incidencia. Si un pedido llega mal, en Pedidos toca «Notificar incidencia».',
      'You have not reported any problems. If an order arrives wrong, tap “Report a problem” in Orders.',
      'Aucun signalement. Si une commande arrive abîmée ou incomplète, touchez « Signaler un problème » dans Commandes.',
      'Keine Meldungen. Wenn eine Bestellung falsch ankommt, tippen Sie unter Bestellungen auf „Problem melden“.',
      'لم تبلّغ عن أي مشكلة. إذا وصل طلب بشكل خاطئ، اضغط «الإبلاغ عن مشكلة» في الطلبات.',
    ],
    comanda: ['Comanda {0}', 'Pedido {0}', 'Order {0}', 'Commande {0}', 'Bestellung {0}', 'الطلب {0}'],
    resolucio: ['Resolució: {0}', 'Resolución: {0}', 'Resolution: {0}', 'Résolution : {0}', 'Lösung: {0}', 'الحل: {0}'],
    avisos: ['Avisos per correu', 'Avisos por correo', 'Email notifications', 'Notifications par e-mail', 'E-Mail-Benachrichtigungen', 'إشعارات البريد'],
    avCarrito: [
      'Recordatori si deixes productes a la cistella',
      'Recordatorio si dejas productos en la cesta',
      'Reminder if you leave products in your cart',
      'Rappel si vous laissez des produits dans le panier',
      'Erinnerung, wenn Produkte im Warenkorb bleiben',
      'تذكير إذا تركت منتجات في السلة',
    ],
    avEntrega: ['Avís quan s’entrega una comanda', 'Aviso cuando se entrega un pedido', 'Notice when an order is delivered', 'Avis à la livraison d’une commande', 'Hinweis, wenn eine Bestellung zugestellt wird', 'إشعار عند تسليم الطلب'],
    avNota: [
      'Les factures, els recordatoris de pagament i els documents que demanes s’envien sempre.',
      'Las facturas, los recordatorios de pago y los documentos que pides se envían siempre.',
      'Invoices, payment reminders and documents you request are always sent.',
      'Les factures, rappels de paiement et documents demandés sont toujours envoyés.',
      'Rechnungen, Zahlungserinnerungen und angeforderte Dokumente werden immer gesendet.',
      'تُرسل الفواتير وتذكيرات الدفع والمستندات التي تطلبها دائمًا.',
    ],
    avDesat: ['Preferència desada.', 'Preferencia guardada.', 'Preference saved.', 'Préférence enregistrée.', 'Einstellung gespeichert.', 'تم حفظ التفضيل.'],
    carregant: ['Carregant…', 'Cargando…', 'Loading…', 'Chargement…', 'Wird geladen…', 'جارٍ التحميل…'],
    errGen: ['No s’ha pogut fer. Torna-ho a provar.', 'No se ha podido hacer. Vuelve a intentarlo.', 'That didn’t work. Please try again.', 'Cela n’a pas fonctionné. Réessayez.', 'Das hat nicht geklappt. Bitte erneut versuchen.', 'لم ينجح ذلك. حاول مجددًا.'],
  };
  var ESTAT_INC = {
    Abierta: ['Oberta', 'Abierta', 'Open', 'Ouverte', 'Offen', 'مفتوحة'],
    'En curso': ['En curs', 'En curso', 'In progress', 'En cours', 'In Bearbeitung', 'قيد المعالجة'],
    'En proceso': ['En curs', 'En proceso', 'In progress', 'En cours', 'In Bearbeitung', 'قيد المعالجة'],
    'En revisión': ['En revisió', 'En revisión', 'Under review', 'En examen', 'In Prüfung', 'قيد المراجعة'],
    Resuelta: ['Resolta', 'Resuelta', 'Resolved', 'Résolue', 'Gelöst', 'تم الحل'],
    Cerrada: ['Tancada', 'Cerrada', 'Closed', 'Clôturée', 'Geschlossen', 'مغلقة'],
  };
  var TIPUS_INC = {
    'Producto dañado': ['Producte malmès', 'Producto dañado', 'Damaged product', 'Produit endommagé', 'Beschädigtes Produkt', 'منتج تالف'],
    'Falta algún producto': ['Falta algun producte', 'Falta algún producto', 'Missing product', 'Produit manquant', 'Fehlendes Produkt', 'منتج ناقص'],
    'Producto equivocado': ['Producte equivocat', 'Producto equivocado', 'Wrong product', 'Mauvais produit', 'Falsches Produkt', 'منتج خاطئ'],
    'Retraso en la entrega': ['Retard en l’entrega', 'Retraso en la entrega', 'Late delivery', 'Retard de livraison', 'Lieferverzug', 'تأخر التسليم'],
    'Factura incorrecta': ['Factura incorrecta', 'Factura incorrecta', 'Wrong invoice', 'Facture incorrecte', 'Falsche Rechnung', 'فاتورة غير صحيحة'],
    Otros: ['Altres', 'Otros', 'Other', 'Autre', 'Sonstiges', 'أخرى'],
  };

  function lang() { try { var l = localStorage.getItem('hx_lang') || 'ca'; return LANGS.indexOf(l) >= 0 ? l : 'ca'; } catch (e) { return 'ca'; } }
  function li() { return LANGS.indexOf(lang()); }
  function t(k) {
    var s = (TX[k] || [k])[li()] || TX[k][0], a = arguments;
    return String(s).replace(/\{(\d)\}/g, function (m, n) { return a[+n + 1] != null ? a[+n + 1] : ''; });
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function eur(n) { return typeof window.hxFormatPrice === 'function' ? window.hxFormatPrice(n) : (Number(n) || 0).toFixed(2).replace('.', ',') + ' €'; }
  function dia(d) { var x = new Date(d); return isNaN(x) ? '' : x.toLocaleDateString(LOC[lang()], { day: 'numeric', month: 'short', year: 'numeric' }); }
  function api(p, o) { return window.hxApi(p, o); }
  function toast(m, i) { if (typeof window.showToast === 'function') window.showToast(m, i || '✅'); }

  /* ---------- Resum de l'any (Inici) ---------- */
  function vives(cs) { return (cs || []).filter(function (o) { return o.status !== 'Cancel·lada'; }); }
  function resum(cs) {
    var l = vives(cs);
    if (!l.length) return '';
    var ara = new Date(), any = ara.getFullYear();
    var daquest = l.filter(function (o) { return new Date(o.date).getFullYear() === any; });
    var gastat = daquest.reduce(function (s, o) { return s + (+o.total || 0); }, 0);
    // 12 mesos acabant en el mes actual
    var mesos = [];
    for (var i = 11; i >= 0; i--) {
      var d = new Date(any, ara.getMonth() - i, 1);
      mesos.push({ y: d.getFullYear(), m: d.getMonth(), nom: d.toLocaleDateString(LOC[lang()], { month: 'short' }).replace('.', ''), v: 0 });
    }
    l.forEach(function (o) {
      var d = new Date(o.date);
      mesos.forEach(function (x) { if (x.y === d.getFullYear() && x.m === d.getMonth()) x.v += +o.total || 0; });
    });
    var max = Math.max.apply(null, mesos.map(function (x) { return x.v; })) || 1;
    var desc = mesos.filter(function (x) { return x.v > 0; }).map(function (x) { return x.nom + ' ' + eur(x.v); }).join(', ');
    var barres = mesos.map(function (x, k) {
      var h = x.v ? Math.max(4, Math.round((x.v / max) * 100)) : 0;
      return '<div class="hxe-mes' + (k === 11 ? ' ara' : '') + '" title="' + esc(x.nom + ': ' + eur(x.v)) + '"><i style="--h:' + h + '%"></i><span>' + esc(x.nom) + '</span></div>';
    }).join('');
    return '<div role="group" class="hxa-card hxa-gran hxe-resum" aria-labelledby="hxeR"><h2 id="hxeR">' + esc(t('resum', any)) + '</h2>' +
      '<dl class="hxe-xifres"><div><dt>' + esc(t('gastat')) + '</dt><dd>' + esc(eur(gastat)) + '</dd></div>' +
      '<div><dt>' + esc(t('nComandes')) + '</dt><dd>' + daquest.length + '</dd></div>' +
      '<div><dt>' + esc(t('mitjana')) + '</dt><dd>' + esc(daquest.length ? eur(gastat / daquest.length) : '—') + '</dd></div></dl>' +
      '<p class="hxe-gtit">' + esc(t('perMes')) + '</p>' +
      '<div class="hxe-grafic" role="img" aria-label="' + esc(t('graficaTxt', desc)) + '">' + barres + '</div></div>';
  }

  /* ---------- Detall i CSV (Comandes) ---------- */
  function detall(o) {
    var files = (o.items || []).map(function (it) {
      var q = +it.qty || 0, tot = +it.total || 0;
      return '<tr><th scope="row">' + esc(it.name) + '</th><td>' + q + '</td><td>' + esc(q ? eur(tot / q) : '—') + '</td><td>' + esc(eur(tot)) + '</td></tr>';
    }).join('');
    return '<div class="hxe-detall"><table><caption class="hxa-sr">' + esc(t('detall') + ' ' + o.invoiceNum) + '</caption><thead><tr><th scope="col">' + esc(t('producte')) +
      '</th><th scope="col">' + esc(t('quantitat')) + '</th><th scope="col">' + esc(t('preuU')) + '</th><th scope="col">' + esc(t('import')) + '</th></tr></thead><tbody>' + files +
      '</tbody><tfoot><tr><th scope="row" colspan="3">' + esc(t('totalIva')) + '</th><td>' + esc(eur(o.total)) + '</td></tr></tfoot></table></div>';
  }
  function anys(cs) {
    var v = {};
    (cs || []).forEach(function (o) { var y = new Date(o.date).getFullYear(); if (y) v[y] = 1; });
    return Object.keys(v).sort().reverse();
  }
  function selectorAny(cs, actual) {
    var l = anys(cs);
    if (l.length < 2) return '';
    return '<label class="hxe-any"><span>' + esc(t('any')) + '</span><select id="hxeAny"><option value="">' + esc(t('totsAnys')) + '</option>' +
      l.map(function (y) { return '<option value="' + y + '"' + (String(actual) === y ? ' selected' : '') + '>' + y + '</option>'; }).join('') + '</select></label>';
  }
  function csv(cs, estat) {
    var cel = function (v) { v = String(v == null ? '' : v); return /[";\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    var num = function (n) { return (Number(n) || 0).toFixed(2).replace('.', ','); };
    var rows = [[t('numero'), t('data'), t('estat'), t('seu'), t('producte'), t('quantitat'), t('import'), 'Total']];
    (cs || []).forEach(function (o) {
      (o.items || []).forEach(function (it, k) {
        rows.push([o.invoiceNum, String(o.date || '').slice(0, 10), estat ? estat(o.status) : o.status, o.site || '', it.name, it.qty, num(it.total), k ? '' : num(o.total)]);
      });
    });
    // ; i BOM: Excel en castellà/català l'obre per columnes i amb accents
    var blob = new Blob(['﻿' + rows.map(function (r) { return r.map(cel).join(';'); }).join('\r\n')], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'higienex-' + ['comandes', 'pedidos', 'orders', 'commandes', 'bestellungen', 'orders'][li()] + '-' + new Date().toISOString().slice(0, 10) + '.csv';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    toast(t('csvFet'), '⬇');
  }

  /* ---------- Documents ---------- */
  function comprats(cs) {
    var m = {};
    vives(cs).forEach(function (o) {
      (o.items || []).forEach(function (it) {
        var n = String(it.name || '').trim();
        if (!n) return;
        var x = m[n] || (m[n] = { name: n, qty: 0, ultima: o.date });
        x.qty += +it.qty || 0;
        if (new Date(o.date) > new Date(x.ultima)) x.ultima = o.date;
      });
    });
    return Object.keys(m).map(function (k) { return m[k]; }).sort(function (a, b) { return new Date(b.ultima) - new Date(a.ultima); });
  }
  function documents(cs, titol, carregant) {
    var h = titol(t('documents'), t('docsSub'));
    h += '<div role="group" class="hxa-card" aria-labelledby="hxeD1"><h2 id="hxeD1">' + esc(t('comprats')) + '</h2>';
    if (!cs) h += carregant();
    else {
      var l = comprats(cs);
      if (!l.length) h += '<p class="hxa-buit">' + esc(t('capComprat')) + '</p>';
      else h += '<ul class="hxe-docs">' + l.map(function (p) {
        return '<li><div><b>' + esc(p.name) + '</b><small>' + esc(t('ultimaCompra', dia(p.ultima), p.qty)) + '</small></div>' +
          '<div class="hxe-docbtn"><button type="button" class="hxa-btn sec" data-acc="x-fitxa" data-num="' + esc(p.name) + '">⬇ ' + esc(t('fitxa')) + '</button>' +
          '<button type="button" class="hxa-btn sec" data-acc="x-fds" data-num="' + esc(p.name) + '">⬇ ' + esc(t('fds')) + '</button></div></li>';
      }).join('') + '</ul>';
    }
    h += '</div><div role="group" class="hxa-card" aria-labelledby="hxeD2"><h2 id="hxeD2">' + esc(t('empresa')) + '</h2><div class="hxa-acc">' +
      '<button type="button" class="hxa-btn sec" data-acc="x-certificats">⬇ ' + esc(t('certificats')) + '</button>' +
      '<button type="button" class="hxa-btn sec" data-acc="x-cataleg">⬇ ' + esc(t('cataleg')) + '</button></div></div>';
    return h;
  }
  // Els PDF es generen al navegador amb les llibreries que portada.js carrega sota demanda
  function pdf(tipus, nom) {
    if (window.hxEsperaPdf && window.hxEsperaPdf(function () { pdf(tipus, nom); })) return;
    var D = window.HXPDF_DOCS, ok = D && window.HXPDF && window.HXPDF.disponible();
    var f = {
      fitxa: function () { if (ok) D.fitxaTecnica(nom); else toast(t('errGen'), '⚠️'); },
      fds: function () { if (typeof window.fpDescarregarFDS === 'function') window.fpDescarregarFDS(nom); },
      certificats: function () { if (typeof window.hxDescarregarCertificats === 'function') window.hxDescarregarCertificats(); },
      cataleg: function () { if (typeof window.hxDescarregarCataleg === 'function') window.hxDescarregarCataleg(); },
    }[tipus];
    if (!f) return;
    if (window.hxAmbIdiomaDocs) window.hxAmbIdiomaDocs(f); else f();
  }

  /* ---------- Incidències (Ajuda) ---------- */
  var INC = null;
  function incidencies() {
    if (INC === null) carregarInc();
    var h = '<div role="group" class="hxa-card" aria-labelledby="hxeI"><h2 id="hxeI">' + esc(t('incidencies')) + '</h2><div id="hxeIncLloc">';
    if (!INC) h += '<p class="hxa-buit">' + esc(t('carregant')) + '</p>';
    else if (!INC.length) h += '<p class="hxa-meta">' + esc(t('capInc')) + '</p>';
    else h += '<ul class="hxe-inc">' + INC.map(function (x) {
      var e = x.estado === 'Resuelta' || x.estado === 'Cerrada' ? 'ok' : 'curs';
      return '<li><div class="hxa-fcap"><div><b>' + esc(x.ref) + ' · ' + esc((TIPUS_INC[x.tipo] || [x.tipo])[li()] || x.tipo) + '</b><small>' +
        esc(t('comanda', x.num)) + ' · ' + esc(dia(x.fecha)) + '</small></div><span class="hxa-chip ' + e + '">' + esc((ESTAT_INC[x.estado] || [x.estado])[li()] || x.estado) + '</span></div>' +
        '<p class="hxe-inctxt">' + esc(x.texto) + '</p>' + (x.resolucion ? '<p class="hxe-res">' + esc(t('resolucio', x.resolucion)) + '</p>' : '') + '</li>';
    }).join('') + '</ul>';
    return h + '</div></div>';
  }
  function carregarInc() {
    INC = undefined; // carregant
    api('/cuenta/incidencias').then(function (d) { INC = d.incidencias || []; repintar('ajuda'); }).catch(function () { INC = []; repintar('ajuda'); });
  }

  /* ---------- Avisos per correu (Les meves dades) ---------- */
  var AV = null;
  function avisos() {
    if (AV === null) {
      AV = undefined;
      api('/cuenta/avisos').then(function (d) { AV = d.avisos || { carrito: true, entrega: true }; repintar('dades'); }).catch(function () { AV = { carrito: true, entrega: true }; repintar('dades'); });
    }
    var h = '<div role="group" class="hxa-card" aria-labelledby="hxeAv"><h2 id="hxeAv">' + esc(t('avisos')) + '</h2>';
    if (!AV) return h + '<p class="hxa-buit">' + esc(t('carregant')) + '</p></div>';
    h += '<div class="hxe-avisos">' + [['carrito', 'avCarrito'], ['entrega', 'avEntrega']].map(function (x) {
      return '<label class="hxe-switch"><input type="checkbox" role="switch" data-avis="' + x[0] + '"' + (AV[x[0]] ? ' checked' : '') + '><span aria-hidden="true"></span>' + esc(t(x[1])) + '</label>';
    }).join('') + '</div><p class="hxa-meta hxe-nota">' + esc(t('avNota')) + '</p></div>';
    return h;
  }
  function desarAvis(inp) {
    var k = inp.getAttribute('data-avis'), v = inp.checked, cos = {};
    cos[k] = v;
    inp.disabled = true;
    api('/cuenta/avisos', { method: 'POST', body: cos })
      .then(function (d) { AV = d.avisos || AV; toast(t('avDesat'), '✉️'); })
      .catch(function () { inp.checked = !v; toast(t('errGen'), '⚠️'); })
      .then(function () { inp.disabled = false; });
  }

  function repintar(sec) { if (window.hxArea && window.hxArea.oberta() && window.hxArea.seccio && window.hxArea.seccio() === sec) window.hxArea.ir(sec, true); }
  function accio(a, nom) {
    if (a === 'x-fitxa') pdf('fitxa', nom);
    else if (a === 'x-fds') pdf('fds', nom);
    else if (a === 'x-certificats') pdf('certificats');
    else if (a === 'x-cataleg') pdf('cataleg');
  }
  function canvi(e) {
    if (e.target.matches && e.target.matches('[data-avis]')) { desarAvis(e.target); return true; }
    return false;
  }
  // En tancar la sessió s'obliden les dades del compte anterior
  function oblidar() { INC = null; AV = null; }

  window.hxAreaExtra = { t: t, resum: resum, detall: detall, selectorAny: selectorAny, csv: csv, documents: documents, incidencies: incidencies, avisos: avisos, accio: accio, canvi: canvi, oblidar: oblidar };
})();
