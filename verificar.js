/* ============================================================
   HIGIENEX — Confirmar el correu del compte
   · En registrar-se, el servidor envia un enllaç (?verificar=…). En obrir-lo, aquí es confirma.
   · Mentre no es confirma, l'inici de l'àrea de client mostra un avís amb «Tornar a enviar l'enllaç»
     (el servidor no envia cap correu automàtic a comptes sense confirmar).
   ============================================================ */
(function () {
  'use strict';
  var LANGS = ['ca', 'es', 'en', 'fr', 'de', 'ar'];
  var TX = {
    fet: ['Correu confirmat. Ja reps els avisos de les teves comandes.', 'Correo confirmado. Ya recibes los avisos de tus pedidos.', 'Email confirmed. You will now receive updates about your orders.', 'E-mail confirmé. Vous recevez désormais les avis de vos commandes.', 'E-Mail bestätigt. Sie erhalten jetzt Hinweise zu Ihren Bestellungen.', 'تم تأكيد البريد. ستصلك الآن إشعارات طلباتك.'],
    caducat: ['L’enllaç de confirmació ha caducat o ja s’ha fet servir. Entra al teu compte per demanar-ne un de nou.', 'El enlace de confirmación ha caducado o ya se ha usado. Entra en tu cuenta para pedir uno nuevo.', 'The confirmation link has expired or was already used. Log in to request a new one.', 'Le lien de confirmation a expiré ou a déjà été utilisé. Connectez-vous pour en demander un nouveau.', 'Der Bestätigungslink ist abgelaufen oder wurde bereits verwendet. Melden Sie sich an, um einen neuen anzufordern.', 'انتهت صلاحية رابط التأكيد أو استُخدم من قبل. سجّل الدخول لطلب رابط جديد.'],
    error: ['No s’ha pogut confirmar el correu. Torna-ho a provar.', 'No se ha podido confirmar el correo. Vuelve a intentarlo.', 'The email could not be confirmed. Please try again.', 'L’e-mail n’a pas pu être confirmé. Réessayez.', 'Die E-Mail konnte nicht bestätigt werden. Bitte erneut versuchen.', 'تعذّر تأكيد البريد. حاول مرة أخرى.'],
    enviat: ['T’hem enviat un enllaç a {0} per confirmar el correu.', 'Te hemos enviado un enlace a {0} para confirmar tu correo.', 'We have sent a link to {0} to confirm your email.', 'Nous avons envoyé un lien à {0} pour confirmer votre e-mail.', 'Wir haben einen Link an {0} gesendet, um Ihre E-Mail zu bestätigen.', 'أرسلنا رابطًا إلى {0} لتأكيد بريدك.'],
    avisT: ['Confirma el teu correu', 'Confirma tu correo', 'Confirm your email', 'Confirmez votre e-mail', 'Bestätigen Sie Ihre E-Mail', 'أكّد بريدك الإلكتروني'],
    avisP: ['Obre l’enllaç que t’hem enviat a {0}. Fins llavors no rebràs per correu els avisos de les comandes.', 'Abre el enlace que te hemos enviado a {0}. Hasta entonces no recibirás por correo los avisos de los pedidos.', 'Open the link we sent to {0}. Until then you will not receive order updates by email.', 'Ouvrez le lien envoyé à {0}. D’ici là, vous ne recevrez pas les avis de commande par e-mail.', 'Öffnen Sie den Link, den wir an {0} gesendet haben. Bis dahin erhalten Sie keine Bestellhinweise per E-Mail.', 'افتح الرابط الذي أرسلناه إلى {0}. حتى ذلك الحين لن تصلك إشعارات الطلبات بالبريد.'],
    reenviar: ['Tornar a enviar l’enllaç', 'Volver a enviar el enlace', 'Send the link again', 'Renvoyer le lien', 'Link erneut senden', 'إعادة إرسال الرابط'],
    reenviat: ['Enllaç enviat de nou. Mira també la carpeta de correu brossa.', 'Enlace enviado de nuevo. Mira también la carpeta de spam.', 'Link sent again. Please also check your spam folder.', 'Lien renvoyé. Vérifiez aussi vos courriers indésirables.', 'Link erneut gesendet. Prüfen Sie auch den Spam-Ordner.', 'أُعيد إرسال الرابط. تحقّق أيضًا من مجلد الرسائل غير المرغوب فيها.'],
    espera: ['Espera un parell de minuts abans de demanar-ne un altre.', 'Espera un par de minutos antes de pedir otro.', 'Please wait a couple of minutes before asking for another one.', 'Attendez quelques minutes avant d’en demander un autre.', 'Bitte warten Sie ein paar Minuten, bevor Sie einen neuen anfordern.', 'انتظر بضع دقائق قبل طلب رابط آخر.'],
  };
  function lang() {
    var l = 'ca';
    try { l = localStorage.getItem('hx_lang') || 'ca'; } catch (e) { /* sense emmagatzematge */ }
    return LANGS.indexOf(l) >= 0 ? l : 'ca';
  }
  function t(k, a) { return TX[k][LANGS.indexOf(lang())].replace('{0}', a == null ? '' : a); }
  function toast(m, i) { if (typeof window.showToast === 'function') window.showToast(m, i || '✅'); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pendent() { return !!(window.HX_PROFILE && window.HX_PROFILE.emailOk === false && window.HX_USER && window.HX_USER.role !== 'admin'); }

  /* ---------- Enllaç del correu: ?verificar=TOKEN ---------- */
  function confirmar() {
    var m = /[?&]verificar=([^&#]+)/.exec(location.search);
    if (!m || typeof window.hxApi !== 'function') return;
    var tok = decodeURIComponent(m[1]);
    try { history.replaceState(history.state, '', location.pathname); } catch (e) { /* sense historial */ }
    window.hxApi('/verificar', { method: 'POST', body: { token: tok } }).then(function (d) {
      if (window.HX_PROFILE && window.HX_PROFILE.email === d.email) window.HX_PROFILE.emailOk = true;
      toast(t('fet'), '✅');
      pintarAvis();
    }).catch(function (e) { toast(e.status === 410 ? t('caducat') : t('error'), '⚠️'); });
  }

  /* ---------- Avís a l'inici de l'àrea de client ---------- */
  function pintarAvis() {
    var main = document.getElementById('hxaMain');
    var vell = document.getElementById('hxVerifAvis');
    if (!pendent()) { if (vell) vell.remove(); return; }
    if (!main || vell || !document.querySelector('.hxa-nav.on[data-sec="inici"]')) return;
    var cap = main.querySelector('.hxa-cap');
    var d = document.createElement('div');
    d.id = 'hxVerifAvis';
    d.className = 'hx-verif';
    d.setAttribute('role', 'status');
    d.innerHTML = '<strong>✉️ ' + esc(t('avisT')) + '</strong><p>' + esc(t('avisP', window.HX_PROFILE.email || '')) + '</p>' +
      '<button type="button" class="hxa-btn sec">' + esc(t('reenviar')) + '</button><p class="hx-verif-msg" aria-live="polite"></p>';
    if (cap && cap.nextSibling) main.insertBefore(d, cap.nextSibling); else main.insertBefore(d, main.firstChild);
    var btn = d.querySelector('button'), msg = d.querySelector('.hx-verif-msg');
    btn.addEventListener('click', function () {
      btn.disabled = true;
      window.hxApi('/cuenta/reenviar-verificacion', { method: 'POST', body: { lang: lang() } }).then(function (r) {
        if (r && r.ja) { window.HX_PROFILE.emailOk = true; pintarAvis(); return; }
        msg.textContent = t('reenviat');
      }).catch(function (e) {
        msg.textContent = e.status === 429 ? t('espera') : t('error');
        btn.disabled = false;
      });
    });
  }

  // Després de registrar-se: avís curt de l'enllaç enviat
  window.hxAvisVerificar = function () {
    // després de la benvinguda; si mentrestant ha tancat la sessió, ja no es mostra
    if (pendent()) setTimeout(function () { if (pendent()) toast(t('enviat', window.HX_PROFILE.email), '✉️'); }, 4200);
  };

  function enganxar() {
    var a = document.getElementById('hxArea');
    if (!a || a._hxVerif) return !!a;
    a._hxVerif = true;
    // l'àrea de client es repinta sencera: cada cop que canvia, es torna a posar l'avís
    new MutationObserver(pintarAvis).observe(a, { childList: true, subtree: true });
    pintarAvis();
    return true;
  }
  function iniciar() {
    confirmar();
    if (!enganxar()) {
      var o = new MutationObserver(function () { if (enganxar()) o.disconnect(); });
      o.observe(document.body, { childList: true });
    }
  }
  if (document.readyState === 'complete') setTimeout(iniciar, 600);
  else window.addEventListener('load', function () { setTimeout(iniciar, 600); });
})();
