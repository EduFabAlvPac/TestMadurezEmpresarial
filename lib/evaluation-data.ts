export interface QuestionOption {
  value: number;
  label: string;
  description: string;
}

export interface Question {
  id: string;
  dimension: string;
  pillar: string;
  pillarKey: string;
  dimensionKey: string;
  text: string;
  options: QuestionOption[];
}

export interface Pillar {
  key: string;
  name: string;
  icon: string;
  color: string;
  dimensions: Dimension[];
}

export interface Dimension {
  key: string;
  name: string;
  pillarKey: string;
  description: string;
  importance: string;
}

export const MATURITY_LEVELS = {
  INICIAL: { min: 1.0, max: 1.8, label: "Inicial", color: "#ef4444", bgColor: "#fef2f2" },
  EN_DESARROLLO: { min: 1.9, max: 2.6, label: "En Desarrollo", color: "#f97316", bgColor: "#fff7ed" },
  GESTIONADO: { min: 2.7, max: 3.4, label: "Gestionado", color: "#eab308", bgColor: "#fefce8" },
  OPTIMIZADO: { min: 3.5, max: 4.2, label: "Optimizado", color: "#22c55e", bgColor: "#f0fdf4" },
  INNOVADOR: { min: 4.3, max: 5.0, label: "Innovador", color: "#059669", bgColor: "#ecfdf5" },
} as const;

export type MaturityLevelKey = keyof typeof MATURITY_LEVELS;

export function getMaturityLevel(score: number): { key: MaturityLevelKey; label: string; color: string; bgColor: string } {
  if (score <= 1.8) return { key: "INICIAL", ...MATURITY_LEVELS.INICIAL };
  if (score <= 2.6) return { key: "EN_DESARROLLO", ...MATURITY_LEVELS.EN_DESARROLLO };
  if (score <= 3.4) return { key: "GESTIONADO", ...MATURITY_LEVELS.GESTIONADO };
  if (score <= 4.2) return { key: "OPTIMIZADO", ...MATURITY_LEVELS.OPTIMIZADO };
  return { key: "INNOVADOR", ...MATURITY_LEVELS.INNOVADOR };
}

export const DEFAULT_OPTIONS: QuestionOption[] = [
  { value: 1, label: "No existe", description: "No se ha implementado ni considerado este aspecto en la organizacion." },
  { value: 2, label: "Informal / Muy bajo", description: "Existe de manera informal, sin estructura ni documentacion clara." },
  { value: 3, label: "En desarrollo", description: "Se esta trabajando activamente en este aspecto con avances parciales." },
  { value: 4, label: "Estandarizado", description: "Implementado formalmente con procesos documentados y consistentes." },
  { value: 5, label: "Estrategico y optimizado", description: "Integrado estrategicamente, optimizado continuamente y generando valor medible." },
];

