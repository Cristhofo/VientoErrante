/**
 * LISTA DE ESPERA — VIENTO ERRANTE
 *
 * Son tres funciones. La primera se corre UNA sola vez; las otras dos,
 * cada vez que sale un lote.
 *
 *   1. crearListaDeEspera()  → la lista permanente, siempre abierta.
 *                              Es la que va en la página y la que acumula gente.
 *   2. abrirCuposDeLote()    → un formulario nuevo para UN lote concreto,
 *                              con su propia planilla. Edita las constantes
 *                              de arriba antes de correrla.
 *   3. cerrarCupos()         → cierra ese formulario cuando se llenan los cupos.
 *
 * CÓMO CORRERLAS
 *   script.google.com → Nuevo proyecto → pegar este archivo →
 *   elegir la función arriba → Ejecutar → ver "Registro de ejecución" (Ctrl+Enter).
 *
 * POR QUÉ DOS COSAS DISTINTAS
 *   La lista permanente es el activo: alguien llega a la página un martes
 *   cualquiera, se anota, y queda. Los cupos por lote son el evento: le avisas
 *   a los que ya están en la lista y confirmas quién se lleva botella.
 *   Sin la lista, cada aviso empieza de cero.
 */


// ═══════════════════════════════════════════════════════════════
// 1 · LA LISTA PERMANENTE — correr una sola vez
// ═══════════════════════════════════════════════════════════════

function crearListaDeEspera() {
  var form = FormApp.create('Lista de espera — Viento Errante');

  form.setDescription(
    'Hidromiel artesanal de Punta Arenas, todavía en desarrollo.\n\n' +
    'Cada lote es chico y se reparte gratis a cambio de una opinión honesta. ' +
    'Anótate acá y te aviso cuando salga el próximo — no hay que estar ' +
    'pendiente de Instagram ni pedir nada por mensaje.\n\n' +
    'Ojo: acá sí se pide un contacto, porque si no, no hay cómo avisarte. ' +
    'La ficha de cata, esa sí es anónima y va aparte.');

  form.setCollectEmail(false);
  form.setProgressBar(false);
  form.setAllowResponseEdits(false);
  form.setShowLinkToRespondAgain(false);
  form.setConfirmationMessage(
    'Listo, quedaste en la lista. Te escribo cuando salga el próximo lote. ' +
    'Mientras tanto, el proceso va en @vientoerrante.craft');

  try { form.setRequireLogin(false); } catch (e) {}

  form.addTextItem()
    .setTitle('¿Cómo te digo?')
    .setHelpText('Nombre o apodo, da lo mismo.')
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('¿Por dónde te aviso?')
    .setChoiceValues(['Instagram', 'WhatsApp', 'Correo'])
    .setRequired(true);

  form.addTextItem()
    .setTitle('Tu contacto')
    .setHelpText('Según lo que elegiste arriba: tu usuario de Instagram, ' +
                 'tu número de WhatsApp o tu correo.')
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('¿Dónde estás?')
    .setHelpText('Define a quién le toca primero: los lotes son chicos y ' +
                 'la entrega es en mano.')
    .setChoiceValues(['Punta Arenas', 'Puerto Natales',
                      'Otro punto de Magallanes', 'Otra región de Chile',
                      'Voy a estar de paso por la zona'])
    .setRequired(true);

  form.addTextItem()
    .setTitle('Si vas de paso, ¿cuándo?')
    .setHelpText('Solo si marcaste que estarás de paso. Fechas aproximadas.');

  form.addMultipleChoiceItem()
    .setTitle('¿Has tomado hidromiel antes?')
    .setHelpText('No hay respuesta mala. Sirve saber si el paladar viene ' +
                 'acostumbrado o llega en blanco.')
    .setChoiceValues(['Nunca', 'Una o dos veces', 'Varias veces',
                      'Sí, y hago la mía'])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('¿Catas con oficio?')
    .setHelpText('Sin pretensiones: es para saber a quién pedirle la ficha ' +
                 'técnica completa.')
    .setChoiceValues(['No, tomo nomás', 'Homebrewer', 'Cervecero o cervecera',
                      'Sommelier o enólogo', 'Bartender'])
    .showOtherOption(true)
    .setRequired(true);

  form.addCheckboxItem()
    .setTitle('¿Cuál te tinca más?')
    .setHelpText('Puedes marcar varias. Esto decide qué se produce después.')
    .setChoiceValues([
      'Punto Cero — la base, seca y ligera',
      'Sangre de la Patagonia — calafate, de guarda',
      'Cosecha Austral — frambuesa y paramela',
      'Hard Mate — yerba mate',
      'Lo que Venga — lo que dé el bosque',
      'Me da lo mismo, quiero probar lo que haya']);

  form.addParagraphTextItem()
    .setTitle('¿Algo que quieras decir?')
    .setHelpText('Opcional.');

  form.addCheckboxItem()
    .setTitle('Confirmación')
    .setChoiceValues(['Acepto que me contacten para avisarme de los lotes'])
    .setRequired(true);

  var planilla = SpreadsheetApp.create('Lista de espera — Viento Errante');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, planilla.getId());

  var salida =
    '\n════════════════════════════════════════════════\n' +
    'LISTA DE ESPERA CREADA\n\n' +
    'PARA COMPARTIR (esta va en index.html):\n  ' + form.getPublishedUrl() + '\n\n' +
    'PARA EDITARLA:\n  ' + form.getEditUrl() + '\n\n' +
    'LA LISTA (planilla):\n  ' + planilla.getUrl() + '\n' +
    '════════════════════════════════════════════════';
  Logger.log(salida);
  return salida;
}


