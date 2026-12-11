/*
 * xlsx-mini: genera un Excel (.xlsx) de una hoja a partir de filas (array de arrays).
 * Sustituye a xlsx.full.min.js (860 KB) cuando solo hace falta EXPORTAR.
 * Imita la parte de la API de SheetJS que se usa:
 *   XLSX.utils.aoa_to_sheet(filas), XLSX.utils.book_new(),
 *   XLSX.utils.book_append_sheet(libro, hoja, nombre), XLSX.writeFile(libro, archivo)
 * No lee Excel: para leer (carga masiva) se sigue cargando la librería completa,
 * que sustituye a esta al cargarse. window.XLSX._mini indica que es esta versión.
 */
(function () {
  if (window.XLSX) return;

  var CRC = (function () {
    var t = [];
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      t[n] = c >>> 0;
    }
    return t;
  })();
  function crc32(b) {
    var c = 0xffffffff;
    for (var i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  // ZIP sin compresión (método «store»): suficiente para un .xlsx y sin dependencias
  function zip(archivos) {
    var enc = new TextEncoder(), partes = [], central = [], pos = 0;
    function cab(n) { return new DataView(new ArrayBuffer(n)); }
    archivos.forEach(function (a) {
      var nombre = enc.encode(a.nombre), datos = enc.encode(a.texto), crc = crc32(datos);
      var h = cab(30);
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true);
      h.setUint32(14, crc, true); h.setUint32(18, datos.length, true); h.setUint32(22, datos.length, true);
      h.setUint16(26, nombre.length, true);
      partes.push(h.buffer, nombre, datos);
      var c = cab(46);
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true);
      c.setUint32(16, crc, true); c.setUint32(20, datos.length, true); c.setUint32(24, datos.length, true);
      c.setUint16(28, nombre.length, true); c.setUint32(42, pos, true);
      central.push(c.buffer, nombre);
      pos += 30 + nombre.length + datos.length;
    });
    var tam = central.reduce(function (s, p) { return s + (p.byteLength || p.length); }, 0);
    var fin = cab(22);
    fin.setUint32(0, 0x06054b50, true); fin.setUint16(8, archivos.length, true); fin.setUint16(10, archivos.length, true);
    fin.setUint32(12, tam, true); fin.setUint32(16, pos, true);
    return new Blob(partes.concat(central, [fin.buffer]), { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }

  function esc(v) {
    return String(v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f￾￿]/g, '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function col(i) { var s = ''; i++; while (i > 0) { var m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; }

  function hojaXML(filas) {
    var anchos = [];
    var cuerpo = filas.map(function (fila, r) {
      var celdas = (fila || []).map(function (v, c) {
        if (v === null || v === undefined || v === '') return '';
        var ref = col(c) + (r + 1), s = r === 0 ? ' s="1"' : '';
        if (v instanceof Date) v = isNaN(v) ? '' : v.toISOString().slice(0, 10);
        anchos[c] = Math.max(anchos[c] || 8, Math.min(60, String(v).length + 2));
        if (typeof v === 'number' && isFinite(v)) return '<c r="' + ref + '"' + s + '><v>' + v + '</v></c>';
        if (typeof v === 'boolean') return '<c r="' + ref + '"' + s + ' t="b"><v>' + (v ? 1 : 0) + '</v></c>';
        return '<c r="' + ref + '"' + s + ' t="inlineStr"><is><t xml:space="preserve">' + esc(v) + '</t></is></c>';
      }).join('');
      return '<row r="' + (r + 1) + '">' + celdas + '</row>';
    }).join('');
    var cols = anchos.length ? '<cols>' + anchos.map(function (w, i) { return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + (w || 8) + '" customWidth="1"/>'; }).join('') + '</cols>' : '';
    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      (filas.length > 1 ? '<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>' : '') +
      cols + '<sheetData>' + cuerpo + '</sheetData></worksheet>';
  }

  function nombreHoja(n) { return (String(n || 'Hoja1').replace(/[\\\/?*\[\]:]/g, ' ').trim() || 'Hoja1').slice(0, 31); }

  function writeFile(libro, archivo) {
    var hojas = libro.SheetNames.map(function (n) { return { nombre: nombreHoja(n), filas: libro.Sheets[n].filas }; });
    var R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
    var archivos = [
      { nombre: '[Content_Types].xml', texto: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' +
        hojas.map(function (h, i) { return '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'; }).join('') + '</Types>' },
      { nombre: '_rels/.rels', texto: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="' + R + '/officeDocument" Target="xl/workbook.xml"/></Relationships>' },
      { nombre: 'xl/workbook.xml', texto: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="' + R + '"><sheets>' +
        hojas.map(function (h, i) { return '<sheet name="' + esc(h.nombre) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>'; }).join('') + '</sheets></workbook>' },
      { nombre: 'xl/_rels/workbook.xml.rels', texto: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
        hojas.map(function (h, i) { return '<Relationship Id="rId' + (i + 1) + '" Type="' + R + '/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>'; }).join('') +
        '<Relationship Id="rId' + (hojas.length + 1) + '" Type="' + R + '/styles" Target="styles.xml"/></Relationships>' },
      { nombre: 'xl/styles.xml', texto: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>' }
    ].concat(hojas.map(function (h, i) { return { nombre: 'xl/worksheets/sheet' + (i + 1) + '.xml', texto: hojaXML(h.filas) }; }));
    var url = URL.createObjectURL(zip(archivos));
    var a = document.createElement('a');
    a.href = url; a.download = archivo || 'datos.xlsx';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  window.XLSX = {
    _mini: true,
    utils: {
      aoa_to_sheet: function (filas) { return { filas: filas || [] }; },
      book_new: function () { return { SheetNames: [], Sheets: {} }; },
      book_append_sheet: function (libro, hoja, nombre) { nombre = nombre || 'Hoja' + (libro.SheetNames.length + 1); libro.SheetNames.push(nombre); libro.Sheets[nombre] = hoja; }
    },
    writeFile: writeFile
  };
})();
