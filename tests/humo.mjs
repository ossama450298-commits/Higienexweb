// Prueba de humo de la web publicada (la lanza GitHub Actions después de cada publicación:
// .github/workflows/prueba-web.yml). Abre la web real en ordenador y en móvil y comprueba que
// lo básico funciona. No crea cuentas ni pedidos. Si algo falla, sale con código 1 y GitHub avisa.
//   node tests/humo.mjs [url]
import { chromium } from "playwright";

const URL =
  process.argv[2] || "https://ossama450298-commits.github.io/Higienexweb/";
const fallos = [];
let actuals = [];
const ok = (cond, que) => {
  console.log((cond ? "✅ " : "❌ ") + que);
  if (!cond) actuals.push(que);
};

const b = await chromium.launch();
// Cada dispositivo se prueba hasta dos veces: justo después de publicar, GitHub Pages a veces da un
// error pasajero (503) en algún archivo. Solo se avisa si falla las dos veces.
async function provar(nom, opt) {
  console.log("\n— " + nom);
  const ctx = await b.newContext({
    ...opt,
    serviceWorkers: "block",
    acceptDownloads: true,
  });
  await ctx.addInitScript(() => {
    try {
      localStorage.setItem("hx_lang", "es");
      localStorage.setItem("hx_cookie_prefs", "{}");
    } catch {
      /* sin almacenamiento */
    }
  });
  const p = await ctx.newPage();
  const errores = [];
  const rotos = [];
  p.on("pageerror", (e) =>
    errores.push(
      String(e.stack || e.message)
        .split("\n")
        .slice(0, 3)
        .join(" ← "),
    ),
  );
  p.on("response", (r) => {
    if (r.status() >= 400 && r.url().startsWith(URL))
      rotos.push(r.status() + " " + r.url());
  });
  const t = Date.now();
  const r = await p.goto(URL, { waitUntil: "load", timeout: 60000 });
  ok(r && r.status() === 200, `La portada responde (${Date.now() - t} ms)`);
  await p.waitForTimeout(3000);
  ok(
    await p.evaluate(
      () =>
        !!document.querySelector("h1") && !document.getElementById("hxRecarga"),
    ),
    "La portada se ve y la pantalla de carga se quita",
  );
  if (nom === "Móvil")
    ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 2,
      ),
      "Sin desplazamiento horizontal",
    );
  await p.evaluate(() => navTo("productes"));
  await p.waitForTimeout(800);
  const antes = await p.evaluate(() => Object.keys(window.cart || {}).length);
  await p
    .locator('#pedidosGrid [onclick^="addToCart"]:visible')
    .first()
    .click();
  await p.waitForTimeout(600);
  ok(
    (await p.evaluate(() => Object.keys(window.cart || {}).length)) > antes,
    "Añadir al carrito",
  );
  await p.evaluate(() => {
    openAuthModal();
    switchTab("register");
  });
  await p.waitForTimeout(400);
  ok(
    await p.evaluate(
      () =>
        getComputedStyle(document.getElementById("panelRegister")).display !==
        "none",
    ),
    "Se abre el registro",
  );
  await p.evaluate(() => closeAuthModal());
  await p.evaluate(() => navTo("contacte"));
  await p.waitForTimeout(500);
  ok(
    (await p.evaluate(
      () =>
        document.querySelectorAll(
          "#contacte form input, #contacte form textarea",
        ).length,
    )) > 3,
    "Formulario de contacto",
  );
  await p.evaluate(() => window.hxPdfLlest);
  await p.waitForTimeout(1500);
  const dl = p
    .waitForEvent("download", { timeout: 15000 })
    .then((d) => d.suggestedFilename())
    .catch(() => null);
  await p.evaluate(() => window.hxDescarregarCataleg());
  ok(!!(await dl), "Se descarga el catálogo en PDF");
  ok(
    errores.length === 0,
    "Sin errores de JavaScript" +
      (errores.length ? ": " + errores.slice(0, 3).join(" | ") : ""),
  );
  ok(
    rotos.length === 0,
    "Sin archivos rotos" +
      (rotos.length ? ": " + rotos.slice(0, 3).join(" | ") : ""),
  );
  await ctx.close();
}
for (const [nom, opt] of [
  ["Ordenador", { viewport: { width: 1366, height: 900 } }],
  [
    "Móvil",
    { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
  ],
]) {
  actuals = [];
  await provar(nom, opt);
  if (actuals.length) {
    console.log(
      "↻ Se repite " + nom + " por si era un error pasajero de GitHub Pages…",
    );
    await new Promise((r) => setTimeout(r, 30000));
    actuals = [];
    await provar(nom + " (2.º intento)", opt);
  }
  fallos.push(...actuals);
}
actuals = [];
// Servidor: chat de Mònica y vigilante
// Mònica: dos intentos (a veces el modelo tarda o falla una vez) y, si falla, se apunta qué devolvió
async function preguntarMonica() {
  let ultimo = "";
  for (let intento = 1; intento <= 2; intento++) {
    try {
      const r = await fetch(
        "https://higienexweb2.ossama450298.workers.dev/api/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Origin: "https://ossama450298-commits.github.io",
          },
          body: JSON.stringify({
            message: "Quins horaris teniu?",
            history: [],
            lang: "ca",
          }),
          signal: AbortSignal.timeout(45000),
        },
      );
      const texto = await r.text();
      let reply = "";
      try {
        reply = JSON.parse(texto).reply || "";
      } catch {}
      if (r.ok && reply) return true;
      ultimo = "HTTP " + r.status + ": " + texto.slice(0, 300);
    } catch (e) {
      ultimo = "error de red: " + (e && e.message);
    }
    console.log("  Mònica, intento " + intento + " sin respuesta → " + ultimo);
    if (intento < 2) await new Promise((r) => setTimeout(r, 8000));
  }
  return false;
}
ok(await preguntarMonica(), "Mònica responde");
fallos.push(...actuals);
await b.close();
console.log(
  fallos.length
    ? `\n${fallos.length} comprobaciones fallidas`
    : "\nTodo correcto",
);
process.exit(fallos.length ? 1 : 0);