// ═══════════════════════════════════════════════════════════════
// 2 · CUPOS DE UN LOTE — editar y correr cada vez que salga uno
// ═══════════════════════════════════════════════════════════════

// ↓↓↓ EDITA ESTAS TRES LÍNEAS ANTES DE CORRER ↓↓↓
var LOTE = 'Lote 7 — Punto Cero';
var BOTELLAS = 20;
var CIERRA = 'el domingo 17 de agosto';
// ↑↑↑ ────────────────────────────────────── ↑↑↑

function abrirCuposDeLote() {
  var form = FormApp.create('Cupos — ' + LOTE);

  form.setDescription(
    'Salieron ' + BOTELLAS + ' botellas del ' + LOTE + '.\n\n' +
    'Se reparten gratis a cambio de que llenes la ficha de cata después. ' +
    'Se cierra ' + CIERRA + ' o cuando se acaben, lo que pase primero.\n\n' +
    'Si ya estás en la lista de espera igual tienes que confirmar acá: ' +
    'así sé quién puede de verdad esta vez.');

  form.setCollectEmail(false);
  form.setAllowResponseEdits(false);
  form.setShowLinkToRespondAgain(false);
  form.setConfirmationMessage(
    'Anotado. Si alcanzaste cupo te escribo para coordinar la entrega. ' +
    'Si no, quedas primero en la fila del próximo.');

  try { form.setRequireLogin(false); } catch (e) {}

  form.addTextItem().setTitle('¿Cómo te digo?').setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('¿Por dónde te aviso?')
    .setChoiceValues(['Instagram', 'WhatsApp', 'Correo'])
    .setRequired(true);

  form.addTextItem().setTitle('Tu contacto').setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('¿Puedes retirar en Punta Arenas?')
    .setChoiceValues(['Sí, sin problema', 'Sí, pero coordinando día',
                      'No, necesitaría otra forma'])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('¿Te comprometes a llenar la ficha de cata después?')
    .setHelpText('Es todo lo que se pide a cambio. Toma dos minutos y es anónima.')
    .setChoiceValues(['Sí', 'No puedo asegurarlo'])
    .setRequired(true);

  var planilla = SpreadsheetApp.create('Cupos — ' + LOTE);
  form.setDestination(FormApp.DestinationType.SPREADSHEET, planilla.getId());

  var salida =
    '\n════════════════════════════════════════════════\n' +
    'CUPOS ABIERTOS: ' + LOTE + ' (' + BOTELLAS + ' botellas)\n\n' +
    'PARA COMPARTIR (Instagram, y en el bloque de cupos de index.html):\n  ' +
    form.getPublishedUrl() + '\n\n' +
    'PARA CERRARLO DESPUÉS, copia este ID en la función cerrarCupos():\n  ' +
    form.getId() + '\n\n' +
    'RESPUESTAS:\n  ' + planilla.getUrl() + '\n' +
    '════════════════════════════════════════════════';
  Logger.log(salida);
  return salida;
}


// ═══════════════════════════════════════════════════════════════
// 3 · CERRAR LOS CUPOS cuando se acaben las botellas
// ═══════════════════════════════════════════════════════════════

// ↓↓↓ PEGA ACÁ EL ID QUE TE DIO abrirCuposDeLote() ↓↓↓
var ID_DEL_FORMULARIO_A_CERRAR = '';
// ↑↑↑ ──────────────────────────────────────────── ↑↑↑

function cerrarCupos() {
  if (!ID_DEL_FORMULARIO_A_CERRAR) {
    throw new Error('Falta pegar el ID del formulario arriba, en ' +
                    'ID_DEL_FORMULARIO_A_CERRAR.');
  }
  var form = FormApp.openById(ID_DEL_FORMULARIO_A_CERRAR);
  form.setAcceptingResponses(false);
  form.setCustomClosedFormMessage(
    'Los cupos de este lote ya se llenaron. Anótate en la lista de espera y ' +
    'te aviso del próximo — el enlace está en viento-errante.vercel.app');
  var msg = 'Cerrado: ' + form.getTitle();
  Logger.log(msg);
  return msg;
}
