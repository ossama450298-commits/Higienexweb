/* ============================================================
   HIGIENEX — Tutorial del área de clientes (guia-clientes.js)
   Solo para la cuenta de Edu (el servidor marca su cuenta con «guia»).
   Empieza sola cada vez que Edu inicia sesión (no al recargar la página con
   la sesión ya abierta) y se puede repetir desde Ayuda › «Ver el tutorial». Teclado: ← → y Esc.
   ============================================================ */
(function () {
  'use strict';
  var LANGS = ['ca', 'es', 'en', 'fr', 'de', 'ar'];
  var UI = {
    seg: ['Següent', 'Siguiente', 'Next', 'Suivant', 'Weiter', 'التالي'],
    ant: ['Anterior', 'Anterior', 'Back', 'Précédent', 'Zurück', 'السابق'],
    fi: ['Acabar', 'Terminar', 'Finish', 'Terminer', 'Fertig', 'إنهاء'],
    saltar: ['Saltar el tutorial', 'Saltar el tutorial', 'Skip tutorial', 'Passer le tutoriel', 'Tutorial überspringen', 'تخطي الدليل'],
    pas: ['Pas {0} de {1}', 'Paso {0} de {1}', 'Step {0} of {1}', 'Étape {0} sur {1}', 'Schritt {0} von {1}', 'الخطوة {0} من {1}'],
    veure: ['Veure el tutorial', 'Ver el tutorial', 'View the tutorial', 'Voir le tutoriel', 'Tutorial ansehen', 'عرض الدليل'],
  };
  // s: secció de l'àrea ('' = àrea tancada) · sel: element que es resalta (el primer que existeixi)
  var PASSOS = [
    { s: '', sel: [],
      t: ['Hola, Edu! Et presento l’àrea de clients', '¡Hola, Edu! Te presento el área de clientes', 'Hi Edu! Meet the client area', 'Bonjour Edu ! Voici l’espace client', 'Hallo Edu! Das ist der Kundenbereich', 'مرحبًا إدو! إليك منطقة العملاء'],
      x: ['En un minut veuràs com s’hi entra i què pot fer un client: comandes, factures, pagaments, documents i les seves dades.', 'En un minuto verás cómo se entra y qué puede hacer un cliente: pedidos, facturas, pagos, documentos y sus datos.', 'In one minute you’ll see how to get in and what a client can do: orders, invoices, payments, documents and their details.', 'En une minute : comment y accéder et ce qu’un client peut faire (commandes, factures, paiements, documents, données).', 'In einer Minute: wie man hineinkommt und was Kunden tun können – Bestellungen, Rechnungen, Zahlungen, Dokumente, Daten.', 'في دقيقة سترى كيف تدخل وما يمكن للعميل فعله: الطلبات والفواتير والدفع والمستندات والبيانات.'] },
    { s: '', sel: ['#userNavBtn', '#navClientBtn'],
      t: ['Com s’hi entra', 'Cómo se entra', 'How to get in', 'Comment y accéder', 'So kommt man hinein', 'كيف تدخل'],
      x: ['Amb la sessió iniciada, toca el teu nom (o el botó 📊). No cal cap altra contrasenya: és la mateixa compte de la web.', 'Con la sesión iniciada, toca tu nombre (o el botón 📊). No hace falta otra contraseña: es la misma cuenta de la web.', 'Once logged in, tap your name (or the 📊 button). No second password: it’s the same web account.', 'Une fois connecté, touchez votre nom (ou 📊). Pas de second mot de passe : c’est le même compte.', 'Angemeldet tippen Sie auf Ihren Namen (oder 📊). Kein zweites Passwort: dasselbe Konto.', 'بعد تسجيل الدخول اضغط على اسمك (أو زر 📊). لا حاجة لكلمة مرور أخرى.'] },
    { s: '', sel: ['#navCartBtn'],
      t: ['La cistella', 'La cesta', 'The cart', 'Le panier', 'Der Warenkorb', 'السلة'],
      x: ['Els productes que afegeixes de la botiga van aquí. Des de la cistella es tramita la comanda i es paga amb targeta (mode de prova).', 'Los productos que añades desde la tienda van aquí. Desde la cesta se tramita el pedido y se paga con tarjeta (modo de prueba).', 'Products you add from the shop go here. From the cart you check out and pay by card (test mode).', 'Les produits ajoutés vont ici. Depuis le panier, on valide et on paie par carte (mode test).', 'Hier landen Produkte aus dem Shop. Im Warenkorb bestellen und mit Karte zahlen (Testmodus).', 'تذهب المنتجات المضافة إلى هنا. من السلة تُكمل الطلب وتدفع بالبطاقة (وضع اختبار).'] },
    { s: 'inici', sel: ['.hxa-gran'],
      t: ['Inici: l’última comanda', 'Inicio: el último pedido', 'Home: the latest order', 'Accueil : la dernière commande', 'Start: die letzte Bestellung', 'الرئيسية: آخر طلب'],
      x: ['En entrar es veu l’última comanda amb el seu estat i una barra de progrés. Des d’aquí la pots seguir o repetir amb un toc.', 'Al entrar se ve el último pedido con su estado y una barra de progreso. Desde aquí lo puedes seguir o repetir con un toque.', 'The latest order with its status and a progress bar. Track it or reorder in one tap.', 'La dernière commande avec son état et sa progression. Suivez-la ou recommandez en un geste.', 'Die letzte Bestellung mit Status und Fortschritt. Verfolgen oder mit einem Tipp erneut bestellen.', 'آخر طلب مع حالته وشريط التقدم. يمكنك تتبعه أو تكراره بلمسة.'] },
    { s: 'inici', sel: ['.hxe-resum'],
      t: ['El teu any amb HIGIENEX', 'Tu año con HIGIENEX', 'Your year with HIGIENEX', 'Votre année avec HIGIENEX', 'Ihr Jahr mit HIGIENEX', 'عامك مع HIGIENEX'],
      x: ['Quant has gastat aquest any, quantes comandes has fet i la mitjana per comanda. El gràfic mostra la despesa de cada mes dels últims 12 mesos.', 'Cuánto has gastado este año, cuántos pedidos has hecho y la media por pedido. El gráfico muestra el gasto de cada mes de los últimos 12 meses.', 'How much you’ve spent this year, how many orders and the average order. The chart shows spending for each of the last 12 months.', 'Combien vous avez dépensé cette année, le nombre de commandes et le panier moyen. Le graphique montre les dépenses des 12 derniers mois.', 'Wie viel Sie dieses Jahr ausgegeben haben, wie viele Bestellungen und der Durchschnitt. Die Grafik zeigt die Ausgaben der letzten 12 Monate.', 'كم أنفقت هذا العام وعدد الطلبات ومتوسط الطلب. يعرض الرسم الإنفاق في كل شهر من آخر 12 شهرًا.'] },
    { s: 'inici', sel: ['#hxaC2'],
      t: ['Factures pendents', 'Facturas pendientes', 'Unpaid invoices', 'Factures à payer', 'Offene Rechnungen', 'فواتير غير مدفوعة'],
      x: ['Quant queda per pagar. Si alguna ha vençut, surt en vermell. El botó Pagar porta directament a les factures.', 'Cuánto queda por pagar. Si alguna ha vencido, sale en rojo. El botón Pagar lleva directo a las facturas.', 'How much is left to pay; overdue ones show in red. Pay takes you straight to invoices.', 'Le montant à payer ; les échues en rouge. Payer mène aux factures.', 'Offener Betrag; überfällige in Rot. Bezahlen führt direkt zu den Rechnungen.', 'المبلغ المتبقي؛ المتأخرة بالأحمر. زر «ادفع» يأخذك إلى الفواتير.'] },
    { s: 'inici', sel: ['#hxaC3'],
      t: ['Comandes programades i cites', 'Pedidos programados y citas', 'Scheduled orders and appointments', 'Commandes programmées et rendez-vous', 'Geplante Bestellungen und Termine', 'الطلبات المجدولة والمواعيد'],
      x: ['La pròxima comanda que es farà sola (cada 1, 2, 4 o 8 setmanes) i, al costat, la pròxima visita o formació demanada.', 'El próximo pedido que se hará solo (cada 1, 2, 4 u 8 semanas) y, al lado, la próxima visita o formación pedida.', 'The next order that places itself (every 1, 2, 4 or 8 weeks) and, next to it, the next visit or training.', 'La prochaine commande automatique (toutes les 1, 2, 4 ou 8 semaines) et le prochain rendez-vous.', 'Die nächste automatische Bestellung (alle 1, 2, 4 oder 8 Wochen) und der nächste Termin.', 'الطلب التالي التلقائي (كل 1 أو 2 أو 4 أو 8 أسابيع) والموعد التالي.'] },
    { s: 'inici', sel: ['.hxa-rapid'],
      t: ['Accions ràpides', 'Acciones rápidas', 'Quick actions', 'Actions rapides', 'Schnellaktionen', 'إجراءات سريعة'],
      x: ['El que més es fa: repetir l’última comanda, demanar pressupost, veure la cistella o anar a la botiga.', 'Lo que más se hace: repetir el último pedido, pedir presupuesto, ver la cesta o ir a la tienda.', 'The most common tasks: reorder, request a quote, view the cart or go to the shop.', 'L’essentiel : recommander, demander un devis, voir le panier ou la boutique.', 'Das Häufigste: erneut bestellen, Angebot, Warenkorb, Shop.', 'الأكثر استخدامًا: تكرار الطلب، طلب عرض سعر، السلة، المتجر.'] },
    { s: 'inici', sel: ['.hxa-baix', '.hxa-side .hxa-menu'], mobil: true,
      t: ['El menú', 'El menú', 'The menu', 'Le menu', 'Das Menü', 'القائمة'],
      x: ['Sis apartats: Inici, Comandes, Factures, Documents, Dades i Ajuda. El número al costat diu quantes comandes estan en curs i quantes factures queden per pagar (en vermell si n’hi ha de vençudes).', 'Seis apartados: Inicio, Pedidos, Facturas, Documentos, Datos y Ayuda. El número de al lado dice cuántos pedidos están en curso y cuántas facturas quedan por pagar (en rojo si hay alguna vencida).', 'Six sections: Home, Orders, Invoices, Documents, Details and Help. The number next to them shows orders in progress and invoices to pay (red if any is overdue).', 'Six rubriques. Le chiffre indique les commandes en cours et les factures à payer (en rouge si l’une est échue).', 'Sechs Bereiche. Die Zahl zeigt laufende Bestellungen und offene Rechnungen (rot, wenn eine überfällig ist).', 'ستة أقسام. يبيّن الرقم الطلبات قيد التنفيذ والفواتير غير المدفوعة (بالأحمر إن كانت إحداها متأخرة).'] },
    { s: 'inici', sel: ['.hxp-campana'],
      t: ['La campana de novetats', 'La campana de novedades', 'The updates bell', 'La cloche des nouveautés', 'Die Neuigkeiten-Glocke', 'جرس المستجدات'],
      x: ['El número diu quantes coses han canviat des de l’última visita: una comanda que surt o arriba, una factura nova, un pressupost o una incidència resolta. En tocar-la es veu la llista.', 'El número dice cuántas cosas han cambiado desde la última visita: un pedido que sale o llega, una factura nueva, un presupuesto o una incidencia resuelta. Al tocarla se ve la lista.', 'The number shows how many things changed since your last visit: an order shipped or delivered, a new invoice, a quote or a resolved issue. Tap it to see the list.', 'Le chiffre indique ce qui a changé depuis la dernière visite : commande expédiée ou livrée, nouvelle facture, devis ou incident résolu. Touchez-la pour voir la liste.', 'Die Zahl zeigt, was sich seit dem letzten Besuch geändert hat: Bestellung versandt oder geliefert, neue Rechnung, Angebot oder gelöste Meldung. Antippen zeigt die Liste.', 'يبيّن الرقم ما تغيّر منذ آخر زيارة: طلب شُحن أو وصل، فاتورة جديدة، عرض سعر أو مشكلة حُلّت. اضغط عليه لرؤية القائمة.'] },
    { s: 'comandes', sel: ['.hxa-eines'],
      t: ['Comandes: cercar i filtrar', 'Pedidos: buscar y filtrar', 'Orders: search and filter', 'Commandes : rechercher et filtrer', 'Bestellungen: suchen und filtern', 'الطلبات: البحث والتصفية'],
      x: ['Cerca per número o per producte, filtra per estat o per any i descarrega el llistat per obrir-lo amb Excel.', 'Busca por número o por producto, filtra por estado o por año y descarga el listado para abrirlo con Excel.', 'Search by number or product, filter by status or year and download the list to open in Excel.', 'Recherchez par numéro ou produit, filtrez par état ou par année et téléchargez la liste pour Excel.', 'Nach Nummer oder Produkt suchen, nach Status oder Jahr filtern und die Liste für Excel herunterladen.', 'ابحث بالرقم أو المنتج، صفِّ حسب الحالة أو السنة ونزّل القائمة لفتحها في Excel.'] },
    { s: 'comandes', sel: ['.hxa-llista .hxa-fila', '.hxa-main .hxa-card'],
      t: ['Cada comanda', 'Cada pedido', 'Each order', 'Chaque commande', 'Jede Bestellung', 'كل طلب'],
      x: ['Seguiment amb la línia de temps i el mapa, Detall (preu per unitat i import de cada producte), el PDF, Repetir (passa a la cistella), Programar perquè es faci sola i Notificar incidència si arriba malament.', 'Seguimiento con la línea de tiempo y el mapa, Detalle (precio por unidad e importe de cada producto), el PDF, Repetir (pasa a la cesta), Programar para que se haga solo y Notificar incidencia si llega mal.', 'Tracking with timeline and map, Details (unit price and amount per product), PDF, Reorder (goes to the cart), Schedule so it repeats and Report a problem if it arrives wrong.', 'Suivi avec chronologie et carte, Détail (prix unitaire et montant), PDF, Recommander, Programmer et Signaler un problème.', 'Verfolgung mit Zeitleiste und Karte, Details (Stückpreis und Betrag), PDF, Erneut bestellen, Planen und Problem melden.', 'التتبع مع الخط الزمني والخريطة، التفاصيل (سعر الوحدة والمبلغ)، PDF، التكرار والجدولة والإبلاغ عن مشكلة.'] },
    { s: 'comandes', sel: ['.hxp-valf', '.hxp-valfeta'],
      t: ['Valorar la comanda', 'Valorar el pedido', 'Rate the order', 'Noter la commande', 'Bestellung bewerten', 'قيّم الطلب'],
      x: ['Quan una comanda ja s’ha entregat, es pot valorar d’1 a 5 estrelles i deixar un comentari. A HIGIENEX ho veiem a l’ERP i, si alguna cosa ha anat malament, et truquem.', 'Cuando un pedido ya se ha entregado, se puede valorar de 1 a 5 estrellas y dejar un comentario. En HIGIENEX lo vemos en el ERP y, si algo ha ido mal, te llamamos.', 'Once an order is delivered you can rate it from 1 to 5 stars and leave a comment. HIGIENEX sees it in the ERP and calls you if something went wrong.', 'Une fois livrée, la commande peut être notée de 1 à 5 étoiles avec un commentaire. HIGIENEX le voit dans l’ERP et vous appelle en cas de souci.', 'Nach der Lieferung können Sie die Bestellung mit 1 bis 5 Sternen bewerten und kommentieren. HIGIENEX sieht es im ERP und ruft bei Problemen an.', 'بعد التسليم يمكنك تقييم الطلب من 1 إلى 5 نجوم وترك تعليق. تراه HIGIENEX في ERP وتتصل بك إن حدثت مشكلة.'] },
    { s: 'comandes', sel: ['.hxa-plus'],
      t: ['Reposició, programades i seus', 'Reposición, programados y sedes', 'Restock, scheduled and sites', 'Réassort, programmées et sites', 'Nachschub, geplant und Standorte', 'إعادة التزويد والمجدولة والفروع'],
      x: ['Avisa quan toca reposar un producte, permet aturar les comandes programades i afegir seus per enviar a cada centre.', 'Avisa cuando toca reponer un producto, permite pausar los pedidos programados y añadir sedes para enviar a cada centro.', 'Restock reminders, pause scheduled orders and add sites to ship to each location.', 'Rappels de réassort, pause des commandes programmées et sites de livraison.', 'Nachschub-Hinweise, geplante Bestellungen pausieren, Lieferstandorte hinzufügen.', 'تنبيهات إعادة التزويد وإيقاف الطلبات المجدولة وإضافة الفروع.'] },
    { s: 'comandes', sel: ['.hxp-pres'],
      t: ['Pressupostos', 'Presupuestos', 'Quotes', 'Devis', 'Angebote', 'عروض الأسعار'],
      x: ['Aquí hi ha els pressupostos fets a la web i els que t’envia HIGIENEX, amb l’IVA inclòs i fins quan valen (30 dies). Amb Acceptar i demanar es converteixen en una comanda després de confirmar-ho.', 'Aquí están los presupuestos hechos en la web y los que te envía HIGIENEX, con el IVA incluido y hasta cuándo valen (30 días). Con Aceptar y pedir se convierten en un pedido después de confirmarlo.', 'Quotes made on the website and those HIGIENEX sends you, VAT included and valid for 30 days. Accept and order turns one into an order after you confirm.', 'Les devis faits sur le site et ceux envoyés par HIGIENEX, TVA comprise, valables 30 jours. Accepter et commander les transforme en commande après confirmation.', 'Angebote von der Website und von HIGIENEX, inkl. MwSt., 30 Tage gültig. Annehmen und bestellen macht nach Bestätigung eine Bestellung daraus.', 'عروض الأسعار من الموقع وتلك التي ترسلها HIGIENEX، شاملة الضريبة وصالحة 30 يومًا. «اقبل واطلب» يحوّلها إلى طلب بعد التأكيد.'] },
    { s: 'factures', sel: ['.hxa-main .hxa-filtres', '.hxa-main .hxa-card'],
      t: ['Factures', 'Facturas', 'Invoices', 'Factures', 'Rechnungen', 'الفواتير'],
      x: ['Separades en Per pagar i Pagades, amb el PDF. Pagar obre el pagament amb targeta en mode de prova: la 4242 4242 4242 4242 s’aprova i la factura queda Cobrada també a l’ERP.', 'Separadas en Por pagar y Pagadas, con su PDF. Pagar abre el pago con tarjeta en modo de prueba: la 4242 4242 4242 4242 se aprueba y la factura queda Cobrada también en el ERP.', 'Split into To pay and Paid, with PDF. Pay opens a test-mode card payment: 4242 4242 4242 4242 is approved and the invoice is marked Paid in the ERP too.', 'À payer / Payées, avec PDF. Payer ouvre un paiement test : la 4242… est acceptée et la facture passe Encaissée dans l’ERP.', 'Offen / Bezahlt, mit PDF. Bezahlen im Testmodus: 4242… wird genehmigt, auch im ERP bezahlt.', 'غير مدفوعة / مدفوعة مع PDF. الدفع التجريبي: البطاقة 4242… تُقبل وتُسجَّل في ERP.'] },
    { s: 'factures', sel: ['.hxp-zip'],
      t: ['ZIP per a la gestoria', 'ZIP para la gestoría', 'ZIP for your accountant', 'ZIP pour le comptable', 'ZIP für die Steuerberatung', 'ملف ZIP للمحاسب'],
      x: ['Tria l’any i descarrega un ZIP amb totes les factures en PDF i un resum amb la base, l’IVA i el total, que s’obre amb Excel. Llest per enviar a la gestoria.', 'Elige el año y descarga un ZIP con todas las facturas en PDF y un resumen con la base, el IVA y el total, que se abre con Excel. Listo para mandar a la gestoría.', 'Pick the year and download a ZIP with every invoice as PDF plus a summary with base, VAT and total that opens in Excel. Ready for your accountant.', 'Choisissez l’année : un ZIP avec toutes les factures en PDF et un récapitulatif (base, TVA, total) pour Excel. Prêt pour le comptable.', 'Jahr wählen und ein ZIP mit allen Rechnungen als PDF und einer Übersicht (Netto, MwSt., Gesamt) für Excel herunterladen. Fertig für die Steuerberatung.', 'اختر السنة ونزّل ملف ZIP بكل الفواتير PDF وملخصًا بالأساس والضريبة والإجمالي يُفتح في Excel. جاهز للمحاسب.'] },
    { s: 'documents', sel: ['.hxa-main .hxa-card'],
      t: ['Documents', 'Documentos', 'Documents', 'Documents', 'Dokumente', 'المستندات'],
      x: ['De cada producte que has comprat pots descarregar la fitxa tècnica i la fitxa de seguretat en PDF, i a sota hi ha els certificats de l’empresa. És el que demanen a les auditories d’APPCC i ISO.', 'De cada producto que has comprado puedes descargar la ficha técnica y la ficha de seguridad en PDF, y debajo están los certificados de la empresa. Es lo que piden en las auditorías de APPCC e ISO.', 'For each product you’ve bought you can download the technical sheet and safety data sheet as PDF, with the company certificates below. It’s what HACCP and ISO audits ask for.', 'Pour chaque produit acheté : fiche technique et fiche de sécurité en PDF, et les certificats de l’entreprise. C’est ce que demandent les audits HACCP et ISO.', 'Für jedes gekaufte Produkt: technisches Datenblatt und Sicherheitsdatenblatt als PDF, darunter die Zertifikate. Das verlangen HACCP- und ISO-Audits.', 'لكل منتج اشتريته يمكنك تنزيل البطاقة الفنية وبطاقة السلامة بصيغة PDF، وتحتها شهادات الشركة. هذا ما تطلبه تدقيقات HACCP وISO.'] },
    { s: 'dades', sel: ['#hxaD1'],
      t: ['Les meves dades', 'Mis datos', 'My details', 'Mes données', 'Meine Daten', 'بياناتي'],
      x: ['Les dades de facturació (empresa, CIF, país, idioma dels documents). Amb Editar es canvien i surten a les comandes i factures següents.', 'Los datos de facturación (empresa, CIF, país, idioma de los documentos). Con Editar se cambian y salen en los siguientes pedidos y facturas.', 'Billing details (company, tax ID, country, document language). Edit changes them for future documents.', 'Données de facturation ; Modifier les change pour les prochains documents.', 'Rechnungsdaten; Bearbeiten ändert sie für künftige Dokumente.', 'بيانات الفوترة؛ «تعديل» يغيّرها للمستندات القادمة.'] },
    { s: 'dades', sel: ['.hxp-equip'],
      t: ['Equip de l’empresa', 'Equipo de la empresa', 'Company team', 'Équipe de l’entreprise', 'Firmenteam', 'فريق الشركة'],
      x: ['Convida companys amb un permís: fer comandes, pagar factures o només consultar. Si una comanda de l’equip passa de l’import que posis, t’espera perquè l’aprovis abans d’arribar a HIGIENEX.', 'Invita a compañeros con un permiso: hacer pedidos, pagar facturas o solo consultar. Si un pedido del equipo pasa del importe que pongas, te espera para que lo apruebes antes de llegar a HIGIENEX.', 'Invite colleagues with a permission: place orders, pay invoices or view only. If a team order is above the amount you set, it waits for your approval before reaching HIGIENEX.', 'Invitez des collègues avec un droit : commander, payer ou consulter. Au-delà du montant fixé, la commande attend votre accord avant d’arriver chez HIGIENEX.', 'Laden Sie Kollegen mit einer Berechtigung ein: bestellen, bezahlen oder nur ansehen. Über dem festgelegten Betrag wartet die Bestellung auf Ihre Freigabe.', 'ادعُ زملاءك بصلاحية: تقديم الطلبات أو دفع الفواتير أو العرض فقط. إذا تجاوز طلب الفريق المبلغ الذي تحدده ينتظر موافقتك قبل أن يصل إلى HIGIENEX.'] },
    { s: 'dades', sel: ['#hxaD2'],
      t: ['Seguretat', 'Seguridad', 'Security', 'Sécurité', 'Sicherheit', 'الأمان'],
      x: ['Canviar la contrasenya (demana l’actual) i veure en quants dispositius està oberta la compte, per tancar-la als altres.', 'Cambiar la contraseña (pide la actual) y ver en cuántos dispositivos está abierta la cuenta, para cerrarla en los demás.', 'Change the password (asks for the current one) and see how many devices are logged in, to log out the others.', 'Changer le mot de passe et déconnecter les autres appareils.', 'Passwort ändern und andere Geräte abmelden.', 'تغيير كلمة المرور وتسجيل الخروج من الأجهزة الأخرى.'] },
    { s: 'dades', sel: ['#hxeAv'],
      t: ['Avisos per correu', 'Avisos por correo', 'Email notifications', 'Notifications par e-mail', 'E-Mail-Benachrichtigungen', 'إشعارات البريد'],
      x: ['Aquí tries quins correus vols rebre: el recordatori si deixes productes a la cistella i l’avís quan s’entrega una comanda. Les factures i els recordatoris de pagament arriben sempre.', 'Aquí eliges qué correos quieres recibir: el recordatorio si dejas productos en la cesta y el aviso cuando se entrega un pedido. Las facturas y los recordatorios de pago llegan siempre.', 'Choose which emails you get: the cart reminder and the delivery notice. Invoices and payment reminders always arrive.', 'Choisissez les e-mails : rappel du panier et avis de livraison. Les factures et rappels de paiement arrivent toujours.', 'Wählen Sie, welche E-Mails Sie erhalten: Warenkorb-Erinnerung und Zustellhinweis. Rechnungen und Zahlungserinnerungen kommen immer.', 'اختر الرسائل التي تريدها: تذكير السلة وإشعار التسليم. تصل الفواتير وتذكيرات الدفع دائمًا.'] },
    { s: 'ajuda', sel: ['#hxaA1'],
      t: ['Ajuda', 'Ayuda', 'Help', 'Aide', 'Hilfe', 'مساعدة'],
      x: ['WhatsApp i correu de contacte, les teves incidències amb l’estat que tenen (oberta, en curs, resolta), preguntes freqüents i el botó per tornar a veure aquest tutorial quan vulguis.', 'WhatsApp y correo de contacto, tus incidencias con el estado en que están (abierta, en curso, resuelta), preguntas frecuentes y el botón para volver a ver este tutorial cuando quieras.', 'WhatsApp and email, your reported problems with their status (open, in progress, resolved), FAQs and a button to watch this tutorial again.', 'WhatsApp, e-mail, vos signalements avec leur statut, FAQ et le bouton pour revoir ce tutoriel.', 'WhatsApp, E-Mail, Ihre Meldungen mit Status, FAQ und der Knopf, um das Tutorial erneut zu sehen.', 'واتساب والبريد، مشكلاتك المبلَّغ عنها مع حالتها، الأسئلة الشائعة وزر لإعادة هذا الدليل.'] },
    { s: 'inici', sel: ['#hxMoniBtn'],
      t: ['La Mònica t’ajuda', 'Mònica te ayuda', 'Mònica helps you', 'Mònica vous aide', 'Mònica hilft Ihnen', 'مونيكا تساعدك'],
      x: ['Pregunta-li el que vulguis: on és una comanda, què tens per pagar o com canviar la contrasenya. Respon amb les teves dades i et deixa un botó per fer-ho amb un toc.', 'Pregúntale lo que quieras: dónde está un pedido, qué tienes por pagar o cómo cambiar la contraseña. Responde con tus datos y te deja un botón para hacerlo con un toque.', 'Ask her anything: where an order is, what you owe or how to change your password. She answers with your data and leaves a button to do it in one tap.', 'Demandez-lui tout : une commande, ce qui reste à payer, le mot de passe. Elle répond avec vos données et propose un bouton.', 'Fragen Sie sie alles: Bestellstatus, offene Beträge, Passwort. Sie antwortet mit Ihren Daten und bietet einen Knopf an.', 'اسألها أي شيء: مكان الطلب، المستحقات، كلمة المرور. تجيب ببياناتك وتترك زرًا للتنفيذ.'] },
    { s: 'inici', sel: [], final: true,
      t: ['Tot a punt, Edu! 🎉', '¡Todo listo, Edu! 🎉', 'All set, Edu! 🎉', 'Tout est prêt, Edu ! 🎉', 'Alles bereit, Edu! 🎉', 'كل شيء جاهز يا إدو! 🎉'],
      x: ['Gràcies per dedicar-nos aquest temps. Gaudeix de la teva àrea de clients: les comandes, les factures i les teves dades, sempre a mà i al teu ritme. Qualsevol cosa que necessitis, som a un missatge de distància.', 'Gracias por dedicarnos este rato. Disfruta de tu área de clientes: tus pedidos, tus facturas y tus datos, siempre a mano y a tu ritmo. Para cualquier cosa que necesites, estamos a un mensaje de distancia.', 'Thanks for taking the time. Enjoy your client area: your orders, invoices and details, always at hand and at your own pace. Whatever you need, we’re just a message away.', 'Merci pour ce moment. Profitez de votre espace client : commandes, factures et données, toujours à portée de main. Besoin de quoi que ce soit ? Nous sommes à un message.', 'Danke für Ihre Zeit. Viel Freude mit Ihrem Kundenbereich: Bestellungen, Rechnungen und Daten, immer griffbereit. Was auch immer Sie brauchen – wir sind nur eine Nachricht entfernt.', 'شكرًا على وقتك. استمتع بمنطقة العملاء: طلباتك وفواتيرك وبياناتك دائمًا في متناولك. لأي شيء تحتاجه، نحن على بُعد رسالة.'] },
  ];

  function lang() { try { var l = localStorage.getItem('hx_lang') || 'ca'; return LANGS.indexOf(l) >= 0 ? l : 'ca'; } catch (e) { return 'ca'; } }
  function tr(a) { return a[LANGS.indexOf(lang())] || a[1]; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function guia() { var p = window.HX_PROFILE; return !!(window.HX_USER && p && p.guia); }
  function mobil() { return window.matchMedia('(max-width: 760px)').matches; }

  var pas = 0, capa = null, tmr = null;

  function objectiu(p) {
    for (var i = 0; i < p.sel.length; i++) {
      var el = document.querySelector(p.sel[i]);
      if (!el) continue;
      if (/^#hx[ae][A-Z]\w?\d?$/.test(p.sel[i])) el = el.closest('.hxa-card') || el; // títol → targeta sencera
      var r = el.getBoundingClientRect();
      if (r.width && r.height) return el;
    }
    return null;
  }
  function situar() {
    if (!capa) return;
    var p = PASSOS[pas], el = objectiu(p), luz = capa.querySelector('.hxg-luz'), caixa = capa.querySelector('.hxg-caixa');
    capa.classList.toggle('sense', !el); // sense element: tot el fons enfosquit
    if (!el) { luz.style.display = 'none'; caixa.classList.add('centre'); caixa.style.top = caixa.style.left = ''; return; }
    var r = el.getBoundingClientRect(), m = 6;
    luz.style.display = 'block';
    luz.style.top = r.top - m + 'px'; luz.style.left = r.left - m + 'px';
    luz.style.width = r.width + 2 * m + 'px'; luz.style.height = Math.min(r.height, window.innerHeight) + 2 * m + 'px';
    caixa.classList.remove('centre');
    if (mobil()) { caixa.style.left = ''; caixa.style.top = r.top > window.innerHeight / 2 ? '12px' : ''; caixa.classList.toggle('dalt', r.top > window.innerHeight / 2); return; }
    var cw = caixa.offsetWidth, ch = caixa.offsetHeight, vw = window.innerWidth, vh = window.innerHeight;
    var top = r.bottom + 14 + ch < vh ? r.bottom + 14 : r.top - 14 - ch >= 0 ? r.top - 14 - ch : Math.max(12, vh - ch - 12);
    var left = Math.min(Math.max(12, r.left), vw - cw - 12);
    if (r.right + 16 + cw < vw && (top === Math.max(12, vh - ch - 12))) { left = r.right + 16; top = Math.min(Math.max(12, r.top), vh - ch - 12); }
    caixa.style.top = top + 'px'; caixa.style.left = left + 'px';
  }
  function mostrar() {
    var p = PASSOS[pas], A = window.hxArea;
    if (p.s) { if (A && A.oberta()) A.ir(p.s); else if (A) A.obrir(p.s); }
    else if (A && A.oberta()) A.tancar();
    var caixa = capa.querySelector('.hxg-caixa');
    caixa.classList.toggle('final', !!p.final);
    caixa.innerHTML = '<p class="hxg-pas">' + esc(tr(UI.pas).replace('{0}', pas + 1).replace('{1}', PASSOS.length)) + '</p>' +
      '<h2 id="hxgT">' + esc(tr(p.t)) + '</h2><p id="hxgX">' + esc(tr(p.x)) + '</p>' +
      '<div class="hxg-botons"><button type="button" class="hxg-saltar" data-g="fi">' + esc(tr(UI.saltar)) + '</button><span>' +
      (pas ? '<button type="button" class="hxg-sec" data-g="ant">' + esc(tr(UI.ant)) + '</button>' : '') +
      '<button type="button" class="hxg-pri" data-g="seg">' + esc(tr(pas === PASSOS.length - 1 ? UI.fi : UI.seg)) + '</button></span></div>';
    // espera que l'àrea pinti les dades i baixa fins a l'element
    setTimeout(function () {
      var el = objectiu(p);
      if (el && el.scrollIntoView) el.scrollIntoView({ block: 'center' });
      situar();
      var b = caixa.querySelector('.hxg-pri'); if (b) b.focus();
    }, p.s ? 450 : 80);
  }
  function tancarGuia() {
    if (!capa) return;
    capa.remove(); capa = null;
    clearInterval(tmr);
    document.removeEventListener('keydown', teclat, true);
    window.removeEventListener('resize', situar);
  }
  function teclat(e) {
    if (!capa) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); tancarGuia(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); anar(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); anar(-1); }
  }
  function anar(d) {
    var n = pas + d;
    if (n >= PASSOS.length) { tancarGuia(); return; }
    if (n < 0) return;
    pas = n; mostrar();
  }
  function iniciar(desDe) {
    if (!guia()) return;
    tancarGuia();
    pas = desDe || 0;
    capa = document.createElement('div');
    capa.id = 'hxGuia';
    capa.innerHTML = '<div class="hxg-bloc"></div><div class="hxg-luz"></div><div class="hxg-caixa" role="dialog" aria-modal="true" aria-labelledby="hxgT" aria-describedby="hxgX"></div>';
    document.body.appendChild(capa);
    capa.addEventListener('click', function (e) {
      var b = e.target.closest('[data-g]');
      if (!b) return;
      var g = b.getAttribute('data-g');
      if (g === 'fi') tancarGuia(); else anar(g === 'seg' ? 1 : -1);
    });
    document.addEventListener('keydown', teclat, true);
    window.addEventListener('resize', situar);
    tmr = setInterval(situar, 400); // les dades de l'àrea arriben després
    mostrar();
  }
  window.hxGuiaClientes = { iniciar: iniciar, disponible: guia };

  // Cada vegada que Edu inicia sessió (no en recarregar la pàgina amb la sessió guardada): comença sola
  function potser() {
    if (!guia() || capa) return;
    if (document.getElementById('hxPerfilWrap') || document.querySelector('#authModal.open')) { setTimeout(potser, 1500); return; }
    iniciar(0);
  }
  function vigilar() {
    var n = 0, t = setInterval(function () {
      if (guia()) { clearInterval(t); setTimeout(potser, 800); } else if (++n > 30) clearInterval(t);
    }, 500);
  }
  function arrencar() {
    var o = window.setLoggedInUser;
    if (typeof o === 'function' && !o._hxGuia) {
      // el 5è argument (skipSave) és true quan només es recupera la sessió guardada
      var w = function (n, a, r, e, nomesRecuperar) { var res = o.apply(this, arguments); if (!nomesRecuperar) vigilar(); return res; };
      w._hxGuia = true; window.setLoggedInUser = w;
    }
    var lo = window.logout;
    if (typeof lo === 'function' && !lo._hxGuia) {
      var w2 = function () { tancarGuia(); return lo.apply(this, arguments); };
      w2._hxGuia = true; window.logout = w2;
    }
  }
  window.hxGuiaClientes.textBoto = function () { return tr(UI.veure); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrencar);
  else arrencar();
})();
