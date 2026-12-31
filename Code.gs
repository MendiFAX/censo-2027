const catalog = [
  [
    "Género",
    "Femenino",
    "Masculino"
  ],
  [
    "Edad",
    "Niño",
    "Adolescente",
    "Adulto hace poco",
    "Adulto hace rato",
    "Canoso"
  ],
  [
    "Karaoke en una fiesta",
    "Pásame el micrófono",
    "Ni aunque me paguen"
  ],
  [
    "Pan de Pascua con fruta confitada",
    "Lo mejor del pan",
    "Las saco todas"
  ],
  [
    "Reírse en un momento serio",
    "Me aguanto como puedo",
    "Me da más risa todavía"
  ],
  [
    "Alarmas para despertar",
    "Con una basta",
    "Mínimo cinco"
  ],
  [
    "¿Qué civilización te interesa más?",
    "Imperio romano",
    "Antiguo Egipto"
  ],
  [
    "Celulares en la mesa",
    "Cada uno hace lo suyo",
    "¡Guarden los celulares!"
  ],
  [
    "Viajar con alguien que fotografía todo",
    "Tendremos lindos recuerdos",
    "¡Avanza de una vez!"
  ],
  [
    "Chocolate blanco",
    "Una maravilla",
    "Eso no es chocolate"
  ],
  [
    "Abrazos al saludar",
    "Siempre",
    "Con un hola basta"
  ],
  [
    "Concierto ideal",
    "Primera fila de pie",
    "Sentadito y cómodo"
  ],
  [
    "Aplaudir al aterrizar un avión",
    "¡Bravo, piloto!",
    "Qué vergüenza"
  ],
  [
    "Pizza con piña",
    "Una delicia",
    "Un crimen culinario"
  ],
  [
    "Audios de cinco minutos",
    "Los escucho completos",
    "Que me mande un resumen"
  ],
  [
    "Cumpleaños sin torta",
    "Da lo mismo",
    "No es cumpleaños"
  ],
  [
    "Ronquidos del compañero de pieza",
    "Lo despierto",
    "Me cambio de pieza"
  ],
  [
    "¿Qué forma de gobierno prefieres?",
    "República",
    "Monarquía constitucional"
  ],
  [
    "Pasar todo el 1 de enero en pijama",
    "Panorama perfecto",
    "Imposible"
  ],
  [
    "Invitaciones a última hora",
    "Me sumo feliz",
    "Soy el plan B"
  ],
  [
    "Fotos de comida antes de comer",
    "Primero la foto",
    "Primero el tenedor"
  ],
  [
    "Dejar ganar a los niños",
    "Que sean felices",
    "Que aprendan a perder"
  ],
  [
    "Música a todo volumen en el auto",
    "Que tiemblen los vidrios",
    "Que se pueda conversar"
  ],
  [
    "Bebida sin gas",
    "Igual me la tomo",
    "Directo al lavaplatos"
  ],
  [
    "Amistad con los ex",
    "Perfectamente posible",
    "Capítulo cerrado"
  ],
  [
    "Tropezarse en público",
    "Me río de mí mismo",
    "Miro el suelo como si fuera su culpa"
  ],
  [
    "¿Navidad o Año Nuevo?",
    "Equipo Navidad",
    "Equipo Año Nuevo"
  ],
  [
    "Comer en la cama",
    "Un placer",
    "Ni una miga"
  ],
  [
    "Vecinos conversadores",
    "Qué agradable",
    "Me escondo para no saludarlos"
  ],
  [
    "¿Qué momento histórico te gustaría presenciar?",
    "Caída del Muro de Berlín",
    "Llegada del hombre a la Luna"
  ],
  [
    "Dormir con calcetines",
    "Siempre",
    "Ni en invierno"
  ],
  [
    "Papas fritas del plato ajeno",
    "Las papas son de todos",
    "¡Pídete las tuyas!"
  ],
  [
    "Películas dobladas",
    "En español, por favor",
    "Idioma original siempre"
  ],
  [
    "¿Qué compañero de viaje no soportas?",
    "El que reclama por todo",
    "El que se demora para todo"
  ],
  [
    "Ropa nueva sin lavar",
    "Me la pongo altiro",
    "Directo a la lavadora"
  ],
  [
    "¿Quién es peor?",
    "Xi Jinping 🇨🇳",
    "Donald Trump 🇺🇸"
  ],
  [
    "Invitados que nunca se van",
    "Que siga la fiesta",
    "Empiezo a ordenar"
  ],
  [
    "Bordes de la pizza",
    "Me los como todos",
    "Los dejo"
  ],
  [
    "Tu canción favorita en repetición",
    "Hasta aburrirme",
    "Una vez es suficiente"
  ],
  [
    "Que se olviden de tu cumpleaños",
    "Imperdonable",
    "A cualquiera le pasa"
  ],
  [
    "Dormir con la televisión encendida",
    "Me ayuda a dormir",
    "Silencio absoluto"
  ],
  [
    "Que te regalen una taza",
    "Nunca sobran las tazas",
    "¡Otra taza más!"
  ],
  [
    "Préstamos de dinero entre amigos",
    "Para eso están los amigos",
    "Negocios y amistad no se mezclan"
  ],
  [
    "¿Qué música prefieres?",
    "Reguetón",
    "Rock"
  ],
  [
    "Visitas sin avisar",
    "Siempre bienvenidas",
    "Avísame antes"
  ],
  [
    "Un mosquito en la habitación",
    "No duermo hasta encontrarlo",
    "Me tapo entero y sobrevivo"
  ],
  [
    "Recalentar la comida de Año Nuevo el 1 de enero",
    "Mejor que la comida original",
    "Prefiero comida nueva"
  ]
];
// Ejecutar una vez en un proyecto vinculado a una hoja privada vacía.
function preparar(){
 const book=SpreadsheetApp.getActiveSpreadsheet();
 if(book.getSheetByName('Censo')) throw Error('La hoja Censo ya existe');
 book.insertSheet('Censo').appendRow(['Control',...catalog.map(q=>q[0])]);
 PropertiesService.getScriptProperties().setProperty('sheet',book.getId());
}
function doPost(e){
 const reply=ok=>ContentService.createTextOutput(JSON.stringify({ok})).setMimeType(ContentService.MimeType.JSON);
 const lock=LockService.getScriptLock();
 try{
  if(e.postData.length>2048)return reply(false);
  const {id,answers}=JSON.parse(e.postData.contents);
  if(typeof id!=='string'||!/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(id)||
   !Array.isArray(answers)||answers.length!==catalog.length||
   !answers.every((v,i)=>Number.isInteger(v)&&v>=0&&v<catalog[i].length-1))return reply(false);
  lock.waitLock(10000);
  const sheet=SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('sheet')).getSheetByName('Censo');
  if(!sheet.getRange(1,1,sheet.getLastRow(),1).createTextFinder(id).matchEntireCell(true).findNext()){
   sheet.appendRow([id,...answers.map((v,i)=>catalog[i][v+1])]);
   SpreadsheetApp.flush();
  }
  return reply(true);
 }catch(err){return reply(false)}
 finally{if(lock.hasLock())lock.releaseLock()}
}
