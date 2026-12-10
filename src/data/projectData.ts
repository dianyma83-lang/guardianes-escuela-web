export interface NavItem {
  id: string;
  number: string;
  shortLabel: string;
  fullLabel: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'inicio', number: '01', shortLabel: 'Inicio', fullLabel: '1. Inicio' },
  { id: 'diagnostico', number: '02', shortLabel: 'Diagnóstico', fullLabel: '2. Diagnóstico ambiental' },
  { id: 'arbol', number: '03', shortLabel: 'Árbol CEPAL', fullLabel: '3. Árbol de problemas' },
  { id: 'fundamentacion', number: '04', shortLabel: 'Fundamentación', fullLabel: '4. Fundamentación científica' },
  { id: 'prae', number: '05', shortLabel: 'PRAE', fullLabel: '5. Propuesta PRAE' },
  { id: 'cancion', number: '06', shortLabel: 'Canción', fullLabel: '6. Canción ambiental' },
  { id: 'cartilla', number: '07', shortLabel: 'Cartilla', fullLabel: '7. Cartilla digital' },
  { id: 'experiencias', number: '08', shortLabel: 'Experiencias', fullLabel: '8. Experiencias pedagógicas' },
  { id: 'evaluacion', number: '09', shortLabel: 'Evaluación', fullLabel: '9. Evaluación' },
  { id: 'creditos', number: '10', shortLabel: 'Créditos', fullLabel: '10. Créditos y referencias' },
];

export const PROJECT_IDENTITY = {
  title: 'Guardianes de nuestra escuela: aprendemos a cuidar el entorno.',
  introPhrase:
    '«Una escuela limpia comienza cuando aprendemos a reconocer, comprender y cuidar los espacios que compartimos».',
  heroDescription:
    'Esta propuesta pedagógica surge del caso C04, «La escuela que se llenó de basura», que plantea una situación de acumulación de residuos en los espacios comunes de un centro infantil con recursos limitados. A partir de esta situación, se propone acercar a los niños y las niñas al reconocimiento de los materiales, su clasificación y el cuidado del entorno mediante experiencias pedagógicas apropiadas para su edad.',
  institution: 'Universidad INCCA',
  program: 'Licenciatura en Educación Infantil',
  subject: 'Didáctica del Mundo Natural y Medio Ambiente',
  group: 'Grupo 8',
  caseCode: 'C04: La escuela que se llenó de basura',
  population: 'Niños y niñas de 4 a 6 años',
  context: 'Centro infantil con recursos limitados',
  members: [
    'Diana Marcela Camacho Báez',
    'Ledis Alejandra Muaje',
    'Elizabeth Castro',
    'Junnis Guzmán',
    'Yarley Delgado',
  ],
  academicNote:
    'Este caso corresponde a una situación académica ficticia planteada para el desarrollo del proyecto formativo. No se presenta como una investigación de campo realizada ni como una problemática comprobada en una institución específica.',
};

export const DIAGNOSIS_DATA = {
  centralProblem:
    'En el centro infantil se presenta acumulación de residuos en los espacios comunes, lo que deteriora las condiciones de limpieza y cuidado del entorno compartido y plantea la necesidad de comprender las prácticas institucionales relacionadas con su generación y manejo.',
  whatWeKnow:
    'El caso escrito informa que existe acumulación de residuos en los espacios comunes de un centro infantil con recursos limitados.',
  whatNeedsVerification: [
    'Lugares específicos donde se acumulan los residuos.',
    'Tipos y cantidades de residuos.',
    'Frecuencia de acumulación.',
    'Ubicación y estado de los recipientes.',
    'Procedimiento de recolección y disposición final.',
  ],
  howToVerify: [
    'Observación directa.',
    'Registro escrito o fotográfico.',
    'Diálogo con docentes y personal de apoyo.',
  ],
  verificationDisclaimer:
    'Aclaración académica: estas acciones constituyen propuestas de verificación para una eventual aplicación contextual; no corresponden a actividades o visitas de campo ya realizadas.',
  guidingQuestion:
    '«¿Qué pasa con los residuos que dejamos en los espacios de nuestra escuela y qué podemos hacer para cuidar esos lugares?»',
};