export const PILLARS: Pillar[] = [
  {
    key: "adn_estrategico",
    name: "ADN Estrategico",
    icon: "Target",
    color: "#27325A",
    dimensions: [
      {
        key: "estrategia_direccion",
        name: "Estrategia y Direccion",
        pillarKey: "adn_estrategico",
        description: "Evalua si tu empresa tiene un norte claro y compartido. Se analiza la existencia de vision, mision, plan estrategico, objetivos medibles y el compromiso del liderazgo con la ejecucion.",
        importance: "Sin una estrategia bien definida, los esfuerzos se dispersan y el crecimiento se vuelve impredecible. Es la brujula que alinea a toda la organizacion.",
      },
      {
        key: "gobierno_empresarial",
        name: "Gobierno Empresarial",
        pillarKey: "adn_estrategico",
        description: "Mide la solidez de las estructuras de gobierno, la claridad de roles y responsabilidades, la transparencia en la toma de decisiones y la gestion formal de riesgos.",
        importance: "Un buen gobierno empresarial genera confianza en inversionistas, socios y colaboradores, y reduce la vulnerabilidad ante crisis o decisiones erraticas.",
      },
      {
        key: "sostenibilidad",
        name: "Sostenibilidad y Responsabilidad",
        pillarKey: "adn_estrategico",
        description: "Analiza la integracion de practicas ambientales, programas de responsabilidad social, medicion de impacto y criterios sostenibles en la cadena de suministro.",
        importance: "Las empresas sostenibles atraen mejor talento, acceden a nuevos mercados y construyen reputacion a largo plazo. Es un diferenciador competitivo creciente.",
      },
    ],
  },
  {
    key: "nucleo_operativo",
    name: "Nucleo Operativo",
    icon: "Settings",
    color: "#33487A",
    dimensions: [
      {
        key: "finanzas",
        name: "Finanzas y Rentabilidad",
        pillarKey: "nucleo_operativo",
        description: "Evalua la salud financiera de tu empresa: estados financieros actualizados, presupuestos, margenes de rentabilidad, proyecciones y acceso a financiamiento.",
        importance: "Las finanzas solidas son el combustible del crecimiento. Sin visibilidad financiera clara, es imposible tomar decisiones de inversion o expansion acertadas.",
      },
      {
        key: "operaciones",
        name: "Operaciones y Cadena de Suministro",
        pillarKey: "nucleo_operativo",
        description: "Mide la eficiencia de tus procesos operativos, la gestion de indicadores de productividad, la resiliencia de la cadena de suministro y los programas de mejora continua.",
        importance: "Operaciones eficientes reducen costos, mejoran la calidad del producto/servicio y permiten escalar sin perder el control de la operacion.",
      },
    ],
  },
  {
    key: "motor_humano",
    name: "Motor Humano",
    icon: "Users",
    color: "#EE8028",
    dimensions: [
      {
        key: "talento_cultura",
        name: "Gestion de Talento y Cultura",
        pillarKey: "motor_humano",
        description: "Analiza los procesos de reclutamiento, desarrollo profesional, evaluacion de desempeno, cultura organizacional y medicion del compromiso de los colaboradores.",
        importance: "El talento humano es el activo mas valioso de una PYME. Equipos comprometidos y bien gestionados son la base de cualquier transformacion empresarial exitosa.",
      },
    ],
  },
  {
    key: "inteligencia_digital",
    name: "Inteligencia Digital",
    icon: "Cpu",
    color: "#8560C0",
    dimensions: [
      {
        key: "innovacion",
        name: "Innovacion y Agilidad",
        pillarKey: "inteligencia_digital",
        description: "Evalua la cultura de innovacion, la asignacion de recursos para nuevas ideas, el uso de metodologias agiles, la capacidad de prototipar rapidamente y el monitoreo de tendencias.",
        importance: "En un mercado que cambia constantemente, la capacidad de innovar y adaptarse rapidamente es lo que separa a las empresas que lideran de las que sobreviven.",
      },
      {
        key: "inteligencia_datos",
        name: "Inteligencia de Datos",
        pillarKey: "inteligencia_digital",
        description: "Mide la recopilacion centralizada de datos, el uso de dashboards para decisiones, la gobernanza de datos, las tecnicas de analisis avanzado y la capacitacion del equipo.",
        importance: "Los datos son el nuevo petroleo. Las empresas que toman decisiones basadas en datos tienen ventajas significativas en eficiencia, prediccion y competitividad.",
      },
      {
        key: "estrategia_tech",
        name: "Estrategia Tecnologica",
        pillarKey: "inteligencia_digital",
        description: "Analiza la alineacion de la tecnologia con los objetivos del negocio, la integracion de sistemas, la ciberseguridad, la escalabilidad de la infraestructura y la adopcion de nuevas tecnologias.",
        importance: "Una estrategia tecnologica bien ejecutada multiplica la capacidad de la empresa. Sin ella, la tecnologia se convierte en un gasto en vez de una inversion.",
      },
    ],
  },
  {
    key: "enfoque_cliente",
    name: "Enfoque al Cliente",
    icon: "Heart",
    color: "#4CCED5",
    dimensions: [
      {
        key: "experiencia_cliente",
        name: "Experiencia del Cliente (CX)",
        pillarKey: "enfoque_cliente",
        description: "Evalua el conocimiento de tus segmentos de clientes, la medicion de satisfaccion, el mapeo del customer journey, los canales de comunicacion y las estrategias de retencion y fidelizacion.",
        importance: "Retener un cliente cuesta 5 a 7 veces menos que adquirir uno nuevo. Una experiencia excepcional genera lealtad, referidos y crecimiento organico sostenible.",
      },
    ],
  },
];

