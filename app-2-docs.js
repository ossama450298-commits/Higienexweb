/* HIGIENEX — generadors de PDF de la web (abans dins d'app-2.js).
 * Catàleg, fitxa de seguretat (FDS), resum de certificacions i pla d'expansió a Portugal.
 * Només es fan servir quan algú prem el botó de descàrrega: app-2.js deixa uns «substituts»
 * que carreguen aquest fitxer la primera vegada (i es descarrega igualment, sense presses,
 * quan la pàgina ja ha acabat de carregar). Fa servir les funcions globals d'app-1.js i app-2.js. */

function fpDescarregarFDS(name) {
  if (window.hxEsperaPdf && window.hxEsperaPdf(function () { fpDescarregarFDS(name); })) return; // llibreries de PDF sota demanda (portada.js)
  name = name || (document.getElementById('fpName') ? document.getElementById('fpName').textContent : '');
  if (window.HXPDF_DOCS && HXPDF.disponible()) return HXPDF_DOCS.fds(name);
  var info = CMP_DATA[name] || PRODUCT_INFO[name] || {};
  var html = '<!DOCTYPE html><html lang="ca"><head><meta charset="UTF-8"><title>FDS ' + escHtml(name) + ' · HIGIENEX</title>' +
    '<style>body{font-family:Arial,Helvetica,sans-serif;color:#0F1D2B;padding:36px;font-size:12.5px;max-width:780px;margin:0 auto}' +
    '.top{border-bottom:3px solid #0B3D6B;padding-bottom:16px;margin-bottom:22px}' +
    '.brand{font-size:22px;font-weight:800;color:#0B3D6B;font-family:Georgia,serif}.brand span{color:#F2A900}' +
    'h1{font-size:18px;color:#0B3D6B;margin:4px 0 0}.subt{color:#8A9BAC;font-size:11px;margin-top:2px}' +
    'h2{font-size:12.5px;color:#0B3D6B;border-bottom:1px solid #D9E5F0;padding-bottom:5px;margin:18px 0 8px}' +
    'table{width:100%;border-collapse:collapse;font-size:11.5px;margin-bottom:4px}td{border:1px solid #D9E5F0;padding:5px 8px}' +
    'td.k{background:#F5FAFF;font-weight:700;width:230px}.foot{margin-top:28px;font-size:9.5px;color:#8A9BAC;border-top:1px solid #D9E5F0;padding-top:10px}' +
    '@media print{@page{margin:15mm}}</style></head><body>' +
    '<div class="top"><div class="brand">HIGIENE<span>X</span></div><h1>Fitxa de Dades de Seguretat (FDS)</h1><div class="subt">' + escHtml(name) + ' — Document orientatiu, format simplificat</div></div>' +
    '<h2>Secció 1. Identificació de la substància i de la societat</h2>' +
    '<table><tr><td class="k">Nom del producte</td><td>' + escHtml(name) + '</td></tr>' +
    '<tr><td class="k">Ús recomanat</td><td>' + escHtml(info.us || hxProdDesc(name) || info.desc || '—') + '</td></tr>' +
    '<tr><td class="k">Fabricant</td><td>HIGIENEX S.L. · Carrer de la Indústria, 25, 46010 València · contacto@higienexvalencia.es</td></tr>' +
    '<tr><td class="k">Telèfon d\'emergència</td><td>631 706 398 (horari laboral i urgències 24/7)</td></tr></table>' +
    '<h2>Secció 2. Identificació de perills</h2>' +
    '<table><tr><td>Classificació segons Reglament (CE) 1272/2008 (CLP). ' + (info.certificacio ? 'Certificació: ' + escHtml(info.certificacio) + '.' : '') + ' Pot causar irritació ocular i cutània lleu en contacte perllongat. No ingerir. Evitar el contacte amb els ulls.</td></tr></table>' +
    '<h2>Secció 3. Composició / informació sobre els components</h2>' +
    '<table><tr><td>Tensioactius aniònics i no iònics (5-15%), agents desinfectants segons variant, aigua, conservants. Formulació pròpia HIGIENEX registrada. Composició exacta disponible sota petició per a auditories.</td></tr></table>' +
    '<h2>Secció 4. Primers auxilis</h2>' +
    '<table><tr><td><b>Contacte amb els ulls:</b> rentar abundantment amb aigua durant 15 minuts, mantenint les parpelles obertes. <b>Contacte amb la pell:</b> rentar amb aigua i sabó. <b>Ingestió:</b> no provocar el vòmit, beure aigua i contactar amb el Servei d\'Informació Toxicològica (915 620 420). <b>Inhalació:</b> traslladar a l\'aire lliure.</td></tr></table>' +
    '<h2>Secció 5. Mesures de lluita contra incendis</h2>' +
    '<table><tr><td>Producte no inflamable. En cas d\'incendi de l\'entorn, usar agents extintors adequats a l\'entorn (CO₂, pols seca, escuma). No es preveuen productes de descomposició perillosos en condicions normals d\'ús.</td></tr></table>' +
    '<h2>Secció 6. Mesures en cas d\'abocament accidental</h2>' +
    '<table><tr><td>Absorbir amb material inert (sorra, terra de diatomees). Recollir en recipient tancat per a la seva eliminació. Esbandir la zona amb aigua. Evitar l\'abocament a la xarxa de clavegueram sense diluir.</td></tr></table>' +
    '<h2>Secció 7. Manipulació i emmagatzematge</h2>' +
    '<table><tr><td>Emmagatzemar en lloc fresc, sec i ben ventilat, protegit de la llum directa, entre 5°C i 30°C. Mantenir el recipient ben tancat. No barrejar amb altres productes químics, especialment lleixius o àcids.</td></tr></table>' +
    '<h2>Secció 8. Controls d\'exposició / protecció individual</h2>' +
    '<table><tr><td>Ús recomanat de guants de nitril per a manipulació concentrada. Ventilar l\'espai durant l\'aplicació. No es requereix protecció respiratòria en ús normal diluït.</td></tr></table>' +
    '<h2>Secció 9. Propietats fisicoquímiques</h2>' +
    '<table><tr><td class="k">Estat físic</td><td>Líquid</td></tr><tr><td class="k">pH (concentrat)</td><td>6,5 – 8,5 aprox.</td></tr><tr><td class="k">Solubilitat en aigua</td><td>Total</td></tr></table>' +
    '<h2>Secció 11-12. Informació toxicològica i ecològica</h2>' +
    '<table><tr><td>' + (info.biodegradable ? 'Biodegradabilitat: ' + escHtml(info.biodegradable) + '. ' : '') + 'Formulació dissenyada per minimitzar l\'impacte en ecosistemes aquàtics. Consultar la Secció 4 en cas d\'exposició accidental.</td></tr></table>' +
    '<h2>Secció 15. Informació reglamentària</h2>' +
    '<table><tr><td>Producte fabricat de conformitat amb la normativa europea de detergents (Reglament (CE) 648/2004) i, si escau, Reglament de Biocides (UE) 528/2012. ' + (info.certificacio ? 'Certificacions: ' + escHtml(info.certificacio) + '.' : '') + '</td></tr></table>' +
    '<div class="foot">Document generat automàticament des de la web d\'HIGIENEX el ' + new Date().toLocaleDateString('ca-ES') + '. Aquest document és una FDS simplificada amb finalitat informativa i de projecte acadèmic; no substitueix la Fitxa de Dades de Seguretat oficial reglamentària (Reglament REACH 1907/2006, Annex II), disponible sota petició al departament tècnic.</div>' +
    '</body></html>';
  abrirImprimibleComanda('FDS ' + name, html);
}
window.fpDescarregarFDS = fpDescarregarFDS;

