// Bildene på «Galleri»-siden, fordelt på tre seksjoner.
// Hvert bilde finnes i to størrelser i public/img/gallery/:
//   <navn>-600.jpg  (lite, til rutenettet)   <navn>-2000.jpg  (stort, når man klikker)
// [navn, bredde, høyde] = størrelsen på det lille bildet. Rekkefølgen her = rekkefølgen på siden.
// Legg til fotograf ved å skrive navnet i `credits` nederst.

const sections = [
  {
    key: 'stage',
    photos: [
      ['martinete-anahi1', 600, 400],
      ['tierra3-anahi', 533, 800],
      ['tablao-valparaiso', 600, 400],
      ['trondheim-1', 600, 304],
      ['trondheim-4', 600, 882],
      ['trondheim-2', 600, 318],
      ['trondheim-5', 600, 578],
      ['trondheim-mariana', 600, 560],
      ['show-chile6', 600, 900],
      ['seguiriya-tierra', 600, 400],
      ['tierra-anahi', 600, 400],
      ['show-chile17', 600, 400],
      ['sentralen-solo-1', 600, 334],
      ['sentralen-tablao', 600, 336],
      ['esperanza-sentralen', 600, 450],
      ['cenital-stage-tierra', 600, 450],
      ['martinete-anahi2', 600, 400],
      ['tierra4-anahi', 533, 800],
      ['anahi-and-lola', 600, 400],
      ['santiago-anahi', 600, 792],
      ['santiago-lola-1', 600, 470],
      ['tablao-conmusicos-chile', 600, 400],
      ['tablao-artesana-1', 600, 400],
      ['tablao-artesana-2', 600, 400],
      ['show-chile5', 600, 400],
      ['carla-and-anahi-tierra', 600, 400],
      ['show-chile3', 600, 400],
      ['feet', 600, 400],
      ['trondheim-3', 600, 326],
      ['tablao-valparaiso2', 600, 400],
      ['tierra2-anahi', 600, 400],
      ['sentralen-solo-2', 600, 290],
      ['valparaiso-2', 600, 1008],
      ['martinete-anahi3', 600, 400],
      ['valparaiso-4', 600, 458],
      ['valparaiso-2009', 540, 960],
      ['santiago-lola-2', 424, 640],
      ['valparaiso-genoveva', 600, 902],
      ['show-chile4', 600, 400],
      ['valparaiso-tablao', 600, 338],
      ['show-chile8', 600, 400],
      ['tarantos-tierra', 600, 400],
      ['tierra-stage', 600, 400],
      ['show-chile1', 600, 400],
      ['show-chile2', 600, 400],
      ['elritocompany-tierra', 600, 450],
      ['floreciendo-sentralen', 600, 400],
      ['show-artesana', 600, 400],
      ['gardenshow-artesanachile', 600, 400],
      ['advanced-studentschile', 600, 400],
      ['student-show-2008', 600, 388],
      ['musicos-floreciendo', 600, 400],
    ],
  },
  {
    key: 'teaching',
    photos: [
      ['classes-13', 600, 960],
      ['rehearsal-students-artesana', 495, 542],
      ['classes-2', 600, 412],
      ['classes-10', 529, 960],
      ['classes-15', 600, 806],
      ['classes-6', 600, 418],
      ['classes-4', 560, 960],
      ['classes-5', 596, 960],
      ['classes-1', 600, 398],
      ['private-class', 600, 600],
      ['teaching-chile', 600, 392],
      ['workshop-concha-jareno', 600, 450],
      ['rehearsal-garden-chile', 600, 600],
      ['students-choreo', 600, 400],
      ['students', 600, 400],
    ],
  },
  {
    key: 'backstage',
    photos: [
      ['makeup-ontour-tierra', 600, 800],
      ['with-mariana-1', 600, 800],
      ['rehersal-tierra', 600, 600],
      ['tierra-ontour', 600, 600],
      ['makeup-anahi', 600, 400],
      ['flamenca-anahi', 600, 800],
      ['rehersing-ontourtierra', 600, 800],
      ['behindfishingnet-tierratour1', 600, 800],
      ['contemplative-tierraontour', 600, 800],
      ['withraisaandcami-tierra', 600, 800],
      ['backstage-trondheim-mariana', 600, 450],
      ['backstage-trondheim-group', 600, 782],
      ['rehearsing-for-tierra', 600, 750],
      ['students-makeup', 600, 800],
      ['with-mariana-2', 600, 800],
      ['tablao', 600, 450],
      ['tablao-with-lolacontador', 600, 336],
    ],
  },
  {
    key: 'portraits',
    photos: [
      ['photoshoot-ximena-black', 600, 400],
      ['classic-anahi-ximena', 600, 900],
      ['artesanaschoolchile1', 600, 900],
      ['whitebackground-anahi-ximena', 600, 900],
      ['artesanaschoolchile2', 600, 900],
      ['photoshoot-ximena-black2', 600, 900],
      ['artesanaschoolchile3', 600, 900],
      ['funny', 600, 900],
      ['sala-artesana', 600, 400],
      ['artesanaschoolchile4', 600, 900],
      ['photoshoot-ximena', 600, 900],
    ],
  },
];

