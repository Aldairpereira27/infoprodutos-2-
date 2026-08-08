import type { FaqItem, LandingPageContent, ProofStory } from './types';
import { bonuses } from './bonuses';

/**
 * Evolucoes individuais compartilhadas com o projeto, exatamente como
 * aparecem nas paginas de origem: imagem de antes/depois, nome, idade e
 * cidade. Nenhuma frase foi atribuida a nenhuma delas.
 */
const proofStories: ProofStory[] = [
  {
    id: 'story-maria',
    name: 'Maria',
    age: 40,
    location: 'Medellín, Colombia',
    image: {
      src: '/cases/maria-medellin.webp',
      alt: 'Evolución compartida por Maria',
      width: 900,
      height: 900,
    },
    caption: 'Experiencia individual. Los resultados pueden variar.',
    isPlaceholder: false,
  },
  {
    id: 'story-christine',
    name: 'Christine',
    age: 45,
    location: 'Utah, Estados Unidos',
    image: {
      src: '/cases/christine-utah.webp',
      alt: 'Evolución compartida por Christine',
      width: 900,
      height: 872,
    },
    caption: 'Experiencia individual. Los resultados pueden variar.',
    isPlaceholder: false,
  },
  {
    id: 'story-rosana',
    name: 'Rosana',
    age: 52,
    location: 'Río de Janeiro, Brasil',
    image: {
      src: '/cases/rosana-rio.webp',
      alt: 'Evolución compartida por Rosana',
      width: 900,
      height: 900,
    },
    caption: 'Experiencia individual. Los resultados pueden variar.',
    isPlaceholder: false,
  },
  {
    id: 'story-joana',
    name: 'Joana',
    age: 51,
    location: 'Rosario, Argentina',
    image: {
      src: '/cases/joana-rosario.webp',
      alt: 'Evolución compartida por Joana',
      width: 960,
      height: 1200,
    },
    caption:
      'Experiencia individual compartida. Los resultados pueden variar de una persona a otra.',
    isPlaceholder: false,
  },
  {
    id: 'story-camila',
    name: 'Camila',
    age: 54,
    location: 'Cartagena, Colombia',
    image: {
      src: '/cases/camila-cartagena.webp',
      alt: 'Evolución compartida por Camila',
      width: 900,
      height: 900,
    },
    caption: 'Este es un resultado individual, no representa un resultado típico o garantizado.',
    isPlaceholder: false,
  },
];

/**
 * Copy real da landing page, extraida das paginas de venda e do quiz do
 * produto (ver docs/HANDOFF.md). Regras de compliance de saude aplicadas:
 * nenhuma promessa de cura, diagnostico, tratamento, substituicao de
 * acompanhamento medico/nutricional ou resultado garantido.
 *
 * Numeros de configuracao comercial aparecem como tokens (`{guaranteeDays}`,
 * `{planDurationDays}`, `{bonusCount}`) resolvidos por `applyOfferTokens`.
 * Preco e URL de checkout nunca aparecem no texto - vem de
 * `@el-secreto/config` via componentes proprios.
 */
const faq: FaqItem[] = [
  {
    id: 'faq-como-recibo',
    question: '¿Cómo recibiré el programa?',
    answer:
      'Después de la confirmación del pago, Hotmart enviará por correo electrónico las ' +
      'instrucciones de acceso a todos los materiales.',
    isPlaceholder: false,
  },
  {
    id: 'faq-pago-mensual',
    question: '¿El pago es mensual?',
    answer: 'No. Es un pago único, sin mensualidad.',
    isPlaceholder: false,
  },
  {
    id: 'faq-ingredientes',
    question: '¿Necesito comprar ingredientes caros?',
    answer:
      'No. El programa prioriza ingredientes sencillos, preparaciones prácticas y una guía ' +
      'de sustituciones.',
    isPlaceholder: false,
  },
  {
    id: 'faq-tiempo-diario',
    question: '¿Cuánto tiempo necesito por día?',
    answer:
      'Los rituales centrales duran aproximadamente 2 minutos. El programa fue organizado ' +
      'para entrar en una rutina real, sin exigir horas de preparación.',
    isPlaceholder: false,
  },
  {
    id: 'faq-ozempic',
    question: '¿Este programa funciona como Ozempic?',
    answer:
      'No. El programa no es un medicamento, no contiene GLP-1 y no pretende imitar o ' +
      'reproducir los efectos de Ozempic. La referencia se utiliza únicamente para explicar ' +
      'que el hambre, los antojos y la saciedad no dependen solamente de la fuerza de voluntad.',
    isPlaceholder: false,
  },
  {
    id: 'faq-glp1',
    question: '¿Contiene GLP-1?',
    answer:
      'No. El Secreto de la Insulina es un programa digital educativo y no contiene ' +
      'medicamentos ni GLP-1.',
    isPlaceholder: false,
  },
  {
    id: 'faq-sustituye-medico',
    question: '¿Sustituye a un médico o nutricionista?',
    answer:
      'No. El contenido no sustituye evaluación, diagnóstico, tratamiento ni indicaciones de ' +
      'un médico o nutricionista.',
    isPlaceholder: false,
  },
  {
    id: 'faq-que-incluye',
    question: '¿Qué está incluido en el Programa Completo?',
    answer:
      'Incluye el plan práctico de {planDurationDays} días, la Guía Empieza Aquí, la guía ' +
      'principal, 10 recetas secretas y los {bonusCount} bonos presentados en esta página.',
    isPlaceholder: false,
  },
  {
    id: 'faq-garantia',
    // [VALIDAR COM RESPONSAVEL JURIDICO] condicoes finais de reembolso.
    question: '¿Cómo funciona la garantía?',
    answer:
      '[VALIDAR COM RESPONSAVEL JURIDICO] Tienes {guaranteeDays} días para conocer el ' +
      'contenido. Dentro de ese período, puedes solicitar el reembolso de acuerdo con las ' +
      'condiciones de Hotmart.',
    isPlaceholder: true,
  },
];