function hxDescarregarCataleg() {
  if (window.hxEsperaPdf && window.hxEsperaPdf(function () { hxDescarregarCataleg(); })) return; // llibreries de PDF sota demanda (portada.js)
  if (window.HXPDF_DOCS && HXPDF.disponible()) return HXPDF_DOCS.cataleg();
  if (typeof window.jspdf === 'undefined') { showToast('No s\'ha pogut carregar el generador de PDF.', '⚠️'); return; }
  var jsPDF = window.jspdf.jsPDF;
  var doc = new jsPDF({unit:'pt', format:'a4'});
  var M=40, W=595.28;
  var y=46;
  doc.setFont('times','bold'); doc.setFontSize(21);
  doc.setTextColor(11,61,107);
  doc.text('HIGIENE', M, y);
  var w1=doc.getTextWidth('HIGIENE');
  doc.setTextColor(242,169,0);
  doc.text('X', M+w1, y);
  y += 20;
  doc.setFont('times','bold'); doc.setFontSize(15);
  doc.setTextColor(22,35,46);
  doc.text('Cat\u00e0leg complet de productes', M, y);
  y += 13;
  doc.setFont('helvetica','normal'); doc.setFontSize(9);
  doc.setTextColor(138,155,172);
  doc.text('Higiene professional sostenible \u00b7 Actualitzat ' + new Date().toLocaleDateString('ca-ES'), M, y);
  y += 14;
  doc.setDrawColor(11,61,107); doc.setLineWidth(2);
  doc.line(M, y, W-M, y);
  y += 20;
  var body = Object.keys(CMP_DATA).map(function(name){
    var info = CMP_DATA[name];
    return [name + '\n' + info.us, info.sector, info.price, info.certificacio];
  });
  doc.autoTable({
    startY:y,
    head:[['Producte','Sector recomanat','Preu','Certificaci\u00f3']],
    body: body,
    theme:'plain',
    margin:{left:M, right:M, bottom:34},
    styles:{font:'helvetica', fontSize:9, textColor:[22,35,46], lineColor:[217,229,240], lineWidth:0.5, cellPadding:{top:7,bottom:7,left:8,right:8}, valign:'top'},
    headStyles:{fillColor:[11,61,107], textColor:255, fontStyle:'bold', fontSize:8.5, halign:'left'},
    alternateRowStyles:{fillColor:[245,250,255]},
    columnStyles:{0:{cellWidth:210,fontStyle:'bold'},1:{cellWidth:130},2:{cellWidth:80},3:{cellWidth:'auto'}},
    didParseCell: function(data){
      if (data.section==='body' && data.column.index===0){
        data.cell.styles.fontStyle='normal';
      }
    }
  });
  var total = doc.internal.getNumberOfPages();
  for (var i=1;i<=total;i++){
    doc.setPage(i);
    doc.setFont('helvetica','normal'); doc.setFontSize(7.5);
    doc.setTextColor(138,155,172);
    var footLines = doc.splitTextToSize("HIGIENEX S.L. \u00b7 Carrer de la Ind\u00fastria, 25, 46010 Val\u00e8ncia \u00b7 contacto@higienexvalencia.es \u00b7 631 706 398. Preus orientatius, subjectes a confirmaci\u00f3 per part de l'equip comercial.", W-2*M);
    doc.text(footLines, M, 818);
  }
  doc.save('Cataleg_HIGIENEX.pdf');
}
window.hxDescarregarCataleg = hxDescarregarCataleg;

