import type { BonusContent } from './types';

/**
 * Os 6 bonus da oferta. Copy real extraida da pagina de vendas do produto
 * (secao "6 bonos para facilitar tus 21 dias"). Todos estao incluidos no
 * Programa Completo, sem pagamento adicional.
 */
export const bonuses: BonusContent[] = [
  {
    id: 'bonus-1',
    title: '20 desayunos y batidos saciantes',
    description: 'Ideas rápidas para comenzar el día sin improvisar.',
    isPlaceholder: false,
  },
  {
    id: 'bonus-2',
    title: '40 postres sencillos',
    description: 'Opciones dulces y prácticas para variar tu rutina.',
    isPlaceholder: false,
  },
  {
    id: 'bonus-3',
    title: 'Protocolo SOS para antojos',
    description: 'Una guía rápida para saber qué hacer cuando aparece el antojo.',
    isPlaceholder: false,
  },
  {
    id: 'bonus-4',
    title: 'Lista de compras inteligente',
    description: 'Todo organizado para comprar con más claridad y menos olvidos.',
    isPlaceholder: false,
  },
  {
    id: 'bonus-5',
    title: 'Guía de sustituciones',
    description: 'Alternativas simples para adaptar ingredientes y recetas.',
    isPlaceholder: false,
  },
  {
    id: 'bonus-6',
    title: 'Tracker de progreso',
    description: 'Acompaña visualmente tu secuencia durante los {planDurationDays} días.',
    isPlaceholder: false,
  },
];