export const landingPageContent: LandingPageContent = {
  heroImage: {
    src: '/brand/dra-sandra.webp',
    alt: 'Dra. Sandra presentando El Secreto de la Insulina',
    width: 1000,
    height: 1250,
  },
  heroImageCaption: 'Dra. Sandra · Orientación educativa',
  offerImage: {
    src: '/brand/oferta-completa.webp',
    alt: 'Programa Completo El Secreto de la Insulina',
    width: 600,
    height: 600,
  },
  proofStories,
  hero: {
    id: 'hero',
    heading:
      'Si comes y poco después vuelve el hambre, quizá el problema no sea tu fuerza de voluntad.',
    body:
      'Descubre el ciclo de Pico y Rebote y una secuencia práctica de {planDurationDays} días ' +
      'creada para organizar mejor tus comidas cuando aparecen el hambre o los antojos. ' +
      'Importante: no es un medicamento, no contiene GLP-1 y no pretende reproducir los ' +
      'efectos de Ozempic o de los medicamentos GLP-1.',
    isPlaceholder: false,
  },
  systemOverview: {
    id: 'system-overview',
    heading: 'El método en la vida real: empieza, aplica, repite',
    body:
      'El Secreto de la Insulina es una secuencia práctica de {planDurationDays} días creada ' +
      'para transformar una idea sencilla en decisiones que puedas aplicar en tu vida ' +
      'cotidiana: 3 rituales caseros de unos 2 minutos, una forma simple de organizar una ' +
      'comida por vez y una rutina guiada con orientaciones diarias. Empiezas con la Guía ' +
      'Empieza Aquí para preparar tu primera secuencia, aplicas esa secuencia comida por ' +
      'comida con ingredientes accesibles y repites durante {planDurationDays} días para ' +
      'reducir la improvisación. Recibes el plan práctico de {planDurationDays} días, la ' +
      'Guía Empieza Aquí, la guía principal del método y 10 recetas secretas. La orientación ' +
      'educativa del programa es presentada por la Dra. Sandra.',
    isPlaceholder: false,
  },
  benefits: {
    id: 'benefits',
    heading: 'Lo que puede cambiar en tu día a día',
    body:
      'Menos improvisación al decidir qué comer, pocas reglas que no dependen de una rutina ' +
      'perfecta y una secuencia que puedes repetir incluso en días ocupados. En los primeros ' +
      'días preparas el entorno y comienzas a reconocer patrones cotidianos; en la segunda ' +
      'semana aplicas combinaciones simples y reduces la improvisación en las comidas; al día ' +
      '{planDurationDays} tienes una secuencia lista para seguir formando parte de tu rutina. ' +
      'La experiencia y los resultados pueden variar de una persona a otra: no se promete una ' +
      'cantidad específica de peso o medidas por período.',
    isPlaceholder: false,
  },
  bonusesSection: {
    id: 'bonuses-section',
    heading: '{bonusCount} bonos para facilitar tus {planDurationDays} días',
    body: 'Todos están incluidos en el Programa Completo, sin ningún pago adicional.',
    isPlaceholder: false,
  },
  proof: {
    id: 'proof',
    heading: 'Historias compartidas',
    body:
      'Mujeres con edades, contextos y rutinas diferentes compartieron su evolución con el ' +
      'proyecto. Son experiencias individuales: los resultados pueden variar de una persona a ' +
      'otra y no representan un resultado típico o garantizado. Además, 87,4% de las mujeres ' +
      'que respondieron la evaluación dijeron reconocerse en al menos dos de las señales ' +
      'descritas — este número representa identificación con las señales, no una tasa de ' +
      'eficacia o resultado.',
    isPlaceholder: false,
  },
  offer: {
    id: 'offer',
    heading: 'Tu plan de {planDurationDays} días puede comenzar hoy',
    body:
      'Acceso completo con pago único: plan práctico de {planDurationDays} días, Guía Empieza ' +
      'Aquí, guía principal del método, 10 recetas secretas, {bonusCount} bonos ' +
      'complementarios y garantía de {guaranteeDays} días. Sin mensualidad y con acceso ' +
      'inmediato después de la confirmación del pago.',
    ctaLabel: 'Quiero comenzar mi plan de {planDurationDays} días',
    isPlaceholder: false,
  },
  guarantee: {
    id: 'guarantee',
    // [VALIDAR COM RESPONSAVEL JURIDICO] prazo e condicoes finais de reembolso.
    heading: 'Tienes {guaranteeDays} días para conocer todo el programa',
    body:
      '[VALIDAR COM RESPONSAVEL JURIDICO] Puedes acceder al contenido y evaluarlo durante ' +
      '{guaranteeDays} días. Si dentro de ese período consideras que el programa no es para ' +
      'ti, podrás solicitar el reembolso de acuerdo con las condiciones de Hotmart.',
    isPlaceholder: true,
  },
  faqSection: {
    id: 'faq-section',
    heading: 'Antes de comenzar',
    body: 'Preguntas frecuentes sobre el acceso, el contenido y la garantía.',
    isPlaceholder: false,
  },
  faq,
  bonuses,
  finalCta: {
    id: 'final-cta',
    heading: 'Una secuencia sencilla puede comenzar con una sola decisión',
    body:
      'Pago único · Acceso inmediato · Garantía de {guaranteeDays} días · Sin mensualidad. ' +
      'El programa es educativo y no sustituye atención médica o nutricional.',
    ctaLabel: 'Quiero recibir el Programa Completo',
    isPlaceholder: false,
  },
};