export const QUESTIONS: Question[] = [
  // ADN ESTRATEGICO - Estrategia y Direccion
  {
    id: "ed1", dimension: "Estrategia y Direccion", pillar: "ADN Estrategico",
    pillarKey: "adn_estrategico", dimensionKey: "estrategia_direccion",
    text: "La empresa cuenta con una vision, mision y valores claramente definidos y comunicados a todo el equipo.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "ed2", dimension: "Estrategia y Direccion", pillar: "ADN Estrategico",
    pillarKey: "adn_estrategico", dimensionKey: "estrategia_direccion",
    text: "Existe un plan estrategico formal con objetivos medibles a corto, mediano y largo plazo.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "ed3", dimension: "Estrategia y Direccion", pillar: "ADN Estrategico",
    pillarKey: "adn_estrategico", dimensionKey: "estrategia_direccion",
    text: "Se realizan analisis periodicos del entorno competitivo y del mercado para ajustar la estrategia.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "ed4", dimension: "Estrategia y Direccion", pillar: "ADN Estrategico",
    pillarKey: "adn_estrategico", dimensionKey: "estrategia_direccion",
    text: "Los indicadores clave de rendimiento (KPIs) estan definidos y se revisan regularmente.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "ed5", dimension: "Estrategia y Direccion", pillar: "ADN Estrategico",
    pillarKey: "adn_estrategico", dimensionKey: "estrategia_direccion",
    text: "El liderazgo ejecutivo demuestra compromiso visible con la ejecucion de la estrategia.",
    options: DEFAULT_OPTIONS,
  },
  // ADN ESTRATEGICO - Gobierno Empresarial
  {
    id: "ge1", dimension: "Gobierno Empresarial", pillar: "ADN Estrategico",
    pillarKey: "adn_estrategico", dimensionKey: "gobierno_empresarial",
    text: "Existen politicas de gobierno corporativo documentadas y aplicadas consistentemente.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "ge2", dimension: "Gobierno Empresarial", pillar: "ADN Estrategico",
    pillarKey: "adn_estrategico", dimensionKey: "gobierno_empresarial",
    text: "Los roles, responsabilidades y niveles de autoridad estan claramente definidos en toda la organizacion.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "ge3", dimension: "Gobierno Empresarial", pillar: "ADN Estrategico",
    pillarKey: "adn_estrategico", dimensionKey: "gobierno_empresarial",
    text: "Se cuenta con un consejo consultivo o junta directiva que aporta perspectivas externas.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "ge4", dimension: "Gobierno Empresarial", pillar: "ADN Estrategico",
    pillarKey: "adn_estrategico", dimensionKey: "gobierno_empresarial",
    text: "Los procesos de toma de decisiones son transparentes y basados en datos.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "ge5", dimension: "Gobierno Empresarial", pillar: "ADN Estrategico",
    pillarKey: "adn_estrategico", dimensionKey: "gobierno_empresarial",
    text: "Existe un sistema de gestion de riesgos empresariales identificados y mitigados.",
    options: DEFAULT_OPTIONS,
  },
  // ADN ESTRATEGICO - Sostenibilidad y Responsabilidad
  {
    id: "sr1", dimension: "Sostenibilidad y Responsabilidad", pillar: "ADN Estrategico",
    pillarKey: "adn_estrategico", dimensionKey: "sostenibilidad",
    text: "La empresa ha integrado practicas de sostenibilidad ambiental en sus operaciones.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "sr2", dimension: "Sostenibilidad y Responsabilidad", pillar: "ADN Estrategico",
    pillarKey: "adn_estrategico", dimensionKey: "sostenibilidad",
    text: "Existen programas de responsabilidad social corporativa activos y medibles.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "sr3", dimension: "Sostenibilidad y Responsabilidad", pillar: "ADN Estrategico",
    pillarKey: "adn_estrategico", dimensionKey: "sostenibilidad",
    text: "Se miden y reportan indicadores de impacto ambiental y social.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "sr4", dimension: "Sostenibilidad y Responsabilidad", pillar: "ADN Estrategico",
    pillarKey: "adn_estrategico", dimensionKey: "sostenibilidad",
    text: "La cadena de suministro incorpora criterios de sostenibilidad en la seleccion de proveedores.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "sr5", dimension: "Sostenibilidad y Responsabilidad", pillar: "ADN Estrategico",
    pillarKey: "adn_estrategico", dimensionKey: "sostenibilidad",
    text: "La empresa cumple con regulaciones ambientales y busca proactivamente superar los estandares minimos.",
    options: DEFAULT_OPTIONS,
  },
  // NUCLEO OPERATIVO - Finanzas y Rentabilidad
  {
    id: "fr1", dimension: "Finanzas y Rentabilidad", pillar: "Nucleo Operativo",
    pillarKey: "nucleo_operativo", dimensionKey: "finanzas",
    text: "Se cuenta con estados financieros actualizados y se analizan mensualmente.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "fr2", dimension: "Finanzas y Rentabilidad", pillar: "Nucleo Operativo",
    pillarKey: "nucleo_operativo", dimensionKey: "finanzas",
    text: "Existe un presupuesto anual detallado con seguimiento periodico de desviaciones.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "fr3", dimension: "Finanzas y Rentabilidad", pillar: "Nucleo Operativo",
    pillarKey: "nucleo_operativo", dimensionKey: "finanzas",
    text: "Los margenes de rentabilidad por producto/servicio estan identificados y optimizados.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "fr4", dimension: "Finanzas y Rentabilidad", pillar: "Nucleo Operativo",
    pillarKey: "nucleo_operativo", dimensionKey: "finanzas",
    text: "Se utilizan proyecciones financieras y modelos de escenarios para la planificacion.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "fr5", dimension: "Finanzas y Rentabilidad", pillar: "Nucleo Operativo",
    pillarKey: "nucleo_operativo", dimensionKey: "finanzas",
    text: "La empresa tiene acceso a fuentes de financiamiento diversificadas y relaciones bancarias solidas.",
    options: DEFAULT_OPTIONS,
  },
  // NUCLEO OPERATIVO - Operaciones y Cadena de Suministro
  {
    id: "oc1", dimension: "Operaciones y Cadena de Suministro", pillar: "Nucleo Operativo",
    pillarKey: "nucleo_operativo", dimensionKey: "operaciones",
    text: "Los procesos operativos clave estan documentados, estandarizados y optimizados.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "oc2", dimension: "Operaciones y Cadena de Suministro", pillar: "Nucleo Operativo",
    pillarKey: "nucleo_operativo", dimensionKey: "operaciones",
    text: "Se gestionan indicadores de eficiencia operativa como tiempos de entrega, productividad y calidad.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "oc3", dimension: "Operaciones y Cadena de Suministro", pillar: "Nucleo Operativo",
    pillarKey: "nucleo_operativo", dimensionKey: "operaciones",
    text: "La cadena de suministro esta diversificada y cuenta con planes de contingencia.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "oc4", dimension: "Operaciones y Cadena de Suministro", pillar: "Nucleo Operativo",
    pillarKey: "nucleo_operativo", dimensionKey: "operaciones",
    text: "Se utilizan herramientas tecnologicas para la gestion de inventarios y logistica.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "oc5", dimension: "Operaciones y Cadena de Suministro", pillar: "Nucleo Operativo",
    pillarKey: "nucleo_operativo", dimensionKey: "operaciones",
    text: "Existen programas de mejora continua implementados en la operacion.",
    options: DEFAULT_OPTIONS,
  },
  // MOTOR HUMANO - Gestion de Talento y Cultura
  {
    id: "tc1", dimension: "Gestion de Talento y Cultura", pillar: "Motor Humano",
    pillarKey: "motor_humano", dimensionKey: "talento_cultura",
    text: "La empresa cuenta con procesos formales de reclutamiento, seleccion e incorporacion de talento.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "tc2", dimension: "Gestion de Talento y Cultura", pillar: "Motor Humano",
    pillarKey: "motor_humano", dimensionKey: "talento_cultura",
    text: "Existen programas de capacitacion y desarrollo profesional para todos los niveles.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "tc3", dimension: "Gestion de Talento y Cultura", pillar: "Motor Humano",
    pillarKey: "motor_humano", dimensionKey: "talento_cultura",
    text: "Se realizan evaluaciones de desempeno periodicas con retroalimentacion constructiva.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "tc4", dimension: "Gestion de Talento y Cultura", pillar: "Motor Humano",
    pillarKey: "motor_humano", dimensionKey: "talento_cultura",
    text: "La cultura organizacional esta definida y se promueve activamente en toda la empresa.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "tc5", dimension: "Gestion de Talento y Cultura", pillar: "Motor Humano",
    pillarKey: "motor_humano", dimensionKey: "talento_cultura",
    text: "Se mide la satisfaccion y el compromiso de los colaboradores con acciones concretas de mejora.",
    options: DEFAULT_OPTIONS,
  },
  // INTELIGENCIA DIGITAL - Innovacion y Agilidad
  {
    id: "ia1", dimension: "Innovacion y Agilidad", pillar: "Inteligencia Digital",
    pillarKey: "inteligencia_digital", dimensionKey: "innovacion",
    text: "La empresa fomenta una cultura de innovacion con procesos para capturar y evaluar nuevas ideas.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "ia2", dimension: "Innovacion y Agilidad", pillar: "Inteligencia Digital",
    pillarKey: "inteligencia_digital", dimensionKey: "innovacion",
    text: "Se destinan recursos especificos (tiempo, presupuesto, personal) para actividades de innovacion.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "ia3", dimension: "Innovacion y Agilidad", pillar: "Inteligencia Digital",
    pillarKey: "inteligencia_digital", dimensionKey: "innovacion",
    text: "La empresa utiliza metodologias agiles para la gestion de proyectos y desarrollo de productos.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "ia4", dimension: "Innovacion y Agilidad", pillar: "Inteligencia Digital",
    pillarKey: "inteligencia_digital", dimensionKey: "innovacion",
    text: "Se realizan pilotos y prototipos rapidos antes de implementaciones a gran escala.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "ia5", dimension: "Innovacion y Agilidad", pillar: "Inteligencia Digital",
    pillarKey: "inteligencia_digital", dimensionKey: "innovacion",
    text: "La empresa monitorea activamente tendencias tecnologicas y de mercado para anticipar cambios.",
    options: DEFAULT_OPTIONS,
  },
  // INTELIGENCIA DIGITAL - Inteligencia de Datos
  {
    id: "id1", dimension: "Inteligencia de Datos", pillar: "Inteligencia Digital",
    pillarKey: "inteligencia_digital", dimensionKey: "inteligencia_datos",
    text: "La empresa recopila y centraliza datos clave de sus operaciones, clientes y mercado.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "id2", dimension: "Inteligencia de Datos", pillar: "Inteligencia Digital",
    pillarKey: "inteligencia_digital", dimensionKey: "inteligencia_datos",
    text: "Se utilizan dashboards y reportes para la toma de decisiones basada en datos.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "id3", dimension: "Inteligencia de Datos", pillar: "Inteligencia Digital",
    pillarKey: "inteligencia_digital", dimensionKey: "inteligencia_datos",
    text: "Existe una politica de gobernanza de datos que asegura calidad, seguridad y privacidad.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "id4", dimension: "Inteligencia de Datos", pillar: "Inteligencia Digital",
    pillarKey: "inteligencia_digital", dimensionKey: "inteligencia_datos",
    text: "Se aplican tecnicas de analisis avanzado (predictivo, prescriptivo) para generar insights.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "id5", dimension: "Inteligencia de Datos", pillar: "Inteligencia Digital",
    pillarKey: "inteligencia_digital", dimensionKey: "inteligencia_datos",
    text: "Los equipos tienen acceso a herramientas de analisis de datos y estan capacitados para usarlas.",
    options: DEFAULT_OPTIONS,
  },
  // INTELIGENCIA DIGITAL - Estrategia Tecnologica
  {
    id: "et1", dimension: "Estrategia Tecnologica", pillar: "Inteligencia Digital",
    pillarKey: "inteligencia_digital", dimensionKey: "estrategia_tech",
    text: "La empresa cuenta con una estrategia tecnologica alineada con los objetivos del negocio.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "et2", dimension: "Estrategia Tecnologica", pillar: "Inteligencia Digital",
    pillarKey: "inteligencia_digital", dimensionKey: "estrategia_tech",
    text: "Los sistemas tecnologicos core estan integrados y permiten flujo eficiente de informacion.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "et3", dimension: "Estrategia Tecnologica", pillar: "Inteligencia Digital",
    pillarKey: "inteligencia_digital", dimensionKey: "estrategia_tech",
    text: "Se invierte en ciberseguridad y existen protocolos de proteccion de datos actualizados.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "et4", dimension: "Estrategia Tecnologica", pillar: "Inteligencia Digital",
    pillarKey: "inteligencia_digital", dimensionKey: "estrategia_tech",
    text: "La infraestructura tecnologica es escalable y puede soportar el crecimiento del negocio.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "et5", dimension: "Estrategia Tecnologica", pillar: "Inteligencia Digital",
    pillarKey: "inteligencia_digital", dimensionKey: "estrategia_tech",
    text: "Se evaluan e implementan nuevas tecnologias (IA, automatizacion, cloud) de forma planificada.",
    options: DEFAULT_OPTIONS,
  },
  // ENFOQUE AL CLIENTE - Experiencia del Cliente
  {
    id: "cx1", dimension: "Experiencia del Cliente (CX)", pillar: "Enfoque al Cliente",
    pillarKey: "enfoque_cliente", dimensionKey: "experiencia_cliente",
    text: "La empresa tiene un conocimiento profundo de sus segmentos de clientes y sus necesidades.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "cx2", dimension: "Experiencia del Cliente (CX)", pillar: "Enfoque al Cliente",
    pillarKey: "enfoque_cliente", dimensionKey: "experiencia_cliente",
    text: "Se mide sistematicamente la satisfaccion del cliente (NPS, CSAT, etc.) y se actua en consecuencia.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "cx3", dimension: "Experiencia del Cliente (CX)", pillar: "Enfoque al Cliente",
    pillarKey: "enfoque_cliente", dimensionKey: "experiencia_cliente",
    text: "El customer journey esta mapeado y se optimizan activamente los puntos de contacto.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "cx4", dimension: "Experiencia del Cliente (CX)", pillar: "Enfoque al Cliente",
    pillarKey: "enfoque_cliente", dimensionKey: "experiencia_cliente",
    text: "Existen canales de comunicacion efectivos y personalizados con los clientes.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "cx5", dimension: "Experiencia del Cliente (CX)", pillar: "Enfoque al Cliente",
    pillarKey: "enfoque_cliente", dimensionKey: "experiencia_cliente",
    text: "La empresa tiene estrategias activas de retencion, fidelizacion y generacion de referidos.",
    options: DEFAULT_OPTIONS,
  },
];

