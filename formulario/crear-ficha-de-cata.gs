/**
 * FICHA DE CATA — VIENTO ERRANTE
 * Crea el formulario completo en tu cuenta de Google, con su planilla de
 * respuestas, en una sola corrida. No hay que escribir ninguna pregunta a mano.
 *
 * CÓMO USARLO
 *   1. Entra a https://script.google.com  →  "Nuevo proyecto".
 *   2. Borra todo lo que venga en el editor y pega este archivo completo.
 *   3. Arriba, elige la función "crearFichaDeCata" y aprieta "Ejecutar".
 *   4. La primera vez Google te pide permiso para crear formularios y
 *      planillas en TU cuenta. Acepta (es tu propia cuenta, nada sale de ahí).
 *   5. Cuando termine, abre "Registro de ejecución" (Ctrl+Enter): ahí quedan
 *      las tres direcciones — la del formulario para compartir, la de edición
 *      y la de la planilla con las respuestas.
 *   6. Pega la dirección del formulario en index.html, donde dice
 *      PEGAR_AQUI_LA_URL_DEL_FORMULARIO.
 *
 * SOBRE EL ANONIMATO
 *   No se pide correo ni se registra quién responde: setCollectEmail(false).
 *   La única forma de que alguien se identifique es que escriba su Instagram
 *   en la última pregunta, que es opcional y lo advierte.
 */

