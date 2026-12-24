/* Nieve de Navidad en la cabecera de la portada (#cinemaHero).
   Cae nieve y se acumula encima de los botones y en el borde de abajo.
   Manteniendo pulsado sobre la nieve y arrastrando en horizontal se hace una bola de nieve.
   Solo del 1 de diciembre al 7 de enero; no sale si el usuario ha pedido menos
   animaciones, y se para cuando la cabecera no se ve o la pestaña está oculta. */
(function () {
  'use strict';
  var hoy = new Date(), mes = hoy.getMonth(), dia = hoy.getDate();
  var forzar = /[?&]nieve=1\b/.test(location.search);
  if (!forzar && !(mes === 11 || (mes === 0 && dia <= 7))) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var COL = 3;              // ancho en px de cada columna de nieve acumulada
  var hero, cv, ctx, W = 0, H = 0, dpr = 1, copos = [], zonas = [], activo = true, visible = true, ult = 0;

  function iniciar() {
    hero = document.getElementById('cinemaHero');
    if (!hero || !document.getElementById('hxHero')) return false;
    cv = document.createElement('canvas');
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:4';
    if (getComputedStyle(hero).position === 'static') hero.style.position = 'relative';
    hero.appendChild(cv);
    ctx = cv.getContext('2d');
    medir();
    window.addEventListener('resize', medirLuego);
    document.addEventListener('visibilitychange', function () { activo = !document.hidden; if (activo) arrancar(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible) arrancar(); }).observe(hero);
    }
    escuchar();
    arrancar();
    return true;
  }

  var tMedir;
  function medirLuego() { clearTimeout(tMedir); tMedir = setTimeout(medir, 200); }

  // Superficies donde se acumula: los botones de la cabecera y el borde de abajo.
  function medir() {
    var r = hero.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var antes = zonas;
    zonas = [];
    var els = hero.querySelectorAll('#hxHero .hxh-btn');
    for (var i = 0; i < els.length; i++) {
      var b = els[i].getBoundingClientRect();
      if (!b.width) continue;
      zonas.push(zona(b.left - r.left + 3, b.top - r.top, b.width - 6, 9, i, antes));
    }
    zonas.push(zona(0, H, W, W < 700 ? 16 : 24, 'suelo', antes));
    var n = Math.round(Math.min(160, W * H / 9000));
    while (copos.length < n) copos.push(copo(true));
    copos.length = n;
  }
  function zona(x, y, w, max, id, antes) {
    var cols = Math.max(1, Math.ceil(w / COL)), h = new Float32Array(cols);
    for (var i = 0; i < antes.length; i++) if (antes[i].id === id && antes[i].h.length === cols) h = antes[i].h;
    return { id: id, x: x, y: y, w: w, max: max, h: h };
  }
  function copo(alAzar) {
    var r = Math.random();
    return {
      x: Math.random() * W, y: alAzar ? Math.random() * H : -10,
      r: r < 0.6 ? 1 + Math.random() * 1.2 : 2 + Math.random() * 1.6,
      v: 18 + Math.random() * 32, fase: Math.random() * 6.3, osc: 8 + Math.random() * 18,
      a: 0.55 + Math.random() * 0.4
    };
  }

  function posar(z, x, cantidad) {
    var c = Math.floor((x - z.x) / COL);
    for (var k = -2; k <= 2; k++) {
      var j = c + k; if (j < 0 || j >= z.h.length) continue;
      var peso = cantidad * (k === 0 ? 1 : k === 1 || k === -1 ? 0.6 : 0.25);
      z.h[j] = Math.min(z.max, z.h[j] + peso);
    }
    // la nieve se desliza: ninguna columna queda mucho más alta que sus vecinas
    for (var j2 = Math.max(1, c - 4); j2 < Math.min(z.h.length - 1, c + 5); j2++) {
      var m = (z.h[j2 - 1] + z.h[j2 + 1]) / 2;
      if (z.h[j2] - m > 1.6) z.h[j2] = m + 1.6;
    }
  }

  function paso(dt, t) {
    for (var i = 0; i < copos.length; i++) {
      var p = copos[i];
      p.y += p.v * dt;
      var x = p.x + Math.sin(t / 1000 + p.fase) * p.osc * 0.05;
      p.x = x;
      if (p.x < -5) p.x = W + 5; else if (p.x > W + 5) p.x = -5;
      for (var k = 0; k < zonas.length; k++) {
        var z = zonas[k];
        if (p.x < z.x || p.x > z.x + z.w) continue;
        var c = Math.floor((p.x - z.x) / COL), tope = z.y - z.h[c];
        if (p.y >= tope && p.y - p.v * dt < tope + 2) {
          posar(z, p.x, p.r * 1.3);
          copos[i] = copo(false);
          break;
        }
      }
      if (p.y > H + 10) copos[i] = copo(false);
    }
    // se derrite muy despacio, para que no se llene nunca del todo
    for (var a = 0; a < zonas.length; a++) {
      var h = zonas[a].h, d = dt * 0.05;
      for (var b = 0; b < h.length; b++) if (h[b] > 0) h[b] = Math.max(0, h[b] - d * (h[b] / zonas[a].max));
    }
  }

  /* ---------- Bolas de nieve ----------
     Mantener pulsado sobre la nieve acumulada y arrastrar en horizontal: se forma una bola
     que recoge la nieve por donde pasa. Al soltarla sigue rodando, se cae por el borde
     hasta la siguiente superficie y al rato se derrite. */
  var bolas = [], arrastre = null, CLICK_FUERA = false;

  function alturaEn(z, x) {
    var c = Math.floor((x - z.x) / COL);
    return c >= 0 && c < z.h.length ? z.h[c] : 0;
  }
  function nieveBajo(x, y) {
    for (var k = 0; k < zonas.length; k++) {
      var z = zonas[k];
      if (x < z.x || x > z.x + z.w) continue;
      // la nieve es irregular: vale con que haya algo en unos 12 px alrededor
      var h = 0;
      for (var d = -12; d <= 12; d += COL) h = Math.max(h, alturaEn(z, x + d));
      if (h > 0.8 && y >= z.y - h - 14 && y <= z.y + 8) return z;
    }
    return null;
  }
  // recoge la nieve de las columnas bajo la bola y la hace crecer
  function recoger(b, z, ritmo) {
    var tomado = 0, c0 = Math.floor((b.x - b.r * 0.7 - z.x) / COL), c1 = Math.floor((b.x + b.r * 0.7 - z.x) / COL);
    for (var c = Math.max(0, c0); c <= Math.min(z.h.length - 1, c1); c++) {
      var t = Math.min(z.h[c], ritmo); z.h[c] -= t; tomado += t;
    }
    if (tomado > 0) b.r = Math.min(b.max, Math.sqrt(b.r * b.r + tomado * COL * 0.9 / Math.PI));
  }
  function apoyar(b, z) { b.y = z.y - alturaEn(z, b.x) - b.r + 1.5; }

  function pasoBolas(dt) {
    for (var i = bolas.length - 1; i >= 0; i--) {
      var b = bolas[i], z = b.z;
      if (b === arrastre) {
        var dx = b.objetivo - b.x;
        b.vx = b.vx * 0.6 + 0.4 * dx / Math.max(dt, 0.001); b.x += dx; b.giro += dx / b.r;
        if (z && (b.x < z.x - b.r * 0.3 || b.x > z.x + z.w + b.r * 0.3)) { b.z = null; arrastre = null; b.vx = Math.max(-500, Math.min(500, b.vx)); }
        else if (z) { recoger(b, z, Math.abs(dx) * 0.35); apoyar(b, z); }
        continue;
      }
      if (b.z) {
        b.vx *= Math.pow(0.12, dt);
        b.x += b.vx * dt; b.giro += b.vx * dt / b.r;
        recoger(b, b.z, Math.abs(b.vx * dt) * 0.2);
        if (b.x < b.z.x - b.r * 0.3 || b.x > b.z.x + b.z.w + b.r * 0.3) b.z = null;
        else apoyar(b, b.z);
        if (Math.abs(b.vx) < 4) b.quieta += dt;
      } else {
        b.vy += 900 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.giro += b.vx * dt / b.r;
        for (var k = 0; k < zonas.length; k++) {
          var q = zonas[k];
          if (b.x < q.x || b.x > q.x + q.w) continue;
          var tope = q.y - alturaEn(q, b.x) - b.r + 1.5;
          if (b.y >= tope && b.y - b.vy * dt <= tope + 1) { b.z = q; b.y = tope; b.vy = 0; b.vx *= 0.6; break; }
        }
      }
      if (b.quieta > 4) b.r -= dt * 2.5;           // se derrite
      if (b.r < 2 || b.y - b.r > H + 20 || b.x < -60 || b.x > W + 60) bolas.splice(i, 1);
    }
  }

  function dibujarBola(b) {
    var g = ctx.createRadialGradient(b.x - b.r * 0.35, b.y - b.r * 0.4, b.r * 0.1, b.x, b.y, b.r);
    g.addColorStop(0, '#ffffff'); g.addColorStop(0.7, '#eef4fa'); g.addColorStop(1, '#c9d9e8');
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.beginPath(); ctx.ellipse(b.x, b.y + b.r * 0.92, b.r * 0.8, b.r * 0.16, 0, 0, 6.2832); ctx.fill();
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 6.2832); ctx.fill();
    // motas que giran, para que se vea rodar
    ctx.fillStyle = 'rgba(160,185,210,0.55)';
    for (var m = 0; m < 5; m++) {
      var a = b.giro + m * 1.2566, d = b.r * (0.35 + 0.1 * (m % 3));
      var sx = b.x + Math.cos(a) * d, sy = b.y + Math.sin(a) * d * 0.9;
      ctx.beginPath(); ctx.arc(sx, sy, Math.max(0.8, b.r * 0.07), 0, 6.2832); ctx.fill();
    }
  }

  function punto(e) {
    var r = hero.getBoundingClientRect(), t = e.touches ? e.touches[0] || e.changedTouches[0] : e;
    return { x: t.clientX - r.left, y: t.clientY - r.top };
  }
  function empezar(e) {
    if (!cv || (e.button !== undefined && e.button !== 0)) return false;
    var p = punto(e), z = nieveBajo(p.x, p.y);
    if (!z) return false;
    if (bolas.length >= 6) bolas.shift();
    var b = { z: z, x: p.x, y: 0, r: 3, max: z.id === 'suelo' ? 30 : 22, vx: 0, vy: 0, giro: 0, quieta: 0, objetivo: p.x, inicio: p.x, movida: false };
    recoger(b, z, 3); apoyar(b, z);
    bolas.push(b); arrastre = b;
    arrancar();
    return true;
  }
  function mover(e) {
    if (!arrastre) return false;
    var p = punto(e);
    arrastre.objetivo = p.x;
    if (Math.abs(p.x - arrastre.inicio) > 5) arrastre.movida = CLICK_FUERA = true;
    return true;
  }
  function soltar() {
    if (!arrastre) return;
    arrastre.vx = Math.max(-700, Math.min(700, arrastre.vx));
    if (!arrastre.movida) bolas.splice(bolas.indexOf(arrastre), 1);   // un clic normal no hace bola
    arrastre = null;
  }
  function escuchar() {
    hero.addEventListener('mousedown', function (e) { if (empezar(e)) e.preventDefault(); });
    window.addEventListener('mousemove', function (e) {
      if (mover(e)) return;
      var p = punto(e), sobre = p.y >= 0 && p.y <= H + 10 && nieveBajo(p.x, p.y);
      hero.style.cursor = sobre ? 'grab' : '';
    });
    window.addEventListener('mouseup', soltar);
    hero.addEventListener('touchstart', function (e) { if (e.touches.length === 1) empezar(e); }, { passive: true });
    window.addEventListener('touchmove', function (e) { if (mover(e)) e.preventDefault(); }, { passive: false });
    window.addEventListener('touchend', soltar);
    window.addEventListener('touchcancel', soltar);
    // si se ha hecho una bola encima de un botón, que al soltar no se pulse el botón
    window.addEventListener('click', function (e) {
      if (CLICK_FUERA) { CLICK_FUERA = false; e.preventDefault(); e.stopPropagation(); }
    }, true);
    window.addEventListener('mousedown', function () { CLICK_FUERA = false; }, true);
  }

  function dibujar() {
    ctx.clearRect(0, 0, W, H);
    for (var k = 0; k < zonas.length; k++) {
      var z = zonas[k], h = z.h;
      ctx.beginPath();
      ctx.moveTo(z.x, z.y);
      for (var c = 0; c < h.length; c++) {
        var x = z.x + c * COL + COL / 2, hm = (h[Math.max(0, c - 1)] + h[c] * 2 + h[Math.min(h.length - 1, c + 1)]) / 4;
        ctx.lineTo(Math.min(x, z.x + z.w), z.y - hm);
      }
      ctx.lineTo(z.x + z.w, z.y);
      ctx.closePath();
      var g = ctx.createLinearGradient(0, z.y - z.max, 0, z.y);
      g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#dfeaf4');
      ctx.fillStyle = g;
      ctx.shadowColor = 'rgba(255,255,255,0.35)'; ctx.shadowBlur = 4;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
    for (var j = 0; j < bolas.length; j++) dibujarBola(bolas[j]);
    for (var i = 0; i < copos.length; i++) {
      var p = copos[i];
      ctx.globalAlpha = p.a;
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  var corriendo = false;
  function arrancar() { if (!corriendo && activo && visible) { corriendo = true; ult = 0; requestAnimationFrame(bucle); } }
  function bucle(t) {
    if (!activo || !visible) { corriendo = false; return; }
    var dt = ult ? Math.min(0.05, (t - ult) / 1000) : 0.016; ult = t;
    paso(dt, t); pasoBolas(dt); dibujar();
    requestAnimationFrame(bucle);
  }

  // La cabecera la monta portada.js: esperar a que exista y volver a medir cuando cambie (idioma, tamaño de letra).
  function esperar(n) {
    if (iniciar()) {
      if ('ResizeObserver' in window) new ResizeObserver(medirLuego).observe(document.getElementById('hxHero'));
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(medir);
      return;
    }
    if (n > 0) setTimeout(function () { esperar(n - 1); }, 250);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { esperar(40); });
  else esperar(40);
})();
