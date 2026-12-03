/* HIGIENEX — Àrea de clients (segona tanda). Ho fa servir area-cliente.js (window.hxAreaPlus).
 *   pressupostos()   → Comandes: pressupostos de la web i de l'ERP; acceptar-ne un el converteix en comanda
 *   aprovacions()    → Comandes: comandes de l'equip que esperen l'aprovació del titular
 *   valoracio(o)     → Comandes: estrelles per a les comandes entregades
 *   equip()          → Les meves dades: persones de l'empresa amb permisos i límit d'aprovació
 *   avisInici()      → Inici: invitació a un equip, comandes per aprovar i «Com ha anat la comanda?»
 *   campana / panell → novetats des de l'última visita (comandes, factures, pressupostos, incidències)
 *   zip(factures)    → Factures: ZIP per a la gestoria amb els PDF de l'any i un resum amb l'IVA
 * Sense aquest fitxer l'àrea funciona igual, sense aquests blocs.
 */
(function () {
  'use strict';
  var LANGS = ['ca', 'es', 'en', 'fr', 'de', 'ar'];
  var LOC = { ca: 'ca-ES', es: 'es-ES', en: 'en-GB', fr: 'fr-FR', de: 'de-DE', ar: 'ar-u-nu-latn' };
  var TX = {
    pressupostos: ['Pressupostos', 'Presupuestos', 'Quotes', 'Devis', 'Angebote', 'عروض الأسعار'],
    capPres: [
      'Encara no tens cap pressupost. Els que facis a la web amb la sessió iniciada i els que t’enviem nosaltres sortiran aquí.',
      'Todavía no tienes presupuestos. Los que hagas en la web con la sesión iniciada y los que te enviemos nosotros saldrán aquí.',
      'No quotes yet. Quotes you make on the website while signed in, and the ones we send you, will show here.',
      'Aucun devis pour l’instant. Ceux que vous faites sur le site (connecté) et ceux que nous vous envoyons apparaîtront ici.',
      'Noch keine Angebote. Angebote, die Sie angemeldet auf der Website erstellen, und die wir Ihnen senden, erscheinen hier.',
      'لا توجد عروض أسعار بعد. ستظهر هنا العروض التي تعدّها على الموقع بعد تسجيل الدخول والتي نرسلها إليك.',
    ],
    ferPres: ['Fer un pressupost', 'Hacer un presupuesto', 'Make a quote', 'Faire un devis', 'Angebot erstellen', 'إعداد عرض سعر'],
    valid: ['Vàlid fins al {0}', 'Válido hasta el {0}', 'Valid until {0}', 'Valable jusqu’au {0}', 'Gültig bis {0}', 'صالح حتى {0}'],
    deWeb: ['Fet a la web', 'Hecho en la web', 'Made on the website', 'Fait sur le site', 'Auf der Website erstellt', 'أُعدّ على الموقع'],
    deNos: ['Enviat per HIGIENEX', 'Enviado por HIGIENEX', 'Sent by HIGIENEX', 'Envoyé par HIGIENEX', 'Von HIGIENEX gesendet', 'أرسلته HIGIENEX'],
    pendent: ['Pendent', 'Pendiente', 'Pending', 'En attente', 'Offen', 'قيد الانتظار'],
    acceptat: ['Acceptat', 'Aceptado', 'Accepted', 'Accepté', 'Angenommen', 'مقبول'],
    rebutjat: ['Rebutjat', 'Rechazado', 'Declined', 'Refusé', 'Abgelehnt', 'مرفوض'],
    caducat: ['Caducat', 'Caducado', 'Expired', 'Expiré', 'Abgelaufen', 'منتهي الصلاحية'],
    perAprovar: ['Per aprovar', 'Por aprobar', 'Awaiting approval', 'À approuver', 'Zur Freigabe', 'بانتظار الموافقة'],
    acceptar: ['Acceptar i demanar', 'Aceptar y pedir', 'Accept and order', 'Accepter et commander', 'Annehmen und bestellen', 'اقبل واطلب'],
    rebutjar: ['Rebutjar', 'Rechazar', 'Decline', 'Refuser', 'Ablehnen', 'ارفض'],
    confirmar: [
      'Es crearà la comanda {0} per {1}. Continuem?',
      'Se creará el pedido {0} por {1}. ¿Seguimos?',
      'Order {0} for {1} will be created. Continue?',
      'La commande {0} de {1} sera créée. On continue ?',
      'Die Bestellung {0} über {1} wird erstellt. Fortfahren?',
      'سيُنشأ الطلب {0} بقيمة {1}. هل نتابع؟',
    ],
    siDemanar: ['Sí, demanar', 'Sí, pedir', 'Yes, order', 'Oui, commander', 'Ja, bestellen', 'نعم، اطلب'],
    cancelar: ['Cancel·lar', 'Cancelar', 'Cancel', 'Annuler', 'Abbrechen', 'إلغاء'],
    comandaCreada: ['Comanda {0} creada', 'Pedido {0} creado', 'Order {0} created', 'Commande {0} créée', 'Bestellung {0} erstellt', 'تم إنشاء الطلب {0}'],
    esperaTitular: [
      'La comanda {0} espera l’aprovació del titular del compte',
      'El pedido {0} espera la aprobación del titular de la cuenta',
      'Order {0} is waiting for the account holder’s approval',
      'La commande {0} attend l’accord du titulaire du compte',
      'Die Bestellung {0} wartet auf die Freigabe des Kontoinhabers',
      'الطلب {0} بانتظار موافقة صاحب الحساب',
    ],
    presRebutjat: ['Pressupost rebutjat', 'Presupuesto rechazado', 'Quote declined', 'Devis refusé', 'Angebot abgelehnt', 'تم رفض العرض'],
    veureComanda: ['Comanda {0}', 'Pedido {0}', 'Order {0}', 'Commande {0}', 'Bestellung {0}', 'الطلب {0}'],
    ivaInclos: ['IVA inclòs', 'IVA incluido', 'VAT incl.', 'TVA incluse', 'inkl. MwSt.', 'شامل الضريبة'],
    // aprovacions
    aprovacions: ['Comandes per aprovar', 'Pedidos por aprobar', 'Orders to approve', 'Commandes à approuver', 'Freizugebende Bestellungen', 'طلبات بانتظار الموافقة'],
    lesMeves: ['Les meves comandes per aprovar', 'Mis pedidos por aprobar', 'My orders awaiting approval', 'Mes commandes à approuver', 'Meine Bestellungen zur Freigabe', 'طلباتي بانتظار الموافقة'],
    aprovTxt: [
      'Superen el límit que has posat a l’equip: no arriben al magatzem fins que les aprovis.',
      'Superan el límite que has puesto al equipo: no llegan al almacén hasta que los apruebes.',
      'They are above the limit you set for your team: they will not reach the warehouse until you approve them.',
      'Elles dépassent la limite fixée pour l’équipe : elles n’arrivent pas à l’entrepôt tant que vous ne les approuvez pas.',
      'Sie liegen über dem Limit Ihres Teams: Sie gehen erst ans Lager, wenn Sie sie freigeben.',
      'تتجاوز الحد الذي وضعته للفريق: لن تصل إلى المستودع حتى توافق عليها.',
    ],
    demanatPer: ['Demanada per {0}', 'Pedido por {0}', 'Ordered by {0}', 'Commandée par {0}', 'Bestellt von {0}', 'طلبه {0}'],
    aprovar: ['Aprovar', 'Aprobar', 'Approve', 'Approuver', 'Freigeben', 'وافق'],
    aprovada: ['Aprovada', 'Aprobado', 'Approved', 'Approuvée', 'Freigegeben', 'تمت الموافقة'],
    noAprovada: ['No aprovada', 'No aprobado', 'Not approved', 'Refusée', 'Abgelehnt', 'مرفوض'],
    nPerAprovar: ['Tens {0} comandes de l’equip per aprovar', 'Tienes {0} pedidos del equipo por aprobar', 'You have {0} team orders to approve', 'Vous avez {0} commandes de l’équipe à approuver', 'Sie haben {0} Teambestellungen freizugeben', 'لديك {0} طلبات من الفريق بانتظار موافقتك'],
    revisar: ['Revisar-les', 'Revisarlos', 'Review them', 'Les voir', 'Ansehen', 'راجعها'],
    // valoracions
    valorar: ['Valorar la comanda', 'Valorar el pedido', 'Rate this order', 'Noter la commande', 'Bestellung bewerten', 'قيّم الطلب'],
    laTeva: ['La teva valoració', 'Tu valoración', 'Your rating', 'Votre note', 'Ihre Bewertung', 'تقييمك'],
    canviar: ['Canviar', 'Cambiar', 'Change', 'Modifier', 'Ändern', 'غيّر'],
    estrelles: ['{0} de 5 estrelles', '{0} de 5 estrellas', '{0} out of 5 stars', '{0} sur 5 étoiles', '{0} von 5 Sternen', '{0} من 5 نجوم'],
    comentari: ['Comentari (opcional)', 'Comentario (opcional)', 'Comment (optional)', 'Commentaire (facultatif)', 'Kommentar (optional)', 'تعليق (اختياري)'],
    enviarVal: ['Enviar la valoració', 'Enviar la valoración', 'Send rating', 'Envoyer la note', 'Bewertung senden', 'أرسل التقييم'],
    triaEstrelles: ['Tria de 1 a 5 estrelles.', 'Elige de 1 a 5 estrellas.', 'Choose 1 to 5 stars.', 'Choisissez de 1 à 5 étoiles.', 'Wählen Sie 1 bis 5 Sterne.', 'اختر من 1 إلى 5 نجوم.'],
    gracies: ['Gràcies per la valoració!', '¡Gracias por tu valoración!', 'Thanks for your rating!', 'Merci pour votre note !', 'Danke für Ihre Bewertung!', 'شكرًا على تقييمك!'],
    comVa: ['Com ha anat la comanda {0}?', '¿Qué tal el pedido {0}?', 'How was order {0}?', 'Comment s’est passée la commande {0} ?', 'Wie war die Bestellung {0}?', 'كيف كان الطلب {0}؟'],
    comVaTxt: [
      'Ens ajuda a millorar. Només és un moment.',
      'Nos ayuda a mejorar. Solo es un momento.',
      'It helps us improve. It only takes a moment.',
      'Cela nous aide à nous améliorer. Ça ne prend qu’un instant.',
      'Das hilft uns, besser zu werden. Es dauert nur einen Moment.',
      'يساعدنا ذلك على التحسن. لن يستغرق سوى لحظة.',
    ],
    // equip
    equip: ['Equip de l’empresa', 'Equipo de la empresa', 'Company team', 'Équipe de l’entreprise', 'Firmenteam', 'فريق الشركة'],
    equipTxt: [
      'Convida companys perquè facin comandes, paguin factures o només consultin. Veuran les comandes, factures i pressupostos d’aquest compte.',
      'Invita a compañeros para que hagan pedidos, paguen facturas o solo consulten. Verán los pedidos, facturas y presupuestos de esta cuenta.',
      'Invite colleagues to place orders, pay invoices or just view. They will see this account’s orders, invoices and quotes.',
      'Invitez des collègues à passer des commandes, payer des factures ou simplement consulter. Ils verront les commandes, factures et devis de ce compte.',
      'Laden Sie Kollegen ein, um zu bestellen, Rechnungen zu bezahlen oder nur anzusehen. Sie sehen die Bestellungen, Rechnungen und Angebote dieses Kontos.',
      'ادعُ زملاءك لتقديم الطلبات أو دفع الفواتير أو العرض فقط. سيرون طلبات وفواتير وعروض هذا الحساب.',
    ],
    compras: ['Fer comandes', 'Hacer pedidos', 'Place orders', 'Passer des commandes', 'Bestellen', 'تقديم الطلبات'],
    pagos: ['Pagar factures', 'Pagar facturas', 'Pay invoices', 'Payer les factures', 'Rechnungen bezahlen', 'دفع الفواتير'],
    consulta: ['Només consultar', 'Solo consultar', 'View only', 'Consultation', 'Nur ansehen', 'عرض فقط'],
    titular: ['Titular', 'Titular', 'Account holder', 'Titulaire', 'Inhaber', 'صاحب الحساب'],
    convidat: ['Invitació enviada', 'Invitación enviada', 'Invitation sent', 'Invitation envoyée', 'Einladung gesendet', 'تم إرسال الدعوة'],
    actiu: ['Actiu', 'Activo', 'Active', 'Actif', 'Aktiv', 'نشط'],
    treure: ['Treure', 'Quitar', 'Remove', 'Retirer', 'Entfernen', 'إزالة'],
    permisDe: ['Permís de {0}', 'Permiso de {0}', 'Permission for {0}', 'Droit de {0}', 'Berechtigung für {0}', 'صلاحية {0}'],
    convidar: ['Convidar', 'Invitar', 'Invite', 'Inviter', 'Einladen', 'ادعُ'],
    correuCompany: ['Correu del company', 'Correo del compañero', 'Colleague’s email', 'E-mail du collègue', 'E-Mail des Kollegen', 'بريد الزميل'],
    permis: ['Permís', 'Permiso', 'Permission', 'Droit', 'Berechtigung', 'الصلاحية'],
    limit: ['Aprovar comandes de més de', 'Aprobar pedidos de más de', 'Approve orders over', 'Approuver les commandes de plus de', 'Bestellungen freigeben ab', 'الموافقة على الطلبات التي تتجاوز'],
    limitTxt: [
      'Les comandes de l’equip per sobre d’aquest import (IVA inclòs) esperen la teva aprovació. Deixa-ho a 0 perquè no calgui.',
      'Los pedidos del equipo por encima de este importe (IVA incluido) esperan tu aprobación. Déjalo en 0 para que no haga falta.',
      'Team orders above this amount (VAT incl.) wait for your approval. Leave it at 0 to turn it off.',
      'Les commandes de l’équipe au-delà de ce montant (TVA incluse) attendent votre accord. Laissez 0 pour désactiver.',
      'Teambestellungen über diesem Betrag (inkl. MwSt.) warten auf Ihre Freigabe. 0 schaltet es aus.',
      'تنتظر طلبات الفريق التي تتجاوز هذا المبلغ (شامل الضريبة) موافقتك. اتركه 0 لإيقاف ذلك.',
    ],
    desar: ['Desar', 'Guardar', 'Save', 'Enregistrer', 'Speichern', 'احفظ'],
    desat: ['Desat', 'Guardado', 'Saved', 'Enregistré', 'Gespeichert', 'تم الحفظ'],
    ets: [
      'Formes part del compte de {0} amb el permís «{1}». Veus les seves comandes, factures i pressupostos.',
      'Formas parte de la cuenta de {0} con el permiso «{1}». Ves sus pedidos, facturas y presupuestos.',
      'You are part of {0}’s account with the “{1}” permission. You see its orders, invoices and quotes.',
      'Vous faites partie du compte de {0} avec le droit « {1} ». Vous voyez ses commandes, factures et devis.',
      'Sie gehören zum Konto von {0} mit der Berechtigung „{1}“. Sie sehen dessen Bestellungen, Rechnungen und Angebote.',
      'أنت جزء من حساب {0} بصلاحية «{1}». ترى طلباته وفواتيره وعروضه.',
    ],
    sortir: ['Sortir de l’equip', 'Salir del equipo', 'Leave the team', 'Quitter l’équipe', 'Team verlassen', 'غادر الفريق'],
    invitacio: ['Invitació de {0}', 'Invitación de {0}', 'Invitation from {0}', 'Invitation de {0}', 'Einladung von {0}', 'دعوة من {0}'],
    invitacioTxt: [
      'Et convida al seu compte d’empresa amb el permís «{0}».',
      'Te invita a su cuenta de empresa con el permiso «{0}».',
      'They invite you to their business account with the “{0}” permission.',
      'Vous êtes invité sur son compte professionnel avec le droit « {0} ».',
      'Sie werden mit der Berechtigung „{0}“ zum Firmenkonto eingeladen.',
      'يدعوك إلى حساب شركته بصلاحية «{0}».',
    ],
    acceptarInv: ['Acceptar', 'Aceptar', 'Accept', 'Accepter', 'Annehmen', 'اقبل'],
    verificarPrimer: [
      'Primer confirma el teu correu (t’hem enviat un enllaç).',
      'Primero confirma tu correo (te hemos enviado un enlace).',
      'Confirm your email first (we sent you a link).',
      'Confirmez d’abord votre e-mail (nous vous avons envoyé un lien).',
      'Bestätigen Sie zuerst Ihre E-Mail (wir haben Ihnen einen Link geschickt).',
      'أكّد بريدك أولًا (أرسلنا إليك رابطًا).',
    ],
    errEquip: {
      email: ['Escriu un correu vàlid.', 'Escribe un correo válido.', 'Enter a valid email.', 'Saisissez un e-mail valide.', 'Geben Sie eine gültige E-Mail ein.', 'اكتب بريدًا صالحًا.'],
      yo: ['No et pots convidar a tu mateix.', 'No puedes invitarte a ti mismo.', 'You cannot invite yourself.', 'Vous ne pouvez pas vous inviter.', 'Sie können sich nicht selbst einladen.', 'لا يمكنك دعوة نفسك.'],
      otro: ['Aquest correu ja és d’un altre equip.', 'Este correo ya es de otro equipo.', 'This email already belongs to another team.', 'Cet e-mail appartient déjà à une autre équipe.', 'Diese E-Mail gehört schon zu einem anderen Team.', 'هذا البريد ينتمي إلى فريق آخر.'],
      titular: ['Aquest compte ja té el seu propi equip.', 'Esa cuenta ya tiene su propio equipo.', 'That account already has its own team.', 'Ce compte a déjà sa propre équipe.', 'Dieses Konto hat bereits ein eigenes Team.', 'لهذا الحساب فريقه الخاص.'],
      max: ['Màxim 10 persones per equip.', 'Máximo 10 personas por equipo.', 'Up to 10 people per team.', '10 personnes maximum par équipe.', 'Höchstens 10 Personen pro Team.', '10 أشخاص كحد أقصى لكل فريق.'],
    },
    senseCompres: [
      'El teu permís a l’equip no permet fer comandes. Demana-ho al titular del compte.',
      'Tu permiso en el equipo no permite hacer pedidos. Pídeselo al titular de la cuenta.',
      'Your team permission does not allow placing orders. Ask the account holder.',
      'Votre droit dans l’équipe ne permet pas de commander. Demandez au titulaire du compte.',
      'Ihre Teamberechtigung erlaubt keine Bestellungen. Fragen Sie den Kontoinhaber.',
      'صلاحيتك في الفريق لا تسمح بتقديم الطلبات. اطلب ذلك من صاحب الحساب.',
    ],
    sensePagar: [
      'El teu permís a l’equip no permet pagar factures.',
      'Tu permiso en el equipo no permite pagar facturas.',
      'Your team permission does not allow paying invoices.',
      'Votre droit dans l’équipe ne permet pas de payer les factures.',
      'Ihre Teamberechtigung erlaubt keine Zahlungen.',
      'صلاحيتك في الفريق لا تسمح بدفع الفواتير.',
    ],
    // campana
    novetats: ['Novetats', 'Novedades', 'What’s new', 'Nouveautés', 'Neuigkeiten', 'المستجدات'],
    nNovetats: ['Novetats ({0})', 'Novedades ({0})', 'What’s new ({0})', 'Nouveautés ({0})', 'Neuigkeiten ({0})', 'المستجدات ({0})'],
    capNovetat: ['No hi ha res nou des de la teva última visita.', 'No hay nada nuevo desde tu última visita.', 'Nothing new since your last visit.', 'Rien de nouveau depuis votre dernière visite.', 'Nichts Neues seit Ihrem letzten Besuch.', 'لا جديد منذ زيارتك الأخيرة.'],
    novaComanda: ['Nova comanda {0}', 'Nuevo pedido {0}', 'New order {0}', 'Nouvelle commande {0}', 'Neue Bestellung {0}', 'طلب جديد {0}'],
    comandaEstat: ['Comanda {0}: {1}', 'Pedido {0}: {1}', 'Order {0}: {1}', 'Commande {0} : {1}', 'Bestellung {0}: {1}', 'الطلب {0}: {1}'],
    novaFactura: ['Nova factura {0} · {1}', 'Nueva factura {0} · {1}', 'New invoice {0} · {1}', 'Nouvelle facture {0} · {1}', 'Neue Rechnung {0} · {1}', 'فاتورة جديدة {0} · {1}'],
    facturaPagada: ['Factura {0} pagada', 'Factura {0} pagada', 'Invoice {0} paid', 'Facture {0} payée', 'Rechnung {0} bezahlt', 'تم دفع الفاتورة {0}'],
    facturaVencuda: ['Factura {0} vençuda', 'Factura {0} vencida', 'Invoice {0} overdue', 'Facture {0} échue', 'Rechnung {0} überfällig', 'الفاتورة {0} متأخرة'],
    nouPres: ['Nou pressupost {0} · {1}', 'Nuevo presupuesto {0} · {1}', 'New quote {0} · {1}', 'Nouveau devis {0} · {1}', 'Neues Angebot {0} · {1}', 'عرض سعر جديد {0} · {1}'],
    presEstat: ['Pressupost {0}: {1}', 'Presupuesto {0}: {1}', 'Quote {0}: {1}', 'Devis {0} : {1}', 'Angebot {0}: {1}', 'عرض السعر {0}: {1}'],
    aprovEstat: ['Comanda {0}: {1}', 'Pedido {0}: {1}', 'Order {0}: {1}', 'Commande {0} : {1}', 'Bestellung {0}: {1}', 'الطلب {0}: {1}'],
    incEstat: ['Incidència {0}: {1}', 'Incidencia {0}: {1}', 'Issue {0}: {1}', 'Incident {0} : {1}', 'Problem {0}: {1}', 'المشكلة {0}: {1}'],
    tancarNov: ['Tancar', 'Cerrar', 'Close', 'Fermer', 'Schließen', 'إغلاق'],
    // zip
    zip: ['ZIP per a la gestoria', 'ZIP para la gestoría', 'ZIP for your accountant', 'ZIP pour le comptable', 'ZIP für den Steuerberater', 'ملف ZIP للمحاسب'],
    zipTxt: [
      'Totes les factures de l’any en PDF i un resum amb la base, l’IVA i el total (s’obre amb Excel).',
      'Todas las facturas del año en PDF y un resumen con la base, el IVA y el total (se abre con Excel).',
      'All the year’s invoices as PDF plus a summary with the net amount, VAT and total (opens in Excel).',
      'Toutes les factures de l’année en PDF et un récapitulatif HT, TVA et TTC (s’ouvre avec Excel).',
      'Alle Rechnungen des Jahres als PDF und eine Übersicht mit Netto, MwSt. und Gesamtbetrag (öffnet in Excel).',
      'كل فواتير السنة بصيغة PDF وملخص بالأساس والضريبة والإجمالي (يُفتح ببرنامج Excel).',
    ],
    any: ['Any', 'Año', 'Year', 'Année', 'Jahr', 'السنة'],
    descarregarZip: ['Descarregar el ZIP', 'Descargar el ZIP', 'Download ZIP', 'Télécharger le ZIP', 'ZIP herunterladen', 'نزّل ملف ZIP'],
    preparant: ['Preparant {0} factures…', 'Preparando {0} facturas…', 'Preparing {0} invoices…', 'Préparation de {0} factures…', '{0} Rechnungen werden vorbereitet…', 'جارٍ تجهيز {0} فواتير…'],
    zipFet: ['ZIP descarregat', 'ZIP descargado', 'ZIP downloaded', 'ZIP téléchargé', 'ZIP heruntergeladen', 'تم تنزيل ZIP'],
    zipNom: ['factures', 'facturas', 'invoices', 'factures', 'rechnungen', 'invoices'],
    csvCap: [
      'Factura;Data;Venciment;Estat;Base imposable;IVA;Total',
      'Factura;Fecha;Vencimiento;Estado;Base imponible;IVA;Total',
      'Invoice;Date;Due date;Status;Net amount;VAT;Total',
      'Facture;Date;Échéance;Statut;Montant HT;TVA;Total TTC',
      'Rechnung;Datum;Fällig;Status;Netto;MwSt.;Gesamt',
      'الفاتورة;التاريخ;الاستحقاق;الحالة;الأساس;الضريبة;الإجمالي',
    ],
    totalAny: ['Total {0}', 'Total {0}', 'Total {0}', 'Total {0}', 'Summe {0}', 'إجمالي {0}'],
    fPagada: ['Pagada', 'Pagada', 'Paid', 'Payée', 'Bezahlt', 'مدفوعة'],
    fPendent: ['Pendent', 'Pendiente', 'Pending', 'En attente', 'Offen', 'قيد الانتظار'],
    fVencuda: ['Vençuda', 'Vencida', 'Overdue', 'Échue', 'Überfällig', 'متأخرة'],
    errGen: ['No s’ha pogut fer. Torna-ho a provar.', 'No se ha podido hacer. Vuelve a intentarlo.', 'That didn’t work. Please try again.', 'Échec. Veuillez réessayer.', 'Das hat nicht geklappt. Bitte erneut versuchen.', 'تعذّر ذلك. حاول مرة أخرى.'],
  };
  var ESTAT_PRES = { pendiente: 'pendent', aceptado: 'acceptat', rechazado: 'rebutjat', caducado: 'caducat', aprobacion: 'perAprovar' };

  function li() { try { var l = localStorage.getItem('hx_lang') || 'ca'; return Math.max(0, LANGS.indexOf(l)); } catch (e) { return 0; } }
  function t(k) {
    var v = (TX[k] || [k])[li()] || TX[k][0];
    for (var i = 1; i < arguments.length; i++) v = v.split('{' + (i - 1) + '}').join(arguments[i]);
    return v;
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function eur(n) { return typeof window.hxFormatPrice === 'function' ? window.hxFormatPrice(n) : (Number(n) || 0).toFixed(2).replace('.', ',') + ' €'; }
  function dia(d) {
    if (!d) return '';
    var x = /^\d{4}-\d{2}-\d{2}$/.test(d) ? new Date(d + 'T12:00:00') : new Date(d);
    return isNaN(x) ? String(d) : x.toLocaleDateString(LOC[LANGS[li()]], { day: 'numeric', month: 'short', year: 'numeric' });
  }
  function toast(m, i) { if (typeof window.showToast === 'function') window.showToast(m, i || '✅'); }
  function api(p, o) { return window.hxApi(p, o); }
  function A() { return window.hxArea; }
  function estatComanda(s) { return A() && A().estat ? A().estat(s) : s; }
  function repintar() { if (A() && A().oberta()) A().ir(A().seccio(), true); }

  var P = { pres: null, eq: null, apr: null, val: null, inc: null, foto: undefined, obert: false, vistes: null, confirmar: null, valObert: null, valEst: 0, propis: {} };
  function rol() { return P.eq ? P.eq.rol : 'titular'; }
  function pot(acc) { var r = rol(); return r === 'titular' || (acc === 'pedir' && r === 'compras') || (acc === 'pagar' && r === 'pagos'); }

  /* ---------- càrrega ---------- */
  function carregar() {
    var punts = [
      ['/cuenta/presupuestos', function (d) { P.pres = d.presupuestos || []; }, function () { P.pres = P.pres || []; }],
      ['/cuenta/equipo', function (d) { P.eq = d; window.HX_EQUIP_ROL = d.rol; }, function () { P.eq = P.eq || { rol: 'titular', miembros: [], limite: 0 }; }],
      ['/cuenta/aprobaciones', function (d) { P.apr = d.pedidos || []; }, function () { P.apr = P.apr || []; }],
      ['/cuenta/valorar', function (d) { P.val = d.valoraciones || {}; }, function () { P.val = P.val || {}; }],
      ['/cuenta/incidencias', function (d) { P.inc = d.incidencias || []; }, function () { P.inc = P.inc || []; }],
      ['/cuenta/visto', function (d) { P.foto = d.foto; }, function () { P.foto = null; }],
    ];
    punts.forEach(function (x) {
      api(x[0]).then(x[1], x[2]).then(repintar);
    });
  }
  function oblidar() { P = { pres: null, eq: null, apr: null, val: null, inc: null, foto: undefined, obert: false, vistes: null, confirmar: null, valObert: null, valEst: 0, propis: {} }; window.HX_EQUIP_ROL = ''; }

  /* ---------- pressupostos (Comandes) ---------- */
  function xip(e) {
    var c = e === 'aceptado' ? 'ok' : e === 'rechazado' || e === 'caducado' ? 'ko' : 'curs';
    return '<span class="hxa-chip ' + c + '">' + esc(t(ESTAT_PRES[e] || 'pendent')) + '</span>';
  }
  function pressupostos() {
    var h = '<div role="group" class="hxa-card hxp-pres" aria-labelledby="hxpP"><div class="hxa-dcap"><h2 id="hxpP">' + esc(t('pressupostos')) + '</h2>' +
      '<button type="button" class="hxa-btn sec" data-acc="pressupost">✎ ' + esc(t('ferPres')) + '</button></div>';
    if (!P.pres) return h + '<p class="hxa-buit">…</p></div>';
    if (!P.pres.length) return h + '<p class="hxa-meta">' + esc(t('capPres')) + '</p></div>';
    h += '<ul class="hxa-llista">' + P.pres.map(function (p) {
      var items = p.items.map(function (it) { return it.name + ' ×' + it.qty; }).join(', ');
      var acc = '';
      if (p.estado === 'pendiente' && pot('pedir')) {
        acc = P.confirmar === p.num
          ? '<p class="hxp-conf" role="alert">' + esc(t('confirmar', p.num.replace(/^PRE-?/, 'PED-'), eur(p.total))) + '</p>' +
            '<div class="hxa-acc"><button type="button" class="hxa-btn" data-acc="p-acceptar" data-num="' + esc(p.num) + '">' + esc(t('siDemanar')) + '</button>' +
            '<button type="button" class="hxa-btn sec" data-acc="p-cancelar">' + esc(t('cancelar')) + '</button></div>'
          : '<div class="hxa-acc"><button type="button" class="hxa-btn" data-acc="p-confirmar" data-num="' + esc(p.num) + '">' + esc(t('acceptar')) + '</button>' +
            '<button type="button" class="hxa-btn sec" data-acc="p-rebutjar" data-num="' + esc(p.num) + '">' + esc(t('rebutjar')) + '</button></div>';
      } else if (p.pedido) acc = '<p class="hxa-meta">✓ ' + esc(t('veureComanda', p.pedido)) + '</p>';
      return '<li class="hxa-fila"><div class="hxa-fcap"><div><b class="hxa-num">' + esc(p.num) + '</b><small>' + esc(dia(p.fecha)) + ' · ' +
        esc(t(p.origen === 'erp' ? 'deNos' : 'deWeb')) + (p.estado === 'pendiente' ? ' · ' + esc(t('valid', dia(p.hasta))) : '') + '</small></div>' +
        '<div class="hxa-dreta">' + xip(p.estado) + '<b>' + esc(eur(p.total)) + '</b><small class="hxp-iva">' + esc(t('ivaInclos')) + '</small></div></div>' +
        '<p class="hxa-items">' + esc(items) + '</p>' + acc + '</li>';
    }).join('') + '</ul></div>';
    return h;
  }
  function acceptar(num) {
    var b = document.querySelector('[data-acc="p-acceptar"]');
    if (b) b.disabled = true;
    api('/cuenta/presupuestos/aceptar', { method: 'POST', body: { num: num } }).then(function (d) {
      P.pres = d.presupuestos || P.pres; P.confirmar = null;
      P.propis[num] = P.propis[d.pedido] = 1; // el que fa un mateix no surt a la campana
      toast(d.aprobacion ? t('esperaTitular', d.pedido) : t('comandaCreada', d.pedido), d.aprobacion ? '⏳' : '✅');
      if (d.aprobacion) api('/cuenta/aprobaciones').then(function (x) { P.apr = x.pedidos || []; repintar(); });
      if (A()) A().refrescar();
    }).catch(function (e) { P.confirmar = null; toast(e && e.message === 'permiso' ? t('senseCompres') : t('errGen'), '⚠️'); repintar(); });
  }
  function rebutjar(num) {
    api('/cuenta/presupuestos/rechazar', { method: 'POST', body: { num: num } }).then(function (d) {
      P.pres = d.presupuestos || P.pres; P.propis[num] = 1; toast(t('presRebutjat'), '✓'); repintar();
    }).catch(function () { toast(t('errGen'), '⚠️'); });
  }

  /* ---------- aprovacions ---------- */
  function aprovacions() {
    if (!P.apr || !P.apr.length) return '';
    var tit = rol() === 'titular';
    var pend = P.apr.filter(function (p) { return p.estado === 'pendiente'; });
    var llista = tit ? pend.concat(P.apr.filter(function (p) { return p.estado !== 'pendiente'; }).slice(0, 3)) : P.apr.slice(0, 10);
    if (!llista.length) return '';
    return '<div role="group" class="hxa-card hxp-aprov" aria-labelledby="hxpA"><h2 id="hxpA">' + esc(t(tit ? 'aprovacions' : 'lesMeves')) + '</h2>' +
      (tit && pend.length ? '<p class="hxa-meta">' + esc(t('aprovTxt')) + '</p>' : '') +
      '<ul class="hxa-llista">' + llista.map(function (p) {
        var e = p.estado === 'aprobado' ? 'ok' : p.estado === 'rechazado' ? 'ko' : 'curs';
        var txt = p.estado === 'aprobado' ? t('aprovada') : p.estado === 'rechazado' ? t('noAprovada') : t('perAprovar');
        return '<li class="hxa-fila"><div class="hxa-fcap"><div><b class="hxa-num">' + esc(p.num) + '</b><small>' + esc(dia(p.fecha)) +
          (tit ? ' · ' + esc(t('demanatPer', p.solicitante)) : '') + '</small></div>' +
          '<div class="hxa-dreta"><span class="hxa-chip ' + e + '">' + esc(txt) + '</span><b>' + esc(eur(p.total)) + '</b></div></div>' +
          '<p class="hxa-items">' + esc(p.items.map(function (it) { return it.name + ' ×' + it.qty; }).join(', ')) + '</p>' +
          (tit && p.estado === 'pendiente' ? '<div class="hxa-acc"><button type="button" class="hxa-btn" data-acc="p-aprovar" data-num="' + esc(p.num) + '">' + esc(t('aprovar')) + '</button>' +
            '<button type="button" class="hxa-btn sec" data-acc="p-denegar" data-num="' + esc(p.num) + '">' + esc(t('rebutjar')) + '</button></div>' : '') + '</li>';
      }).join('') + '</ul></div>';
  }
  function resoldre(num, si) {
    [].forEach.call(document.querySelectorAll('[data-acc="p-aprovar"],[data-acc="p-denegar"]'), function (b) { b.disabled = true; });
    api('/cuenta/aprobaciones/resolver', { method: 'POST', body: { num: num, aprobar: si } }).then(function (d) {
      P.apr = d.pedidos || P.apr; P.propis[num] = 1;
      var x0 = P.apr.filter(function (x) { return x.num === num; })[0];
      if (x0 && x0.origen) P.propis[x0.origen] = 1;
      toast(si ? t('aprovada') : t('noAprovada'), si ? '✅' : '✓');
      api('/cuenta/presupuestos').then(function (x) { P.pres = x.presupuestos || P.pres; repintar(); });
      if (A()) A().refrescar();
      repintar();
    }).catch(function () { toast(t('errGen'), '⚠️'); repintar(); });
  }

  /* ---------- valoracions ---------- */
  function estrelles(n) { return '<span class="hxp-est" role="img" aria-label="' + esc(t('estrelles', n)) + '">' + '★★★★★'.slice(0, n) + '<i>' + '★★★★★'.slice(n) + '</i></span>'; }
  function valoracio(o) {
    if (o.status !== 'Entregada' || !P.val) return '';
    var v = P.val[o.invoiceNum], num = esc(o.invoiceNum);
    if (P.valObert === o.invoiceNum) {
      var e = P.valEst || (v && v.estrellas) || 0;
      return '<form class="hxp-valf" data-val="' + num + '" novalidate><fieldset><legend>' + esc(t('valorar')) + '</legend><div class="hxp-estrelles">' +
        [1, 2, 3, 4, 5].map(function (i) {
          return '<label><input type="radio" name="hxpEst" value="' + i + '"' + (i === e ? ' checked' : '') + '><span aria-hidden="true">' + (i <= e ? '★' : '☆') + '</span><span class="hxa-sr">' + esc(t('estrelles', i)) + '</span></label>';
        }).join('') + '</div></fieldset>' +
        '<label for="hxpCom">' + esc(t('comentari')) + '</label><textarea id="hxpCom" maxlength="500" rows="2">' + esc(v ? v.comentario : '') + '</textarea>' +
        '<p class="hxa-err" id="hxpValErr" role="alert"></p><div class="hxa-acc"><button type="submit" class="hxa-btn">' + esc(t('enviarVal')) + '</button>' +
        '<button type="button" class="hxa-btn sec" data-acc="p-valtancar">' + esc(t('cancelar')) + '</button></div></form>';
    }
    if (v) return '<p class="hxp-valfeta">' + esc(t('laTeva')) + ': ' + estrelles(v.estrellas) + (v.comentario ? ' <q>' + esc(v.comentario) + '</q>' : '') +
      (pot('pedir') ? ' <button type="button" class="hxa-link" data-acc="p-valobrir" data-num="' + num + '">' + esc(t('canviar')) + '</button>' : '') + '</p>';
    return pot('pedir') ? '<button type="button" class="hxa-btn sec hxp-valbtn" data-acc="p-valobrir" data-num="' + num + '">☆ ' + esc(t('valorar')) + '</button>' : '';
  }
  function enviarValoracio(f) {
    var num = f.getAttribute('data-val'), r = f.querySelector('input[name="hxpEst"]:checked'), err = document.getElementById('hxpValErr');
    if (!r) { if (err) err.textContent = t('triaEstrelles'); return; }
    var est = +r.value, com = (document.getElementById('hxpCom') || {}).value || '';
    api('/cuenta/valorar', { method: 'POST', body: { num: num, estrellas: est, comentario: com } }).then(function () {
      P.val[num] = { estrellas: est, comentario: com }; P.valObert = null; P.valEst = 0;
      toast(t('gracies'), '⭐'); repintar();
    }).catch(function () { if (err) err.textContent = t('errGen'); });
  }

  /* ---------- equip (Les meves dades) ---------- */
  function opcionsRol(actual) {
    return ['compras', 'pagos', 'consulta'].map(function (r) { return '<option value="' + r + '"' + (r === actual ? ' selected' : '') + '>' + esc(t(r)) + '</option>'; }).join('');
  }
  function invitacio() {
    var inv = P.eq && P.eq.invitacion;
    if (!inv) return '';
    var ok = !window.HX_PROFILE || window.HX_PROFILE.emailOk !== false;
    return '<div role="group" class="hxa-card hxp-inv" aria-labelledby="hxpI"><h2 id="hxpI">' + esc(t('invitacio', inv.empresa)) + '</h2>' +
      '<p class="hxa-meta">' + esc(t('invitacioTxt', t(inv.rol))) + '</p>' + (ok ? '' : '<p class="hxa-err">' + esc(t('verificarPrimer')) + '</p>') +
      '<div class="hxa-acc"><button type="button" class="hxa-btn" data-acc="p-unirse"' + (ok ? '' : ' disabled') + '>' + esc(t('acceptarInv')) + '</button>' +
      '<button type="button" class="hxa-btn sec" data-acc="p-noUnirse">' + esc(t('rebutjar')) + '</button></div></div>';
  }
  function equip() {
    if (!P.eq) return '';
    var h = invitacio();
    if (P.eq.titular) {
      return h + '<div role="group" class="hxa-card hxp-equip" aria-labelledby="hxpE"><h2 id="hxpE">' + esc(t('equip')) + '</h2>' +
        '<p class="hxa-meta">' + esc(t('ets', P.eq.empresa || P.eq.titular, t(P.eq.rol))) + '</p>' +
        '<div class="hxa-acc"><button type="button" class="hxa-btn sec" data-acc="p-sortir">' + esc(t('sortir')) + '</button></div></div>';
    }
    h += '<div role="group" class="hxa-card hxp-equip" aria-labelledby="hxpE"><h2 id="hxpE">' + esc(t('equip')) + '</h2><p class="hxa-meta">' + esc(t('equipTxt')) + '</p>';
    if (P.eq.miembros.length) h += '<ul class="hxp-membres">' + P.eq.miembros.map(function (m) {
      var id = 'hxpR' + m.email.replace(/[^a-z0-9]/gi, '');
      return '<li><div><b>' + esc(m.nombre || m.email) + '</b><small>' + esc(m.nombre ? m.email : '') + '</small>' +
        '<span class="hxa-chip ' + (m.estado === 'activo' ? 'ok' : 'curs') + '">' + esc(t(m.estado === 'activo' ? 'actiu' : 'convidat')) + '</span></div>' +
        '<div class="hxp-mrol"><label class="hxa-sr" for="' + id + '">' + esc(t('permisDe', m.email)) + '</label><select id="' + id + '" data-eqrol="' + esc(m.email) + '">' + opcionsRol(m.rol) + '</select>' +
        '<button type="button" class="hxa-btn sec" data-acc="p-treure" data-num="' + esc(m.email) + '" aria-label="' + esc(t('treure') + ' ' + m.email) + '">' + esc(t('treure')) + '</button></div></li>';
    }).join('') + '</ul>';
    h += '<form class="hxa-form hxp-convidar" id="hxpConvidar" novalidate><div><label for="hxpCE">' + esc(t('correuCompany')) + '</label>' +
      '<input id="hxpCE" type="email" autocomplete="off" maxlength="160" required></div>' +
      '<div><label for="hxpCR">' + esc(t('permis')) + '</label><select id="hxpCR">' + opcionsRol('compras') + '</select></div>' +
      '<button type="submit" class="hxa-btn">' + esc(t('convidar')) + '</button><p class="hxa-err" id="hxpCErr" role="alert"></p></form>';
    h += '<form class="hxa-form hxp-limit" id="hxpLimit" novalidate><div><label for="hxpL">' + esc(t('limit')) + '</label>' +
      '<input id="hxpL" type="number" min="0" step="1" inputmode="decimal" value="' + esc(P.eq.limite || 0) + '"></div>' +
      '<button type="submit" class="hxa-btn">' + esc(t('desar')) + '</button><p class="hxa-meta">' + esc(t('limitTxt')) + '</p></form></div>';
    return h;
  }
  function equipApi(ruta, cos, ok) {
    return api('/cuenta/equipo' + ruta, { method: 'POST', body: cos || {} }).then(function (d) {
      P.eq = d; window.HX_EQUIP_ROL = d.rol; if (ok) toast(ok, '✓'); repintar();
      return d;
    });
  }

  /* ---------- avisos a Inici ---------- */
  function avisInici(comandes) {
    var h = invitacio();
    var pend = (P.apr || []).filter(function (p) { return p.estado === 'pendiente'; }).length;
    if (pend && rol() === 'titular') h += '<div role="group" class="hxa-card hxp-avis" aria-labelledby="hxpAv"><h2 id="hxpAv">⏳ ' + esc(t('nPerAprovar', pend)) + '</h2>' +
      '<button type="button" class="hxa-btn" data-sec="comandes">' + esc(t('revisar')) + '</button></div>';
    // l'última comanda entregada (dels últims 60 dies) que encara no s'ha valorat
    if (P.val && pot('pedir')) {
      var lim = Date.now() - 60 * 864e5;
      var o = (comandes || []).filter(function (x) { return x.status === 'Entregada' && !P.val[x.invoiceNum] && new Date(x.date).getTime() > lim; })[0];
      if (o) h += '<div role="group" class="hxa-card hxp-avis" aria-labelledby="hxpCv"><h2 id="hxpCv">⭐ ' + esc(t('comVa', o.invoiceNum)) + '</h2><p class="hxa-meta">' + esc(t('comVaTxt')) + '</p>' +
        '<button type="button" class="hxa-btn" data-acc="p-valinici" data-num="' + esc(o.invoiceNum) + '">' + esc(t('valorar')) + '</button></div>';
    }
    return h ? '<div class="hxp-avisos">' + h + '</div>' : '';
  }

  /* ---------- campana de novetats ---------- */
  function foto(d) {
    var f = { p: {}, f: {}, q: {}, a: {}, i: {} };
    (d.comandes || []).forEach(function (o) { f.p[o.invoiceNum] = o.status; });
    (d.factures || []).forEach(function (x) { f.f[x.num] = x.estado; });
    (P.pres || []).forEach(function (x) { f.q[x.num] = x.estado; });
    (P.apr || []).forEach(function (x) { f.a[x.num] = x.estado; });
    (P.inc || []).forEach(function (x) { f.i[x.ref] = x.estado; });
    return f;
  }
  function llestes() { var d = A() ? A().dades() : {}; return d.comandes && d.factures && P.pres && P.apr && P.inc && P.foto !== undefined ? d : null; }
  function novetats() {
    var d = llestes();
    if (!d) return [];
    var ara = foto(d);
    if (P.foto === null) { P.foto = ara; desarFoto(ara); return []; } // primera visita: no tot és «nou»
    var v = P.foto, n = [], pr = P.propis;
    (d.comandes || []).forEach(function (o) {
      if (pr[o.invoiceNum]) return;
      var abans = v.p[o.invoiceNum];
      if (abans === undefined) n.push({ i: '📦', txt: t('novaComanda', o.invoiceNum), sec: 'comandes' });
      else if (abans !== o.status) n.push({ i: o.status === 'Entregada' ? '✅' : '🚚', txt: t('comandaEstat', o.invoiceNum, estatComanda(o.status)), sec: 'comandes' });
    });
    (d.factures || []).forEach(function (x) {
      var abans = v.f[x.num];
      if (abans === undefined) n.push({ i: '🧾', txt: t('novaFactura', x.num, eur(x.total)), sec: 'factures' });
      else if (abans !== x.estado && x.estado === 'pagada') n.push({ i: '✅', txt: t('facturaPagada', x.num), sec: 'factures' });
      else if (abans !== x.estado && x.estado === 'vencida') n.push({ i: '⚠️', txt: t('facturaVencuda', x.num), sec: 'factures' });
    });
    (P.pres || []).forEach(function (x) {
      if (pr[x.num]) return;
      var abans = v.q[x.num];
      if (abans === undefined && x.origen === 'erp') n.push({ i: '📝', txt: t('nouPres', x.num, eur(x.total)), sec: 'comandes' });
      else if (abans !== undefined && abans !== x.estado) n.push({ i: '📝', txt: t('presEstat', x.num, t(ESTAT_PRES[x.estado] || 'pendent')), sec: 'comandes' });
    });
    (P.apr || []).forEach(function (x) {
      if (pr[x.num]) return;
      var abans = v.a[x.num];
      if (abans === undefined && x.estado === 'pendiente' && rol() === 'titular') n.push({ i: '⏳', txt: t('aprovEstat', x.num, t('perAprovar')), sec: 'comandes' });
      else if (abans !== undefined && abans !== x.estado) n.push({ i: x.estado === 'aprobado' ? '✅' : '✖', txt: t('aprovEstat', x.num, t(x.estado === 'aprobado' ? 'aprovada' : 'noAprovada')), sec: 'comandes' });
    });
    (P.inc || []).forEach(function (x) {
      var abans = v.i[x.ref];
      if (abans !== undefined && abans !== x.estado) n.push({ i: '🛠', txt: t('incEstat', x.ref, x.estado), sec: 'ajuda' });
    });
    return n;
  }
  function desarFoto(f) { api('/cuenta/visto', { method: 'POST', body: { foto: f } }).catch(function () { /* es tornarà a provar */ }); }
  // Botó de la campana (a la barra lateral i a la capçalera del mòbil). area-cliente.js crida pintarCampana() a cada pintada.
  function campana() {
    return '<button type="button" class="hxp-campana" data-acc="p-campana" aria-expanded="false" aria-controls="hxpNov" aria-label="' + esc(t('novetats')) + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg><em hidden></em></button>';
  }
  function pintarCampana() {
    var n = P.obert ? 0 : novetats().length;
    [].forEach.call(document.querySelectorAll('#hxArea .hxp-campana'), function (b) {
      var em = b.querySelector('em');
      em.hidden = !n; em.textContent = n || '';
      b.setAttribute('aria-label', n ? t('nNovetats', n) : t('novetats'));
      b.setAttribute('aria-expanded', String(!!P.obert));
    });
  }
  function panell() {
    if (!P.obert) return '';
    var l = P.vistes || [];
    return '<section class="hxp-nov" id="hxpNov" aria-labelledby="hxpNT"><div class="hxa-dcap"><h2 id="hxpNT">🔔 ' + esc(t('novetats')) + '</h2>' +
      '<button type="button" class="hxa-btn sec" data-acc="p-campana">' + esc(t('tancarNov')) + '</button></div>' +
      (l.length ? '<ul>' + l.map(function (x) { return '<li><button type="button" class="hxp-novbtn" data-acc="p-anar" data-num="' + x.sec + '"><span aria-hidden="true">' + x.i + '</span>' + esc(x.txt) + '</button></li>'; }).join('') + '</ul>'
        : '<p class="hxa-meta">' + esc(t('capNovetat')) + '</p>') + '</section>';
  }
  function obrirCampana() {
    if (P.obert) { P.obert = false; P.vistes = null; repintar(); return; }
    P.vistes = novetats();
    P.obert = true;
    var d = llestes();
    if (d) { P.foto = foto(d); desarFoto(P.foto); }
    repintar();
    var s = document.getElementById('hxpNov'); if (s) { s.setAttribute('tabindex', '-1'); s.focus(); }
  }

  /* ---------- ZIP per a la gestoria (Factures) ---------- */
  var ZIP_ANY = '';
  function anys(fs) { var m = {}; (fs || []).forEach(function (f) { m[String(f.fecha).slice(0, 4)] = 1; }); return Object.keys(m).sort().reverse(); }
  function zipBarra(fs) {
    var a = anys(fs);
    if (!a.length) return '';
    if (a.indexOf(ZIP_ANY) < 0) ZIP_ANY = a[0];
    return '<div role="group" class="hxa-card hxp-zip" aria-labelledby="hxpZ"><h2 id="hxpZ">🗂 ' + esc(t('zip')) + '</h2><p class="hxa-meta">' + esc(t('zipTxt')) + '</p>' +
      '<div class="hxa-acc"><label class="hxa-sr" for="hxpZipAny">' + esc(t('any')) + '</label><select id="hxpZipAny">' +
      a.map(function (x) { return '<option' + (x === ZIP_ANY ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select>' +
      '<button type="button" class="hxa-btn sec" data-acc="p-zip">⬇ ' + esc(t('descarregarZip')) + '</button></div></div>';
  }
  var zipPromesa = null;
  function ambZip() {
    if (window.JSZip) return Promise.resolve();
    if (!zipPromesa) zipPromesa = new Promise(function (ok, ko) {
      var s = document.createElement('script');
      s.src = 'vendor/jszip.min.js'; s.async = true; s.onload = ok; s.onerror = function () { zipPromesa = null; ko(new Error('jszip')); };
      document.head.appendChild(s);
    });
    return zipPromesa;
  }
  function num2(n) { return (Math.round((+n || 0) * 100) / 100).toFixed(2).replace('.', ','); }
  function ferZip(fs) {
    var any = ZIP_ANY, llista = (fs || []).filter(function (f) { return String(f.fecha).slice(0, 4) === any; });
    if (!llista.length || !window.hxMisFacturas) return;
    toast(t('preparant', llista.length), '🗂');
    var pdfLlest = new Promise(function (ok) { if (!window.hxEsperaPdf || !window.hxEsperaPdf(ok)) ok(); });
    Promise.all([ambZip(), pdfLlest]).then(function () {
      var zip = new window.JSZip(), carpeta = zip.folder(t('zipNom') + '_' + any);
      var est = { pagada: 'fPagada', vencida: 'fVencuda', pendiente: 'fPendent' };
      var files = [t('csvCap')], tb = 0, ti = 0, tt = 0;
      llista.forEach(function (f) {
        var doc = null;
        window.HXPDF_SENSE_DESAR = true;
        try { doc = window.hxAmbIdiomaDocs ? window.hxAmbIdiomaDocs(function () { return window.hxMisFacturas.pdf(f); }) : window.hxMisFacturas.pdf(f); } catch (e) { console.warn('PDF de la factura', f.num, e); } finally { window.HXPDF_SENSE_DESAR = false; }
        if (doc) carpeta.file(typeof window.hxNomPdf === 'function' ? window.hxNomPdf('factura', f.num) : 'Factura_' + f.num + '.pdf', doc.output('arraybuffer'));
        files.push([f.num, f.fecha, f.venc || '', t(est[f.estado] || 'fPendent'), num2(f.base), num2(f.cuota), num2(f.total)].join(';'));
        tb += +f.base || 0; ti += +f.cuota || 0; tt += +f.total || 0;
      });
      files.push([t('totalAny', any), '', '', '', num2(tb), num2(ti), num2(tt)].join(';'));
      carpeta.file(t('zipNom') + '_' + any + '.csv', '﻿' + files.join('\r\n'));
      return zip.generateAsync({ type: 'blob' });
    }).then(function (blob) {
      if (!blob) return;
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'HIGIENEX_' + t('zipNom') + '_' + any + '.zip';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      toast(t('zipFet'), '✅');
    }).catch(function (e) { console.warn('ZIP', e); toast(t('errGen'), '⚠️'); });
  }

  /* ---------- accions ---------- */
  function accio(a, num) {
    if (a === 'p-confirmar') { P.confirmar = num; repintar(); return; }
    if (a === 'p-cancelar') { P.confirmar = null; repintar(); return; }
    if (a === 'p-acceptar') { acceptar(num); return; }
    if (a === 'p-rebutjar') { rebutjar(num); return; }
    if (a === 'p-aprovar') { resoldre(num, true); return; }
    if (a === 'p-denegar') { resoldre(num, false); return; }
    if (a === 'p-valobrir') { P.valObert = num; P.valEst = 0; repintar(); var r = document.querySelector('.hxp-valf input'); if (r) r.focus(); return; }
    if (a === 'p-valinici') { P.valObert = num; P.valEst = 0; if (A()) A().ir('comandes'); var f = document.querySelector('.hxp-valf'); if (f) { f.scrollIntoView({ block: 'center' }); f.querySelector('input').focus(); } return; }
    if (a === 'p-valtancar') { P.valObert = null; repintar(); return; }
    if (a === 'p-unirse') { equipApi('/unirse', {}).then(function () { if (A()) A().refrescar(); carregar(); }).catch(function (e) { toast(e && e.message === 'verificar' ? t('verificarPrimer') : t('errGen'), '⚠️'); }); return; }
    if (a === 'p-noUnirse') { equipApi('/rechazar', {}).catch(function () { toast(t('errGen'), '⚠️'); }); return; }
    if (a === 'p-sortir') { equipApi('/quitar', { email: (window.HX_USER || {}).email }).then(function () { if (A()) A().refrescar(); carregar(); }).catch(function () { toast(t('errGen'), '⚠️'); }); return; }
    if (a === 'p-treure') { equipApi('/quitar', { email: num }).catch(function () { toast(t('errGen'), '⚠️'); }); return; }
    if (a === 'p-campana') { obrirCampana(); return; }
    if (a === 'p-anar') { P.obert = false; P.vistes = null; if (A()) A().ir(num); return; }
    if (a === 'p-zip') { ferZip(A() ? A().dades().factures : []); return; }
  }
  function canvi(e) {
    var el = e.target;
    if (el.id === 'hxpZipAny') { ZIP_ANY = el.value; return true; }
    if (el.name === 'hxpEst') { P.valEst = +el.value; var labs = el.closest('.hxp-estrelles').querySelectorAll('span[aria-hidden]'); [].forEach.call(labs, function (s, i) { s.textContent = i < P.valEst ? '★' : '☆'; }); return true; }
    if (el.getAttribute && el.getAttribute('data-eqrol')) { equipApi('/rol', { email: el.getAttribute('data-eqrol'), rol: el.value }, t('desat')).catch(function () { toast(t('errGen'), '⚠️'); }); return true; }
    return false;
  }
  function enviar(e) {
    var f = e.target;
    if (f.classList.contains('hxp-valf')) { e.preventDefault(); enviarValoracio(f); return true; }
    if (f.id === 'hxpConvidar') {
      e.preventDefault();
      var em = document.getElementById('hxpCE'), err = document.getElementById('hxpCErr');
      equipApi('/invitar', { email: em.value.trim(), rol: document.getElementById('hxpCR').value }, t('convidat')).catch(function (x) {
        var k = x && x.message, m = TX.errEquip[k];
        if (err) err.textContent = m ? m[li()] : t('errGen');
      });
      return true;
    }
    if (f.id === 'hxpLimit') {
      e.preventDefault();
      equipApi('/limite', { limite: +(document.getElementById('hxpL').value || 0) }, t('desat')).catch(function () { toast(t('errGen'), '⚠️'); });
      return true;
    }
    return false;
  }

  window.hxAreaPlus = {
    t: t, carregar: carregar, oblidar: oblidar, pressupostos: pressupostos, aprovacions: aprovacions, valoracio: valoracio, equip: equip,
    avisInici: avisInici, campana: campana, pintarCampana: pintarCampana, panell: panell, zip: zipBarra, accio: accio, canvi: canvi, enviar: enviar,
    pot: pot, missatge: function (k) { return t(k); },
  };
})();