function crearFichaDeCata() {
  var form = FormApp.create('Ficha de cata — Viento Errante');

  form.setDescription(
    'Gracias por tomarte una. Esta hidromiel todavía está buscando su receta ' +
    'definitiva, así que lo que digas acá cambia el lote siguiente de verdad.\n\n' +
    'Es anónima: no se pide correo ni queda registro de quién responde. ' +
    'Sé lo más honesto posible — si estuvo mala, dilo. Eso sirve más que un elogio.\n\n' +
    'Toma unos 2 minutos. Al final hay una parte técnica opcional, por si catas ' +
    'con oficio.');

  form.setCollectEmail(false);
  form.setProgressBar(true);
  form.setAllowResponseEdits(false);
  form.setShowLinkToRespondAgain(true);
  form.setConfirmationMessage(
    'Listo. Gracias — esto se anota en el cuaderno y se usa. ' +
    'Si quieres probar el próximo lote, escríbeme a @vientoerrante.craft');

  // setRequireLogin solo existe en cuentas de Google Workspace
  try { form.setRequireLogin(false); } catch (e) {}

  // ─────────────────────────────────────────────────────────────
  // PARTE 1 — Para cualquiera
  // ─────────────────────────────────────────────────────────────

  form.addSectionHeaderItem()
    .setTitle('Lo básico')
    .setHelpText('Sin tecnicismos. Contesta lo que te salga.');

  form.addMultipleChoiceItem()
    .setTitle('¿Cuál probaste?')
    .setChoiceValues(['Punto Cero', 'Sangre de la Patagonia', 'Cosecha Austral',
                      'Hard Mate', 'No sé / no me fijé'])
    .setRequired(true);

  form.addTextItem()
    .setTitle('Número de lote')
    .setHelpText('Si viene anotado en la etiqueta. Si no, déjalo en blanco.');

  form.addDateItem()
    .setTitle('¿Qué día la tomaste?')
    .setHelpText('Aproximado está bien.');

  form.addMultipleChoiceItem()
    .setTitle('¿A qué temperatura la tomaste?')
    .setChoiceValues(['Bien fría, recién salida del refrigerador',
                      'Fresca', 'A temperatura ambiente', 'No me acuerdo'])
    .setRequired(true);

  form.addTextItem()
    .setTitle('En una palabra, ¿qué te pareció?');

  form.addScaleItem()
    .setTitle('¿Qué tan dulce te resultó?')
    .setBounds(1, 5)
    .setLabels('Nada dulce, seca', 'Muy dulce')
    .setRequired(true);

  form.addScaleItem()
    .setTitle('¿Cuánto se siente el alcohol?')
    .setBounds(1, 5)
    .setLabels('No se siente', 'Se siente mucho')
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('¿Cómo estaba la burbuja?')
    .setChoiceValues(['Sin gas, plana', 'Poco gas', 'Justa',
                      'Demasiado gas', 'No me fijé'])
    .setRequired(true);

  form.addScaleItem()
    .setTitle('En general, ¿cuánto te gustó?')
    .setBounds(1, 10)
    .setLabels('No me gustó nada', 'Me encantó')
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('¿Te tomarías otra?')
    .setChoiceValues(['Sí, ahora mismo', 'Sí, alguna vez',
                      'No', 'No sabría decir'])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('¿La comprarías si estuviera a la venta?')
    .setChoiceValues(['Sí', 'Tal vez', 'No'])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('¿Cuánto pagarías por una botella de 330 cc?')
    .setHelpText('Con total honestidad. Esta respuesta define el precio real.')
    .setChoiceValues(['No la compraría', 'Menos de $3.000', '$3.000 a $4.000',
                      '$4.000 a $5.000', 'Más de $5.000'])
    .setRequired(true);

  form.addCheckboxItem()
    .setTitle('¿Con qué te la tomarías?')
    .setChoiceValues(['Sola, sin comida', 'Un asado o cordero', 'Mariscos o pescado',
                      'Quesos', 'Algo picante', 'Un postre', 'De aperitivo'])
    .showOtherOption(true);

  form.addParagraphTextItem()
    .setTitle('¿Hubo algo que NO te gustó?')
    .setHelpText('Esta es la pregunta más útil de todo el formulario. ' +
                 'No te guardes nada.');

  form.addParagraphTextItem()
    .setTitle('¿Algo que te sorprendió para bien?');

  form.addParagraphTextItem()
    .setTitle('¿Cómo se la describirías a alguien que nunca ha tomado hidromiel?');

  // ─────────────────────────────────────────────────────────────
  // Puerta a la parte técnica
  // ─────────────────────────────────────────────────────────────

  form.addPageBreakItem()
    .setTitle('¿Seguimos?')
    .setHelpText('Lo esencial ya está contestado.');

  var puerta = form.addMultipleChoiceItem()
    .setTitle('¿Catas con oficio?')
    .setHelpText('La segunda parte tiene preguntas técnicas de aspecto, aroma, ' +
                 'boca y defectos. Toma unos 3 minutos más.')
    .setRequired(true);

  var paginaTecnica = form.addPageBreakItem()
    .setTitle('Cata técnica')
    .setHelpText('Usa la escala que te acomode; si algo no aplica, marca el punto medio.');

  puerta.setChoices([
    puerta.createChoice('Sí — sommelier, enólogo, cervecero, homebrewer o catador con experiencia',
                        FormApp.PageNavigationType.CONTINUE),
    puerta.createChoice('No — hasta acá llego, enviar',
                        FormApp.PageNavigationType.SUBMIT)
  ]);

  // ─────────────────────────────────────────────────────────────
  // PARTE 2 — Cata técnica
  // ─────────────────────────────────────────────────────────────

  form.addMultipleChoiceItem()
    .setTitle('¿Desde dónde catas?')
    .setChoiceValues(['Sommelier', 'Enólogo o enóloga', 'Cervecero o cervecera',
                      'Homebrewer', 'Bartender', 'Catador aficionado con experiencia'])
    .showOtherOption(true);

  form.addSectionHeaderItem().setTitle('Aspecto');

  form.addMultipleChoiceItem()
    .setTitle('Claridad')
    .setChoiceValues(['Turbia', 'Ligeramente velada', 'Brillante', 'Cristalina']);

  form.addMultipleChoiceItem()
    .setTitle('Color')
    .setChoiceValues(['Casi incolora', 'Pajizo pálido', 'Dorado', 'Ámbar', 'Cobrizo'])
    .showOtherOption(true);

  form.addScaleItem()
    .setTitle('Persistencia de la espuma')
    .setBounds(1, 5)
    .setLabels('Desaparece al toque', 'Persistente');

  form.addMultipleChoiceItem()
    .setTitle('Tamaño de la burbuja')
    .setChoiceValues(['Fina y cremosa', 'Media', 'Gruesa y gaseosa', 'Casi sin burbuja']);

  form.addSectionHeaderItem().setTitle('Aroma');

  form.addScaleItem()
    .setTitle('Intensidad aromática')
    .setBounds(1, 5)
    .setLabels('Muy tenue', 'Muy intensa');

  form.addCheckboxItem()
    .setTitle('¿Qué reconoces en nariz?')
    .setChoiceValues(['Flores', 'Miel cruda', 'Cera de abeja', 'Cítricos',
                      'Fruta blanca (manzana, pera)', 'Fruta roja', 'Fruta tropical',
                      'Herbal o mentolado', 'Especias', 'Levadura o masa de pan',
                      'Caramelo o miel cocida', 'Madera', 'Mineral'])
    .showOtherOption(true);

  form.addSectionHeaderItem().setTitle('Boca');

  form.addScaleItem().setTitle('Cuerpo')
    .setBounds(1, 5).setLabels('Muy ligero, aguado', 'Muy pesado, untuoso');

  form.addScaleItem().setTitle('Acidez')
    .setBounds(1, 5).setLabels('Plana', 'Muy ácida');

  form.addScaleItem().setTitle('Dulzor residual')
    .setBounds(1, 5).setLabels('Totalmente seca', 'Muy dulce');

  form.addScaleItem().setTitle('Amargor')
    .setBounds(1, 5).setLabels('Ninguno', 'Muy amarga');

  form.addScaleItem().setTitle('Astringencia o taninos')
    .setBounds(1, 5).setLabels('Ninguna', 'Muy astringente');

  form.addScaleItem().setTitle('Calor alcohólico')
    .setBounds(1, 5).setLabels('Imperceptible', 'Quema');

  form.addScaleItem().setTitle('Persistencia del final')
    .setBounds(1, 5).setLabels('Se corta enseguida', 'Muy largo');

  form.addSectionHeaderItem()
    .setTitle('Defectos')
    .setHelpText('Lo más valioso que puedes aportar. Marca solo lo que estés ' +
                 'seguro de haber detectado.');

  form.addCheckboxItem()
    .setTitle('¿Detectaste algún off-flavor?')
    .setChoiceValues([
      'Ninguno',
      'Acetaldehído — manzana verde, pintura fresca',
      'Diacetilo — mantequilla, caramelo masticable',
      'Fenoles — plástico, remedio, clavo de olor',
      'Azufre / H₂S — huevo podrido, fósforo quemado',
      'Solvente / fusel — acetona, esmalte',
      'Oxidación — cartón mojado, jerez',
      'Acético — vinagre',
      'Láctico — yogur, lácteo agrio',
      'Autólisis — levadura muerta, caldo de carne',
      'Metálico',
      'Astringencia excesiva'])
    .showOtherOption(true);

  form.addScaleItem()
    .setTitle('Intensidad del defecto, si hubo alguno')
    .setBounds(1, 5)
    .setLabels('Apenas se nota', 'Arruina la bebida');

  form.addSectionHeaderItem().setTitle('Juicio final');

  form.addScaleItem()
    .setTitle('Equilibrio general')
    .setBounds(1, 5)
    .setLabels('Desarmada', 'Muy equilibrada');

  form.addMultipleChoiceItem()
    .setTitle('¿Se nota que la miel nunca se calentó?')
    .setHelpText('El proceso es 100% en frío para conservar los aromas florales ' +
                 'de la miel. La pregunta es si eso se percibe en la copa.')
    .setChoiceValues(['Sí, claramente', 'Algo se nota',
                      'No lo noto', 'No sabría decir']);

  form.addScaleItem()
    .setTitle('Puntaje global')
    .setBounds(1, 10)
    .setLabels('Impresentable', 'Excelente')
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('¿Qué cambiarías en el próximo lote?')
    .setHelpText('Concreto si se puede: más seca, menos gas, más aroma, otra cosa.');

  form.addParagraphTextItem()
    .setTitle('¿A qué producto comercial te recuerda?')
    .setHelpText('Sirve para ubicarla en el mapa: sidra, vino blanco, cerveza de trigo, ' +
                 'kombucha, otro mead que conozcas.');

  form.addTextItem()
    .setTitle('Tu Instagram, si quieres que te avise del próximo lote')
    .setHelpText('Opcional. Ojo: si lo escribes, esta respuesta deja de ser anónima.');

  // ─────────────────────────────────────────────────────────────
  // Planilla de respuestas
  // ─────────────────────────────────────────────────────────────

  var planilla = SpreadsheetApp.create('Respuestas — Ficha de cata Viento Errante');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, planilla.getId());

  var salida =
    '\n════════════════════════════════════════════════\n' +
    'LISTO. Guarda estas tres direcciones:\n\n' +
    'PARA COMPARTIR (esta va en index.html):\n  ' + form.getPublishedUrl() + '\n\n' +
    'PARA EDITAR EL FORMULARIO:\n  ' + form.getEditUrl() + '\n\n' +
    'RESPUESTAS EN PLANILLA:\n  ' + planilla.getUrl() + '\n' +
    '════════════════════════════════════════════════';

  Logger.log(salida);
  return salida;
}