// Fotografer vi vet navnet på (vises i stort format)
const oscar = 'Óscar Rojas Solar';
const credits = {
  'classes-2': oscar, 'classes-4': oscar, 'classes-5': oscar, 'classes-6': oscar,
  'classes-10': oscar, 'classes-13': oscar, 'classes-15': oscar,
  'santiago-lola-1': 'Marcos Oyarzún', 'santiago-lola-2': 'Marcos Oyarzún',
};

// Bildetekster (fra filnavnene). Én tekst = lik på alle språk, ellers [engelsk, norsk, spansk].
const showChile = ['Show, Chile', 'Forestilling, Chile', 'Espectáculo, Chile'];
const photoshoot = ['Photoshoot', 'Fotoshoot', 'Sesión de fotos'];
const artesanaChile = ['Artesana school, Chile', 'Artesana-skolen, Chile', 'Escuela Artesana, Chile'];
const klass = ['Class', 'Dansetime', 'Clase'];
const captions = {
  'martinete-anahi1': 'Martinete', 'martinete-anahi2': 'Martinete', 'martinete-anahi3': 'Martinete',
  'tierra-anahi': 'Tierra', 'tierra2-anahi': 'Tierra', 'tierra3-anahi': 'Tierra', 'tierra4-anahi': 'Tierra',
  'tablao-valparaiso': 'Tablao, Valparaíso', 'tablao-valparaiso2': 'Tablao, Valparaíso',
  'show-chile1': showChile, 'show-chile2': showChile, 'show-chile3': showChile, 'show-chile4': showChile,
  'show-chile5': showChile, 'show-chile6': showChile, 'show-chile8': showChile, 'show-chile17': showChile,
  'seguiriya-tierra': 'Seguiriya – Tierra',
  'cenital-stage-tierra': ['Tierra – from above', 'Tierra – ovenfra', 'Tierra – vista cenital'],
  'anahi-and-lola': ['Anahí and Lola', 'Anahí og Lola', 'Anahí y Lola'],
  'tablao-conmusicos-chile': ['Tablao with musicians, Chile', 'Tablao med musikere, Chile', 'Tablao con músicos, Chile'],
  'carla-and-anahi-tierra': ['Carla and Anahí – Tierra', 'Carla og Anahí – Tierra', 'Carla y Anahí – Tierra'],
  'feet': ['Footwork', 'Fotarbeid', 'Zapateado'],
  'tarantos-tierra': 'Tarantos – Tierra',
  'elritocompany-tierra': 'El Rito Company – Tierra',
  'musicos-floreciendo': ['Musicians – Floreciendo', 'Musikere – Floreciendo', 'Músicos – Floreciendo'],
  'behindfishingnet-tierratour1': ['Behind the fishing net – Tierra on tour', 'Bak fiskegarnet – Tierra på turné', 'Tras la red de pesca – Tierra de gira'],
  'contemplative-tierraontour': ['Contemplative – Tierra on tour', 'Ettertenksom – Tierra på turné', 'Contemplativa – Tierra de gira'],

  'classes-1': klass, 'classes-2': klass, 'classes-4': klass, 'classes-5': klass,
  'classes-6': klass, 'classes-10': klass, 'classes-13': klass, 'classes-15': klass,
  'students-choreo': ['Student choreography', 'Elevkoreografi', 'Coreografía de alumnas'],
  'students': ['Students', 'Elever', 'Alumnas'],
  'advanced-studentschile': ['Advanced students, Chile', 'Viderekomne elever, Chile', 'Alumnas avanzadas, Chile'],
  'show-artesana': ['Artesana show', 'Artesana-forestilling', 'Muestra de Artesana'],
  'gardenshow-artesanachile': ['Garden show – Artesana, Chile', 'Hageforestilling – Artesana, Chile', 'Muestra en el jardín – Artesana, Chile'],
  'floreciendo-sentralen': 'Floreciendo – Sentralen',

  'makeup-ontour-tierra': ['Makeup – Tierra on tour', 'Sminke – Tierra på turné', 'Maquillaje – Tierra de gira'],
  'rehersal-tierra': ['Rehearsal – Tierra', 'Prøve – Tierra', 'Ensayo – Tierra'],
  'tierra-ontour': ['Tierra on tour', 'Tierra på turné', 'Tierra de gira'],
  'makeup-anahi': ['Makeup', 'Sminke', 'Maquillaje'],
  'flamenca-anahi': 'Flamenca',
  'rehersing-ontourtierra': ['Rehearsing – Tierra on tour', 'Prøve – Tierra på turné', 'Ensayo – Tierra de gira'],
  'withraisaandcami-tierra': ['With Raisa and Cami – Tierra', 'Med Raisa og Cami – Tierra', 'Con Raisa y Cami – Tierra'],
  'tablao': 'Tablao',
  'tablao-with-lolacontador': ['Tablao with Lola Contador', 'Tablao med Lola Contador', 'Tablao con Lola Contador'],

  'photoshoot-ximena': photoshoot, 'photoshoot-ximena-black': photoshoot, 'photoshoot-ximena-black2': photoshoot,
  'classic-anahi-ximena': photoshoot, 'whitebackground-anahi-ximena': photoshoot, 'funny': photoshoot,
  'artesanaschoolchile1': artesanaChile, 'artesanaschoolchile2': artesanaChile,
  'artesanaschoolchile3': artesanaChile, 'artesanaschoolchile4': artesanaChile,
  'sala-artesana': ['The Artesana studio', 'Salen på Artesana', 'Sala de Artesana'],

  // Nye bilder (mappen «More»)
  'trondheim-1': ['Flamenco Trondheim 20th anniversary', 'Flamenco Trondheim 20-årsjubileum', '20 aniversario de Flamenco Trondheim'],
  'trondheim-4': ['Flamenco Trondheim 20th anniversary', 'Flamenco Trondheim 20-årsjubileum', '20 aniversario de Flamenco Trondheim'],
  'trondheim-2': ['Flamenco Trondheim 20th anniversary', 'Flamenco Trondheim 20-årsjubileum', '20 aniversario de Flamenco Trondheim'],
  'trondheim-5': ['Flamenco Trondheim 20th anniversary', 'Flamenco Trondheim 20-årsjubileum', '20 aniversario de Flamenco Trondheim'],
  'trondheim-3': ['Flamenco Trondheim 20th anniversary', 'Flamenco Trondheim 20-årsjubileum', '20 aniversario de Flamenco Trondheim'],
  'trondheim-mariana': ['With Mariana Galarza – Flamenco Trondheim 20th anniversary', 'Med Mariana Galarza – Flamenco Trondheim 20-årsjubileum', 'Con Mariana Galarza – 20 aniversario de Flamenco Trondheim'],
  'sentralen-solo-1': 'Tablao – Sentralen 2025',
  'sentralen-solo-2': 'Tablao – Sentralen 2025',
  'sentralen-tablao': 'Tablao – Sentralen 2025',
  'esperanza-sentralen': 'Esperanza – Sentralen 2025',
  'santiago-anahi': ['Tablao, Santiago de Chile', 'Tablao, Santiago de Chile', 'Tablao, Santiago de Chile'],
  'santiago-lola-1': ['Anahí and Lola – tablao, Santiago de Chile', 'Anahí og Lola – tablao, Santiago de Chile', 'Anahí y Lola – tablao, Santiago de Chile'],
  'santiago-lola-2': ['Anahí and Lola – tablao, Santiago de Chile', 'Anahí og Lola – tablao, Santiago de Chile', 'Anahí y Lola – tablao, Santiago de Chile'],
  'valparaiso-2': 'Tablao, Valparaíso',
  'valparaiso-4': 'Tablao, Valparaíso',
  'valparaiso-2009': ['Tablao, Valparaíso, ca. 2009', 'Tablao, Valparaíso, ca. 2009', 'Tablao, Valparaíso, ca. 2009'],
  'valparaiso-genoveva': ['Tablao, Valparaíso – with Genoveva Tapia', 'Tablao, Valparaíso – med Genoveva Tapia', 'Tablao, Valparaíso – con Genoveva Tapia'],
  'valparaiso-tablao': 'Tablao, Valparaíso',
  'tablao-artesana-1': ['Tablao at Artesana, Chile', 'Tablao på Artesana, Chile', 'Tablao en Artesana, Chile'],
  'tablao-artesana-2': ['Tablao at Artesana, Chile', 'Tablao på Artesana, Chile', 'Tablao en Artesana, Chile'],
  'tierra-stage': 'Tierra',
  'student-show-2008': ['Student show, Chile, ca. 2008', 'Elevforestilling, Chile, ca. 2008', 'Muestra de alumnas, Chile, ca. 2008'],
  'private-class': ['Private class', 'Privattime', 'Clase particular'],
  'teaching-chile': ['Teaching in Chile', 'Undervisning i Chile', 'Clases en Chile'],
  'rehearsal-students-artesana': ['Rehearsing with students – Artesana, Chile', 'Prøve med elever – Artesana, Chile', 'Ensayo con alumnas – Artesana, Chile'],
  'rehearsal-garden-chile': ['Rehearsal in the school garden, Chile', 'Prøve i skolehagen, Chile', 'Ensayo en el jardín de la escuela, Chile'],
  'workshop-concha-jareno': ['Workshop with Concha Jareño – Artesana', 'Workshop med Concha Jareño – Artesana', 'Taller con Concha Jareño – Artesana'],
  'backstage-trondheim-mariana': ['Backstage with Mariana – Flamenco Trondheim 20th anniversary', 'Bak scenen med Mariana – Flamenco Trondheim 20-årsjubileum', 'Tras bambalinas con Mariana – 20 aniversario de Flamenco Trondheim'],
  'backstage-trondheim-group': ['Teresa Hernández, Anahí, Bettina Flater and Mariana Galarza', 'Teresa Hernández, Anahí, Bettina Flater og Mariana Galarza', 'Teresa Hernández, Anahí, Bettina Flater y Mariana Galarza'],
  'with-mariana-1': ['With Mariana Galarza', 'Med Mariana Galarza', 'Con Mariana Galarza'],
  'with-mariana-2': ['With Mariana Galarza', 'Med Mariana Galarza', 'Con Mariana Galarza'],
  'rehearsing-for-tierra': ['Rehearsing for Tierra', 'Prøve til Tierra', 'Ensayo para Tierra'],
  'students-makeup': ['Students doing makeup', 'Elever sminker seg', 'Alumnas maquillándose'],
};
const langIndex = { en: 0, no: 1, es: 2 };
function caption(name, lang) {
  const c = captions[name];
  if (!c) return '';
  return Array.isArray(c) ? c[langIndex[lang]] : c;
}