export const CEPAL_TREE_DATA = {
  effects: [
    {
      number: '1',
      text: 'Deterioro de la limpieza y del aspecto de los espacios comunes.',
      status: null,
    },
    {
      number: '2',
      text: 'Mayor posibilidad de malos olores y presencia de insectos o animales atraídos por los residuos.',
      status: 'Por verificar',
    },
    {
      number: '3',
      text: 'Menores oportunidades de usar y disfrutar los espacios comunes en condiciones adecuadas.',
      status: null,
    },
  ],
  directCauses: [
    {
      number: '1',
      text: 'Disposición inadecuada de residuos en los espacios comunes.',
    },
    {
      number: '2',
      text: 'Separación y almacenamiento de residuos insuficientes o poco organizados.',
    },
    {
      number: '3',
      text: 'Prácticas cotidianas de manejo de residuos poco consistentes entre las personas adultas.',
    },
  ],
  centralProblem: 'Acumulación de residuos en los espacios comunes del centro infantil.',
  rootCauses: [
    {
      number: '1',
      text: 'Recursos institucionales limitados para disponer de recipientes suficientes y adecuados.',
    },
    {
      number: '2',
      text: 'Posibles debilidades en la organización de responsabilidades y rutinas institucionales de recolección y disposición final.',
    },
    {
      number: '3',
      text: 'Necesidad de fortalecer acuerdos y orientaciones compartidas entre el personal adulto.',
    },
  ],
  partExplanations: [
    {
      part: 'Raíces · Causas de fondo',
      meaning: 'Condiciones estructurales, de recursos y de organización institucional que dan origen al problema.',
    },
    {
      part: 'Tronco · Problema central',
      meaning: 'Situación principal identificada en el caso escrito alrededor de la cual se articulan causas y consecuencias.',
    },
    {
      part: 'Ramas · Causas directas',
      meaning: 'Prácticas y situaciones cotidianas inmediatas que generan directamente la acumulación en los espacios.',
    },
    {
      part: 'Copa y frutos · Efectos',
      meaning: 'Consecuencias visibles o posibles sobre el ambiente escolar y el bienestar en los espacios compartidos.',
    },
  ],
};

export const COLOMBIAN_COLOR_CODE = [
  {
    colorName: 'Blanco',
    category: 'Residuos aprovechables',
    description: 'Papel, cartón, plástico, vidrio y metales limpios y secos.',
    tone: 'white' as const,
  },
  {
    colorName: 'Verde',
    category: 'Residuos orgánicos aprovechables',
    description: 'Restos de comida y jardinería.',
    tone: 'green' as const,
  },
  {
    colorName: 'Negro',
    category: 'Residuos no aprovechables',
    description: 'Materiales que no pueden aprovecharse ni reincorporarse como reciclables o compostables.',
    tone: 'black' as const,
  },
];

export const PRAE_DATA = {
  simulationNote:
    'Esta propuesta es un ejercicio académico simulado. No corresponde a un PRAE institucional aprobado ni ejecutado.',
  name: 'Nuestra escuela quiere brillar: aprendemos a separar y cuidar nuestro entorno.',
  axis: 'Manejo integral de residuos sólidos y cuidado de los espacios comunes.',
  problem:
    'El caso ficticio C04 plantea acumulación de residuos en los espacios comunes de un centro infantil con recursos limitados.',
  generalObjective:
    'Promover una cultura de cuidado ambiental mediante experiencias pedagógicas y acciones institucionales orientadas al reconocimiento, separación y manejo adecuado de residuos sólidos, para contribuir al cuidado de los espacios comunes.',
  specificObjectives: [
    'Favorecer el reconocimiento de materiales y su clasificación sencilla.',
    'Promover experiencias sobre separación, reutilización y cuidado de espacios.',
    'Proponer acuerdos entre personas adultas para organizar el manejo de residuos.',
    'Vincular música, literatura y expresión artística con el cuidado ambiental.',
  ],
  proposedActions: [
    'Recorrido de observación acompañado.',
    'Clasificación de materiales limpios.',
    'Propuesta de recipientes identificados según el código nacional de colores y las condiciones institucionales.',
    'Uso de canción y cuento.',
    'Acuerdos entre personas adultas para separación, recolección y disposición.',
  ],
  responsibles: [
    {
      role: 'Dirección o coordinación',
      detail: 'Lidera acuerdos institucionales y gestión de recipientes y rutas de recolección.',
    },
    {
      role: 'Docentes',
      detail: 'Diseñan y acompañan las experiencias pedagógicas con materiales limpios y seguros.',
    },
    {
      role: 'Personal de apoyo',
      detail: 'Participa en acuerdos de separación, recolección y disposición final segura.',
    },
  ],
  childrenRoleNote:
    'Los niños y las niñas participan en experiencias de aprendizaje acordes con su edad, sin asumir responsabilidades institucionales de limpieza o recolección.',
  learningObjective:
    'Promover que los niños y las niñas de 4 a 6 años observen los residuos que se generan en su entorno escolar, reconozcan características sencillas de los materiales y expliquen, con sus propias palabras, acciones cotidianas para mantener limpios y cuidar los espacios compartidos, sin asumir responsabilidades institucionales.',
};

