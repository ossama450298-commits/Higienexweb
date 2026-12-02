/* ============================================================
   HIGIENEX — Errors del registre al costat de cada camp
   En lloc de finestres emergents (alert), cada error apareix sota el seu camp, en l'idioma de
   la web, i el lector de pantalla l'anuncia. Sota la contrasenya es veu el requisit de 8
   caràcters i es marca quan es compleix.
   Ús des de registerUser(): hxRegError('regEmail', 'Escriu un email vàlid.'), hxRegNetejar().
   ============================================================ */
(function () {
  'use strict';
  var LANGS = ['ca', 'es', 'en', 'fr', 'de', 'ar'];
  var T = {
    'Escriu el teu nom.': ['Escriu el teu nom.', 'Escribe tu nombre.', 'Enter your name.', 'Saisissez votre nom.', 'Geben Sie Ihren Namen ein.', 'اكتب اسمك.'],
    'Escriu un email vàlid.': ['Escriu un email vàlid.', 'Escribe un email válido.', 'Enter a valid email address.', 'Saisissez une adresse e-mail valide.', 'Geben Sie eine gültige E-Mail-Adresse ein.', 'اكتب بريدًا إلكترونيًا صالحًا.'],
    'La contrasenya ha de tenir mínim 8 caràcters.': ['La contrasenya ha de tenir mínim 8 caràcters.', 'La contraseña debe tener al menos 8 caracteres.', 'The password must be at least 8 characters long.', 'Le mot de passe doit contenir au moins 8 caractères.', 'Das Passwort muss mindestens 8 Zeichen lang sein.', 'يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.'],
    'Aquest email ja està registrat.': ['Aquest email ja està registrat.', 'Este email ya está registrado.', 'This email is already registered.', 'Cet e-mail est déjà enregistré.', 'Diese E-Mail ist bereits registriert.', 'هذا البريد الإلكتروني مسجّل بالفعل.'],
    'Inicia sessió': ['Inicia sessió', 'Inicia sesión', 'Log in', 'Se connecter', 'Anmelden', 'تسجيل الدخول'],
    'Falten el nom o un email vàlid.': ['Falten el nom o un email vàlid.', 'Faltan el nombre o un email válido.', 'Name or a valid email is missing.', 'Il manque le nom ou un e-mail valide.', 'Name oder gültige E-Mail fehlt.', 'الاسم أو البريد الإلكتروني الصالح مفقود.'],
    'Formulari no vàlid.': ['Formulari no vàlid.', 'Formulario no válido.', 'Invalid form.', 'Formulaire non valide.', 'Ungültiges Formular.', 'النموذج غير صالح.'],
    'Mínim 8 caràcters': ['Mínim 8 caràcters', 'Mínimo 8 caracteres', 'At least 8 characters', 'Au moins 8 caractères', 'Mindestens 8 Zeichen', '8 أحرف على الأقل'],
    '8 caràcters o més': ['8 caràcters o més', '8 caracteres o más', '8 characters or more', '8 caractères ou plus', '8 Zeichen oder mehr', '8 أحرف أو أكثر'],
  };
  function lang() {
    var l = 'ca';
    try { l = localStorage.getItem('hx_lang') || 'ca'; } catch (e) { /* sense emmagatzematge */ }
    return LANGS.indexOf(l) >= 0 ? l : 'ca';
  }
  function tr(msg) {
    if (T[msg]) return T[msg][LANGS.indexOf(lang())];
    return window.HXMissatges ? window.HXMissatges.traduir(msg) : msg;
  }
  var CAMPS = ['regName', 'regEmail', 'regPassword'];

  function caixa(id) {
    var inp = document.getElementById(id);
    if (!inp) return null;
    var e = document.getElementById(id + 'Err');
    if (!e) {
      e = document.createElement('p');
      e.id = id + 'Err';
      e.className = 'hx-reg-err';
      e.setAttribute('role', 'alert');
      e.hidden = true;
      // després del camp (si té un contenidor amb el botó d'ull, després del contenidor)
      var lloc = inp.parentElement && inp.parentElement.classList.contains('hx-u1') ? inp.parentElement : inp;
      lloc.parentNode.insertBefore(e, lloc.nextSibling);
      inp.addEventListener('input', function () { treure(id); });
    }
    return e;
  }
  function general() {
    var e = document.getElementById('regErrGeneral');
    if (!e) {
      var boto = document.querySelector('#panelRegister button[onclick="registerUser()"]');
      if (!boto) return null;
      e = document.createElement('div');
      e.id = 'regErrGeneral';
      e.className = 'hx-reg-err hx-reg-err-gen';
      e.setAttribute('role', 'alert');
      e.hidden = true;
      boto.parentNode.insertBefore(e, boto);
    }
    return e;
  }
  function descriu(inp, id, si) {
    var ids = (inp.getAttribute('aria-describedby') || '').split(/\s+/).filter(function (x) { return x && x !== id; });
    if (si) ids.push(id);
    if (ids.length) inp.setAttribute('aria-describedby', ids.join(' ')); else inp.removeAttribute('aria-describedby');
  }
  function treure(id) {
    var e = document.getElementById(id + 'Err'), inp = document.getElementById(id);
    if (e) { e.hidden = true; e.textContent = ''; }
    if (inp) { inp.removeAttribute('aria-invalid'); inp.classList.remove('hx-reg-mal'); descriu(inp, id + 'Err', false); }
  }

  // Mostra un error: sota el camp (id) o, sense camp, damunt del botó. «accio» afegeix un enllaç.
  window.hxRegError = function (id, msg, accio) {
    var text = tr(msg);
    if (id) {
      var e = caixa(id), inp = document.getElementById(id);
      if (!e || !inp) return;
      e.textContent = '⚠ ' + text;
      e.hidden = false;
      inp.setAttribute('aria-invalid', 'true');
      inp.classList.add('hx-reg-mal');
      descriu(inp, id + 'Err', true);
      try { inp.focus(); } catch (x) { /* no es pot enfocar */ }
    } else {
      var g = general();
      if (!g) return;
      g.textContent = '⚠ ' + text + ' ';
      if (accio) {
        var a = document.createElement('button');
        a.type = 'button';
        a.className = 'hx-reg-link';
        a.textContent = tr(accio.text);
        a.addEventListener('click', accio.fer);
        g.appendChild(a);
      }
      g.hidden = false;
    }
  };
  window.hxRegNetejar = function () {
    CAMPS.forEach(treure);
    var g = document.getElementById('regErrGeneral');
    if (g) { g.hidden = true; g.textContent = ''; }
  };

  // Requisit de la contrasenya, visible mentre s'escriu
  function requisit() {
    var inp = document.getElementById('regPassword');
    if (!inp || document.getElementById('regPassReq')) return;
    var p = document.createElement('p');
    p.id = 'regPassReq';
    p.className = 'hx-reg-req';
    var lloc = inp.parentElement && inp.parentElement.classList.contains('hx-u1') ? inp.parentElement : inp;
    lloc.parentNode.insertBefore(p, lloc.nextSibling);
    descriu(inp, 'regPassReq', true);
    var pintar = function () {
      var ok = inp.value.length >= 8;
      p.textContent = (ok ? '✓ ' : '• ') + tr(ok ? '8 caràcters o més' : 'Mínim 8 caràcters');
      p.classList.toggle('ok', ok);
    };
    inp.addEventListener('input', pintar);
    pintar();
    // en canviar d'idioma es tornen a escriure els textos
    new MutationObserver(function () { pintar(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', requisit); else requisit();
})();