const texts = {
  en: {
    lead: 'Moments from the stage, the studio and everything in between.',
    sections: { stage: 'Performance', portraits: 'Portraits', teaching: 'Teaching', backstage: 'Behind the scenes' },
    photo: 'Photo', scrollPrev: 'Scroll back', scrollNext: 'Scroll forward', open: 'Open image', close: 'Close', prev: 'Previous image', next: 'Next image',
  },
  no: {
    lead: 'Øyeblikk fra scenen, studioet og alt imellom.',
    sections: { stage: 'Scene', portraits: 'Portretter', teaching: 'Undervisning', backstage: 'Bak scenen' },
    photo: 'Foto', scrollPrev: 'Bla tilbake', scrollNext: 'Bla videre', open: 'Åpne bildet', close: 'Lukk', prev: 'Forrige bilde', next: 'Neste bilde',
  },
  es: {
    lead: 'Momentos del escenario, del estudio y de todo lo que hay entre medio.',
    sections: { stage: 'Escenario', portraits: 'Retratos', teaching: 'Docencia', backstage: 'Tras bambalinas' },
    photo: 'Foto', scrollPrev: 'Desplazar atrás', scrollNext: 'Desplazar adelante', open: 'Abrir imagen', close: 'Cerrar', prev: 'Imagen anterior', next: 'Imagen siguiente',
  },
};

module.exports = Object.fromEntries(
  Object.entries(texts).map(([lang, t]) => [lang, {
    ...t,
    sections: sections.map((s) => ({
      key: s.key,
      heading: t.sections[s.key],
      photos: s.photos.map(([name, w, h]) => ({ name, w, h, credit: credits[name], caption: caption(name, lang) })),
    })),
  }]),
);