export const SONG_DATA = {
  title: 'Nuestra escuela quiere brillar',
  sunoUrl: 'https://suno.com/s/qtUInKwdMcbdFDSs',
  imagePath: '/src/assets/images/cancion_ninos_cantando_1796937620667.jpg',
  imageAlt:
    'Ilustración infantil de niños y niñas cantando con alegría en un patio escolar rodeado de vegetación llanera, flores y mariposas, realizando movimientos corporales sobre el cuidado del entorno.',
  description:
    'La canción enseña el reconocimiento y la clasificación de materiales orgánicos e inorgánicos, además de promover el cuidado de los espacios compartidos y el reconocimiento de algunas posibilidades de reutilización y reciclaje.',
};

export const BOOKLET_DATA = {
  title: 'Las cinco maestras llaneras y la escuela que quería brillar',
  url: 'https://share.gemini.google/GiVf18OPHkYC',
  imagePath: '/src/assets/images/cartilla_maestras_llaneras_1796937621834.jpg',
  imageAlt:
    'Portada ilustrada de la cartilla digital con cinco maestras llaneras junto a niños y niñas en una escuela rodeada de palmas de moriche, sabana, aves y mariposas.',
  description:
    'Cuento digital en el que las maestras y los niños encuentran residuos en el patio, reconocen diferencias entre residuos orgánicos e inorgánicos y exploran materiales limpios para clasificarlos.',
  contextNote: 'Integra elementos del contexto llanero, la canción y el cuidado de la escuela.',
};

export interface PedagogicalExperience {
  id: number;
  title: string;
  purpose: string;
  start: string;
  development: string;
  closing: string;
  materials: string;
  adultGuidance: string;
  imagePath: string;
  imageAlt: string;
}

export const EXPERIENCES_DATA: PedagogicalExperience[] = [
  {
    id: 1,
    title: 'Experiencia 1. Exploradores de nuestra escuela',
    purpose:
      'Acercar a los niños y las niñas a la observación guiada de los espacios compartidos de su escuela para identificar dónde aparecen residuos y proponer ideas de cuidado, sin manipular objetos del suelo.',
    start: 'Conversar sobre los espacios de la institución.',
    development:
      'Realizar un recorrido acompañado; observar y registrar mediante dibujos o fotografías los residuos que se encuentren, sin tocarlos.',
    closing: 'Dialogar sobre lo observado y escuchar propuestas para cuidar esos lugares.',
    materials: 'Hojas, lápices, cámara o celular y carteles.',
    adultGuidance: 'Orientar la observación y evitar la manipulación de residuos encontrados.',
    imagePath: '/src/assets/images/exp_exploradores_escuela_1796937620257.jpg',
    imageAlt:
      'Ilustración de niños y niñas de 4 a 6 años junto a su maestra recorriendo el patio escolar con tablas y lápices para dibujar lo que observan, sin tocar ningún residuo del suelo.',
  },
  {
    id: 2,
    title: 'Experiencia 2. Detectives de los materiales',
    purpose:
      'Favorecer el reconocimiento y la comparación de materiales limpios y seguros para agruparlos según sus características y diferenciar materiales orgánicos e inorgánicos.',
    start: 'Presentar papel, cartón, hojas secas y botellas plásticas limpias.',
    development:
      'Observar, comparar y agrupar materiales según sus características; conversar sobre orgánicos e inorgánicos.',
    closing: 'Compartir cómo los agruparon y por qué.',
    materials: 'Materiales limpios, cajas y tarjetas.',
    adultGuidance: 'Formular preguntas y orientar la clasificación.',
    imagePath: '/src/assets/images/exp_detectives_materiales_1796937620867.jpg',
    imageAlt:
      'Ilustración de niños y niñas sentados en una mesa de aula junto a la docente observando papel, cartón, hojas secas y botellas plásticas limpias para clasificarlos en bandejas.',
  },
  {
    id: 3,
    title: 'Experiencia 3. Nuestra escuela quiere brillar',
    purpose:
      'Vincular la música y la expresión artística para comunicar acciones cotidianas orientadas al cuidado de los espacios compartidos.',
    start: 'Escuchar la canción y conversar sobre su mensaje.',
    development: 'Acompañarla con movimientos y elaborar un mural con dibujos de acciones de cuidado.',
    closing: 'Expresar una acción para cuidar los espacios compartidos.',
    materials: 'Canción, parlante, papel, colores y cartulina.',
    adultGuidance: 'Facilitar la participación y relacionar la canción con la experiencia.',
    imagePath: '/src/assets/images/exp_mural_escuela_1796937622343.jpg',
    imageAlt:
      'Ilustración de niños y niñas junto a su maestra dibujando un mural colectivo sobre el cuidado de la escuela y sus jardines mientras suena música en un parlante.',
  },
];