function hxDescarregarCertificats() {
  if (window.hxEsperaPdf && window.hxEsperaPdf(function () { hxDescarregarCertificats(); })) return; // llibreries de PDF sota demanda (portada.js)
  if (window.HXPDF_DOCS && HXPDF.disponible()) return HXPDF_DOCS.certificacions();
  var certs = [
    {name:'ISO 14001', desc:"Sistema de gesti\u00f3 ambiental certificat per una entitat independent. Vigent des de 2022."},
    {name:'Registre de Biocides UE', desc:'Desinfectants TP2 (superf\u00edcies) i TP4 (contacte alimentari) registrats segons el Reglament de Biocides (UE) 528/2012.'},
    {name:'Homologaci\u00f3 HACCP', desc:'Productes de la l\u00ednia ALIM homologats per a \u00fas en superf\u00edcies de contacte alimentari.'},
    {name:'19 patents pr\u00f2pies', desc:"Formulacions desenvolupades i patentades pel laboratori R+D independent d'HIGIENEX des de 2018."}
  ];
  if (typeof window.jspdf === 'undefined') { showToast('No s\'ha pogut carregar el generador de PDF.', '⚠️'); return; }
  var jsPDF = window.jspdf.jsPDF;
  var doc = new jsPDF({unit:'pt', format:'a4'});
  var W=595.28, H=841.89, cx=W/2;
  var outX=40, outY=40, outW=W-80, outH=H-80;
  doc.setFillColor(243,239,228); doc.rect(0,0,W,H,'F');
  doc.setDrawColor(242,169,0); doc.setLineWidth(2);
  doc.setFillColor(255,255,255);
  doc.rect(outX, outY, outW, outH, 'FD');
  var inX=outX+10, inY=outY+10, inW=outW-20, inH=outH-20;
  doc.setDrawColor(11,61,107); doc.setLineWidth(1);
  doc.rect(inX, inY, inW, inH);
  var y = inY+56;
  doc.setFont('times','bold'); doc.setFontSize(20);
  doc.setTextColor(11,61,107);
  var wH=doc.getTextWidth('HIGIENE');
  doc.text('HIGIENE', cx-wH/2, y);
  doc.setTextColor(242,169,0);
  doc.text('X', cx-wH/2+wH, y);
  y += 20;
  doc.setFont('helvetica','bold'); doc.setFontSize(8.5);
  doc.setTextColor(184,134,11);
  doc.text('DOCUMENT OFICIAL DE CERTIFICACIONS', cx, y, {align:'center'});
  y += 26;
  doc.setFont('times','bold'); doc.setFontSize(17);
  doc.setTextColor(22,35,46);
  doc.text('Resum de Certificacions i Garanties', cx, y, {align:'center'});
  y += 18;
  doc.setFont('helvetica','normal'); doc.setFontSize(8.5);
  doc.setTextColor(138,155,172);
  var subLines = doc.splitTextToSize('Document per compartir amb el vostre departament de compres. Totes les certificacions estan verificades per entitats independents i disponibles per a consulta detallada.', 380);
  doc.text(subLines, cx, y, {align:'center'});
  y += subLines.length*11 + 26;
  var gap=16, cardW=(inW-40-gap)/2, cardH=92, gx0=inX+20;
  certs.forEach(function(c, i){
    var col = i%2, row = Math.floor(i/2);
    var cx2 = gx0 + col*(cardW+gap);
    var cy = y + row*(cardH+gap);
    doc.setDrawColor(237,230,211); doc.setLineWidth(0.75);
    doc.setFillColor(253,252,248);
    doc.roundedRect(cx2, cy, cardW, cardH, 8, 8, 'FD');
    doc.setFont('helvetica','bold'); doc.setFontSize(11);
    doc.setTextColor(11,61,107);
    doc.text(c.name, cx2+16, cy+24);
    doc.setFont('helvetica','normal'); doc.setFontSize(8.5);
    doc.setTextColor(85,85,85);
    var dLines = doc.splitTextToSize(c.desc, cardW-32);
    doc.text(dLines, cx2+16, cy+40);
  });
  y += cardH*2 + gap + 30;
  doc.setFont('times','bolditalic'); doc.setFontSize(24);
  doc.setTextColor(242,169,0);
  doc.text('X', cx, y, {align:'center'});
  y += 20;
  var dataStr = new Date().toLocaleDateString('ca-ES', {day:'numeric', month:'long', year:'numeric'});
  doc.setFont('helvetica','italic'); doc.setFontSize(9.5);
  doc.setTextColor(138,155,172);
  doc.text('Em\u00e8s digitalment per HIGIENEX S.L. \u00b7 ' + dataStr, cx, y, {align:'center'});
  y += 18;
  doc.setDrawColor(240,237,227); doc.setLineWidth(0.5);
  doc.line(inX+60, y, inX+inW-60, y);
  y += 14;
  doc.setFont('helvetica','normal'); doc.setFontSize(8);
  doc.setTextColor(176,184,192);
  doc.text('HIGIENEX S.L. \u00b7 Carrer de la Ind\u00fastria, 25, 46010 Val\u00e8ncia \u00b7 contacto@higienexvalencia.es \u00b7 631 706 398', cx, y, {align:'center'});
  doc.text('Certificats complets disponibles sota petici\u00f3 al departament t\u00e8cnic.', cx, y+11, {align:'center'});
  doc.save('Certificacions_HIGIENEX.pdf');
}
window.hxDescarregarCertificats = hxDescarregarCertificats;