export const MATURITY_MESSAGES: Record<MaturityLevelKey, string> = {
  INICIAL: "Tu empresa esta en las etapas iniciales de formalizacion. Existe una gran oportunidad de crecimiento al establecer procesos basicos y una direccion estrategica clara.",
  EN_DESARROLLO: "Tu empresa esta dando pasos importantes hacia la profesionalizacion. Es momento de consolidar lo que funciona y fortalecer las areas mas debiles.",
  GESTIONADO: "Tu empresa tiene una base solida de gestion. El siguiente paso es optimizar procesos y buscar la excelencia en las dimensiones criticas.",
  OPTIMIZADO: "Tu empresa demuestra un alto nivel de madurez. Estas bien posicionado para escalar y puedes enfocarte en innovacion y diferenciacion.",
  INNOVADOR: "Tu empresa opera a nivel de excelencia. Mantener este nivel requiere innovacion continua y adaptacion proactiva a las tendencias del mercado.",
};

export const BENCHMARK_SCORES: Record<string, number> = {
  estrategia_direccion: 3.5,
  gobierno_empresarial: 3.0,
  sostenibilidad: 2.8,
  finanzas: 3.8,
  operaciones: 3.2,
  talento_cultura: 3.0,
  innovacion: 2.7,
  inteligencia_datos: 2.5,
  estrategia_tech: 2.8,
  experiencia_cliente: 3.3,
};