export const EVALUATION_DATA = {
  criteria: [
    'Reconoce residuos de su entorno.',
    'Diferencia materiales orgánicos e inorgánicos mediante ejemplos sencillos.',
    'Agrupa materiales limpios según sus características.',
    'Expresa ideas sobre el cuidado de los espacios.',
    'Participa en las experiencias pedagógicas.',
  ],
  evidences: [
    'Registros de observación.',
    'Fotografías de las actividades.',
    'Dibujos.',
    'Expresiones verbales de los niños y las niñas.',
  ],
  accompaniment:
    'La maestra orientará el proceso mediante preguntas y retroalimentación respetuosa.',
};

export const ETHICAL_SAFETY_RULES = [
  'No manipulan residuos encontrados en el suelo.',
  'No manipulan elementos cortantes.',
  'No manipulan sustancias desconocidas.',
  'No manipulan materiales contaminados.',
  'No son responsables de la limpieza institucional.',
  'No son responsables de la recolección ni de la disposición final de los residuos.',
];

export const PENDING_VERIFICATION_ITEMS = [
  {
    label: 'Lugares específicos donde se acumulan los residuos',
    tag: 'Pendiente de verificar',
  },
  {
    label: 'Tipos y cantidades de residuos generados en la institución',
    tag: 'Pendiente de verificar',
  },
  {
    label: 'Frecuencia de acumulación en los espacios comunes',
    tag: 'Pendiente de verificar',
  },
  {
    label: 'Ubicación y estado actual de los recipientes',
    tag: 'Pendiente de verificar',
  },
  {
    label: 'Procedimiento institucional de recolección y disposición final',
    tag: 'Información no suministrada',
  },
  {
    label: 'Verificación de la disponibilidad de recipientes según el código de colores',
    tag: 'Pendiente de verificar',
  },
  {
    label: 'Cualquier dato institucional adicional que no aparezca en la ficha académica del caso C04',
    tag: 'Información no suministrada',
  },
];

export const REFERENCES_DATA = [
  {
    id: 1,
    citation: 'Ministerio de Ambiente y Desarrollo Sostenible. (2022).',
    title: 'Guía nacional para la adecuada separación de residuos sólidos.',
    url: 'https://economiacircular.minambiente.gov.co/wp-content/uploads/2022/06/guia-nacional-para-la-adecuada-gestion-de-residuos-colombia-2022.pdf',
  },
  {
    id: 2,
    citation: 'Departamento Administrativo de la Función Pública. (2012).',
    title: 'Ley 1549 de 2012.',
    url: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=48262',
  },
  {
    id: 3,
    citation: 'Departamento Administrativo de la Función Pública. (1994).',
    title: 'Decreto 1743 de 1994.',
    url: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=1301',
  },
  {
    id: 4,
    citation: 'DANE. (s. f.).',
    title: 'Compostaje.',
    url: 'https://conceptos.dane.gov.co/conceptos/conceptos/3710/ficha/',
  },
  {
    id: 5,
    citation: 'U.S. EPA. (s. f.).',
    title: 'Composting.',
    url: 'https://www.epa.gov/sustainable-management-food/composting',
  },
];