function hxDescarregarPlaPortugal() {
  if (window.hxEsperaPdf && window.hxEsperaPdf(function () { hxDescarregarPlaPortugal(); })) return; // llibreries de PDF sota demanda (portada.js)
  var timeline = [
    {any:'2025', titol:'Consolidaci\u00f3 nacional', desc:"Refor\u00e7 de la posici\u00f3 al mercat espanyol. Xarxa de distribuci\u00f3 optimitzada. Preparaci\u00f3 del pla Portugal i adaptaci\u00f3 d'etiquetatge."},
    {any:'2026', titol:'Entrada a Portugal', desc:'Estrat\u00e8gia indirecta via distribu\u00efdors locals especialitzats. Inversi\u00f3: 15.000-23.000 \u20ac/any. Sectors objectiu: hosteleria, sanitari i alimentari.'},
    {any:'2027', titol:'Filial comercial pr\u00f2pia', desc:"Un cop consolidada la base de clients a Portugal, establiment d'una filial per augmentar el control sobre la distribuci\u00f3 i la marca."},
    {any:'2028+', titol:'Expansi\u00f3 UE: Fran\u00e7a i Alemanya', desc:'Mercats on el concepte de wellbeing corporatiu \u00e9s molt avan\u00e7at. WorkSafe Smart Space com a producte de bandera per a l\'entrada.'}
  ];
  var kpis = [
    ['180.000 \u20ac', 'Facturaci\u00f3 objectiu any 1'],
    ['12-15', 'Clients actius objectiu any 1'],
    ['2', 'Distribu\u00efdors (Lisboa i Porto)'],
    ['18-24', "Mesos fins a punt d'equilibri"]
  ];
  var pressupost = [
    ["Adaptaci\u00f3 d'etiquetatge i documentaci\u00f3 (PT)", 3500],
    ['Prospecci\u00f3 i acords amb distribu\u00efdors', 4000],
    ['Log\u00edstica i primer estoc a Portugal', 8500],
    ['M\u00e0rqueting i fires sectorials (Lisboa/Porto)', 4500],
    ['Assessoria legal i fiscal transfronterera', 2500]
  ];
  var totalPressupost = pressupost.reduce(function(s,p){ return s+p[1]; }, 0);
  var riscos = [
    {tit:'Depend\u00e8ncia del distribu\u00efdor', desc:'Acord de distribuci\u00f3 no exclusiu els primers 12 mesos i objectius de venda revisables trimestralment.'},
    {tit:'Difer\u00e8ncies normatives locals', desc:'Assessoria especialitzada en registre de biocides a Portugal abans del lla\u00e7ament comercial.'},
    {tit:'Costos log\u00edstics transfronterers', desc:'Consolidaci\u00f3 de comandes i \u00fas de la mateixa flota que ja cobreix Extremadura per reduir el cost per enviament.'}
  ];
  if (typeof window.jspdf === 'undefined') { showToast('No s\'ha pogut carregar el generador de PDF.', '⚠️'); return; }
  var jsPDF = window.jspdf.jsPDF;
  var doc = new jsPDF({unit:'pt', format:'a4'});
  var M=44, W=595.28, H=841.89;
  function espai(y, minim){ if (y > H-40-minim) { doc.addPage(); return 40; } return y; }
  // Capçalera navy
  doc.setFillColor(11,61,107);
  doc.rect(0,0,W,118,'F');
  doc.setFont('helvetica','bold'); doc.setFontSize(7.5);
  doc.setTextColor(255,255,255);
  doc.text('CONFIDENCIAL \u00b7 \u00daS INTERN', W-M, 26, {align:'right'});
  doc.setFont('times','bold'); doc.setFontSize(14);
  doc.text('HIGIENE', M, 34);
  var wH=doc.getTextWidth('HIGIENE');
  doc.setTextColor(242,169,0);
  doc.text('X', M+wH, 34);
  doc.setFont('helvetica','bold'); doc.setFontSize(8.5);
  doc.setTextColor(242,169,0);
  doc.text('PLA ESTRAT\u00c8GIC \u00b7 HORITZ\u00d3 2025-2028', M, 56);
  doc.setFont('times','bold'); doc.setFontSize(21);
  doc.setTextColor(255,255,255);
  doc.text("Pla d'Expansi\u00f3 a Portugal 2026", M, 80);
  doc.setFont('helvetica','normal'); doc.setFontSize(9);
  doc.setTextColor(210,222,234);
  var headDesc = doc.splitTextToSize('Mercat atractiu per proximitat, similitud cultural i estructura de demanda similar. Entrada via distribu\u00efdors locals especialitzats en higiene professional.', 420);
  doc.text(headDesc, M, 98);
  doc.setFillColor(4,106,56); doc.rect(0,118,W*0.38,4,'F');
  doc.setFillColor(218,2,14); doc.rect(W*0.38,118,W*0.62,4,'F');
  var y = 150;
  doc.setDrawColor(242,169,0); doc.setLineWidth(3);
  doc.line(M, y-8, M, y+34);
  doc.setDrawColor(237,241,244); doc.setLineWidth(0.75);
  doc.roundedRect(M+6, y-8, W-2*M-6, 44, 6, 6);
  doc.setFont('helvetica','bold'); doc.setFontSize(9);
  doc.setTextColor(11,61,107);
  doc.text('Resum executiu:', M+16, y+6);
  doc.setFont('helvetica','normal'); doc.setFontSize(8.5);
  doc.setTextColor(74,90,106);
  var sumLines = doc.splitTextToSize("entrada gradual i de risc controlat al mercat portugu\u00e8s mitjan\u00e7ant distribu\u00efdors especialitzats, amb un pressupost d'any 1 de 23.000 \u20ac i un objectiu de facturaci\u00f3 de 180.000 \u20ac, com a primer pas cap a una filial pr\u00f2pia i l'expansi\u00f3 posterior a Fran\u00e7a i Alemanya.", W-2*M-32);
  doc.text(sumLines, M+16, y+18);
  y += 60;
  function seccioTitol(text){
    y = espai(y, 50);
    doc.setFont('helvetica','bold'); doc.setFontSize(10.5);
    doc.setTextColor(11,61,107);
    doc.text(text.toUpperCase(), M, y);
    doc.setDrawColor(242,169,0); doc.setLineWidth(2);
    doc.line(M, y+5, M+doc.getTextWidth(text.toUpperCase()), y+5);
    y += 22;
  }
  // Full de ruta (timeline en 4 columnes)
  seccioTitol('Full de ruta');
  var tlW=(W-2*M-3*12)/4;
  var tlH=110;
  y = espai(y, tlH);
  timeline.forEach(function(t,i){
    var x = M + i*(tlW+12);
    doc.setFillColor(245,248,250);
    doc.setDrawColor(11,61,107); doc.setLineWidth(1.2);
    doc.circle(x+13, y+11, 12, 'FD');
    doc.setFont('times','bold'); doc.setFontSize(12.5);
    doc.setTextColor(242,169,0);
    doc.text(t.any, x, y+38);
    doc.setFont('helvetica','bold'); doc.setFontSize(9);
    doc.setTextColor(22,35,46);
    var titLines = doc.splitTextToSize(t.titol, tlW);
    doc.text(titLines, x, y+50);
    doc.setFont('helvetica','normal'); doc.setFontSize(7.8);
    doc.setTextColor(102,102,102);
    var descLines = doc.splitTextToSize(t.desc, tlW);
    doc.text(descLines, x, y+50+titLines.length*10+8);
  });
  y += tlH + 20;
  // KPIs
  seccioTitol('Objectius clau');
  var kW=(W-2*M-3*10)/4, kH=64;
  y = espai(y, kH);
  kpis.forEach(function(k,i){
    var x = M + i*(kW+10);
    doc.setFillColor(247,249,251);
    doc.setDrawColor(237,241,244); doc.setLineWidth(0.75);
    doc.roundedRect(x, y, kW, kH, 8, 8, 'FD');
    doc.setFont('times','bold'); doc.setFontSize(15);
    doc.setTextColor(11,61,107);
    doc.text(k[0], x+kW/2, y+26, {align:'center'});
    doc.setFont('helvetica','normal'); doc.setFontSize(7);
    doc.setTextColor(138,155,172);
    var lblLines = doc.splitTextToSize(k[1], kW-10);
    doc.text(lblLines, x+kW/2, y+40, {align:'center'});
  });
  y += kH + 24;
  // Pressupost
  seccioTitol('Pressupost estimat \u00b7 Any 1');
  y = espai(y, pressupost.length*24+40);
  pressupost.forEach(function(p){
    var pct = p[1]/totalPressupost;
    doc.setFont('helvetica','normal'); doc.setFontSize(9);
    doc.setTextColor(51,51,51);
    doc.text(p[0], M, y);
    doc.setFont('helvetica','bold');
    doc.setTextColor(11,61,107);
    doc.text(p[1].toLocaleString('ca-ES')+' \u20ac', W-M, y, {align:'right'});
    y += 8;
    doc.setFillColor(238,242,245);
    doc.roundedRect(M, y, W-2*M, 5, 2.5, 2.5, 'F');
    doc.setFillColor(242,169,0);
    doc.roundedRect(M, y, (W-2*M)*pct, 5, 2.5, 2.5, 'F');
    y += 18;
  });
  doc.setFillColor(11,61,107);
  doc.roundedRect(M, y, W-2*M, 32, 8, 8, 'F');
  doc.setFont('helvetica','bold'); doc.setFontSize(9);
  doc.setTextColor(191,212,232);
  doc.text('TOTAL ESTIMAT', M+16, y+20);
  doc.setFont('times','bold'); doc.setFontSize(15);
  doc.setTextColor(242,169,0);
  doc.text(totalPressupost.toLocaleString('ca-ES')+' \u20ac', W-M-16, y+21, {align:'right'});
  y += 32 + 24;
  // Riscos
  seccioTitol('Riscos i mitigaci\u00f3');
  var rW=(W-2*M-2*12)/3, rH=100;
  y = espai(y, rH);
  riscos.forEach(function(r,i){
    var x = M + i*(rW+12);
    doc.setFillColor(251,246,235);
    doc.setDrawColor(201,138,0); doc.setLineWidth(2.2);
    doc.roundedRect(x, y, rW, rH, 6, 6, 'FD');
    doc.setFont('helvetica','bold'); doc.setFontSize(8.5);
    doc.setTextColor(138,89,0);
    var titLines = doc.splitTextToSize(r.tit, rW-20);
    doc.text(titLines, x+12, y+18);
    doc.setFont('helvetica','normal'); doc.setFontSize(7.8);
    doc.setTextColor(102,102,102);
    var descLines = doc.splitTextToSize(r.desc, rW-20);
    doc.text(descLines, x+12, y+18+titLines.length*11+10);
  });
  y += rH + 30;
  y = espai(y, 40);
  doc.setDrawColor(238,238,238); doc.setLineWidth(0.5);
  doc.line(M, y, W-M, y);
  y += 14;
  doc.setFont('helvetica','bold'); doc.setFontSize(8);
  doc.setTextColor(201,178,122);
  doc.text('REF: HX-PT2026-V1', W/2, y, {align:'center'});
  y += 12;
  doc.setFont('helvetica','normal'); doc.setFontSize(8);
  doc.setTextColor(176,184,192);
  doc.text('HIGIENEX S.L. \u00b7 Carrer de la Ind\u00fastria, 25, 46010 Val\u00e8ncia \u00b7 contacto@higienexvalencia.es \u00b7 631 706 398', W/2, y, {align:'center'});
  doc.text('Document intern de planificaci\u00f3 estrat\u00e8gica \u00b7 Generat el '+new Date().toLocaleDateString('ca-ES',{day:'numeric',month:'long',year:'numeric'}), W/2, y+11, {align:'center'});
  doc.save('Pla_Expansio_Portugal_HIGIENEX.pdf');
}
window.hxDescarregarPlaPortugal = hxDescarregarPlaPortugal;