export function generateRecommendations(dimensionScores: Record<string, number>) {
  const recommendations: Array<{ dimension: string; dimensionKey: string; priority: "critico" | "importante" | "sugerido"; score: number; actions: string[] }> = [];

  const actionsByDimension: Record<string, string[]> = {
    estrategia_direccion: [
      "Define y comunica la vision, mision y valores de la empresa a todo el equipo",
      "Establece un plan estrategico con objetivos SMART a 1, 3 y 5 anos",
      "Implementa reuniones mensuales de revision estrategica con KPIs claros",
      "Realiza un analisis FODA del entorno competitivo trimestralmente",
    ],
    gobierno_empresarial: [
      "Documenta las politicas de gobierno corporativo y compartelas con el equipo",
      "Define un organigrama claro con roles, responsabilidades y niveles de autoridad",
      "Considera establecer un consejo consultivo con expertos externos",
      "Implementa un sistema de gestion de riesgos con evaluacion periodica",
    ],
    sostenibilidad: [
      "Realiza un diagnostico de impacto ambiental de tus operaciones",
      "Implementa al menos 3 practicas de sostenibilidad medibles",
      "Establece criterios de sostenibilidad para la seleccion de proveedores",
      "Comunica tus iniciativas de responsabilidad social a stakeholders",
    ],
    finanzas: [
      "Asegura que los estados financieros se actualicen y analicen mensualmente",
      "Crea un presupuesto anual detallado con seguimiento mensual de desviaciones",
      "Identifica y optimiza los margenes de rentabilidad por producto/servicio",
      "Desarrolla modelos de proyeccion financiera con escenarios optimista, base y pesimista",
    ],
    operaciones: [
      "Documenta y estandariza los procesos operativos criticos",
      "Implementa KPIs operativos: tiempos de entrega, productividad, calidad",
      "Diversifica proveedores clave y crea planes de contingencia",
      "Adopta herramientas digitales para gestion de inventarios y logistica",
    ],
    talento_cultura: [
      "Formaliza los procesos de reclutamiento con perfiles y competencias definidos",
      "Crea un plan de capacitacion anual alineado con la estrategia del negocio",
      "Implementa evaluaciones de desempeno semestrales con planes de desarrollo",
      "Mide el engagement del equipo con encuestas periodicas y actua en los resultados",
    ],
    innovacion: [
      "Establece un proceso formal para capturar y evaluar ideas de innovacion",
      "Destina al menos 5% del presupuesto a iniciativas de innovacion",
      "Adopta metodologias agiles para la gestion de proyectos",
      "Monitorea tendencias de mercado y tecnologia relevantes para tu industria",
    ],
    inteligencia_datos: [
      "Centraliza los datos clave del negocio en una plataforma accesible",
      "Implementa dashboards para los KPIs mas importantes del negocio",
      "Establece politicas de gobernanza de datos: calidad, seguridad y privacidad",
      "Capacita al equipo en herramientas basicas de analisis de datos",
    ],
    estrategia_tech: [
      "Desarrolla una estrategia tecnologica alineada con los objetivos del negocio",
      "Integra los sistemas core para asegurar flujo eficiente de informacion",
      "Implementa protocolos basicos de ciberseguridad y proteccion de datos",
      "Evalua la escalabilidad de tu infraestructura tecnologica actual",
    ],
    experiencia_cliente: [
      "Segmenta tu base de clientes y desarrolla propuestas de valor diferenciadas",
      "Implementa medicion sistematica de satisfaccion del cliente (NPS/CSAT)",
      "Mapea el customer journey e identifica puntos de friccion prioritarios",
      "Desarrolla estrategias activas de retencion y programas de fidelizacion",
    ],
  };

  const dimensionNames: Record<string, string> = {};
  for (const pillar of PILLARS) {
    for (const dim of pillar.dimensions) {
      dimensionNames[dim.key] = dim.name;
    }
  }

  for (const [dimKey, score] of Object.entries(dimensionScores)) {
    let priority: "critico" | "importante" | "sugerido";
    if (score < 2.0) priority = "critico";
    else if (score < 3.0) priority = "importante";
    else priority = "sugerido";

    if (score < 4.0) {
      recommendations.push({
        dimension: dimensionNames[dimKey] || dimKey,
        dimensionKey: dimKey,
        priority,
        score,
        actions: actionsByDimension[dimKey] || [],
      });
    }
  }

  recommendations.sort((a, b) => a.score - b.score);
  return recommendations;
}
