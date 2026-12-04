// Validated screening questionnaires, served at /testes/<slug>/.
// Everything runs in the browser: answers are never sent, stored or tracked.
//
// DRAFT: the item wording below is a working pt-PT translation. Before
// publishing, replace it with the official validated Portuguese versions:
//  - PHQ-9 and GAD-7: free to reproduce/translate (Pfizer, phqscreeners.com),
//    official pt-PT versions available there.
//  - ASRS v1.1: © World Health Organization; confirm the terms for use on a
//    professional website and use the official Portuguese translation.

export interface Band {
  /** Inclusive lower bound of the score for this band */
  min: number;
  label: string;
  text: string;
}

export interface SelfTest {
  slug: string;
  /** "GAD-7" */
  shortName: string;
  title: string;
  seoTitle: string;
  description: string;
  intro: string;
  /** Condition name for MedicalWebPage.about */
  condition: string;
  /** Question stem shown above the items */
  stem: string;
  options: { label: string; value: number }[];
  items: string[];
  scoring: "sum" | "asrs";
  /** For "sum": result bands, ascending by min */
  bands: Band[];
  /** Index of an item that, if answered > 0, must show crisis resources */
  crisisItem?: number;
  /** Related /terapia/ page */
  areaSlug: string;
  source: string;
}

const FREQ_2_WEEKS = [
  { label: "Nunca", value: 0 },
  { label: "Vários dias", value: 1 },
  { label: "Mais de metade dos dias", value: 2 },
  { label: "Quase todos os dias", value: 3 },
];

export const SELF_TESTS: SelfTest[] = [
  {
    slug: "ansiedade-gad-7",
    shortName: "GAD-7",
    title: "Teste de ansiedade (GAD-7)",
    seoTitle: "Teste de Ansiedade GAD-7 Online e Gratuito",
    description:
      "Questionário GAD-7 de rastreio da ansiedade, gratuito e anónimo. 7 perguntas, 2 minutos. As respostas ficam apenas no seu dispositivo.",
    intro:
      "O GAD-7 é um dos questionários mais usados no mundo para rastrear sintomas de ansiedade generalizada. Tem 7 perguntas sobre as últimas duas semanas e demora cerca de 2 minutos.",
    condition: "Perturbação de Ansiedade Generalizada",
    stem: "Durante as últimas 2 semanas, com que frequência se sentiu incomodado(a) pelos seguintes problemas?",
    options: FREQ_2_WEEKS,
    items: [
      "Sentir-se nervoso(a), ansioso(a) ou muito tenso(a)",
      "Não ser capaz de parar ou controlar as preocupações",
      "Preocupar-se demasiado com diferentes coisas",
      "Dificuldade em relaxar",
      "Estar tão inquieto(a) que se torna difícil ficar parado(a)",
      "Ficar facilmente aborrecido(a) ou irritável",
      "Sentir medo, como se algo terrível pudesse acontecer",
    ],
    scoring: "sum",
    bands: [
      { min: 0, label: "Sintomas mínimos", text: "As suas respostas indicam poucos sintomas de ansiedade nas últimas duas semanas. Se, ainda assim, algo o(a) preocupa, falar com um(a) psicólogo(a) pode ajudar." },
      { min: 5, label: "Sintomas ligeiros", text: "As suas respostas indicam sintomas ligeiros de ansiedade. Vale a pena estar atento(a) e, se se mantiverem ou interferirem no seu dia a dia, procurar apoio." },
      { min: 10, label: "Sintomas moderados", text: "As suas respostas indicam sintomas moderados de ansiedade. É recomendável falar com um(a) profissional de saúde mental para uma avaliação." },
      { min: 15, label: "Sintomas graves", text: "As suas respostas indicam sintomas intensos de ansiedade. Recomendo que procure uma avaliação com um(a) profissional de saúde mental em breve. A ansiedade responde bem a tratamento." },
    ],
    areaSlug: "ansiedade",
    source: "Spitzer RL, Kroenke K, Williams JBW, Löwe B. A brief measure for assessing generalized anxiety disorder: the GAD-7. Arch Intern Med. 2006;166(10):1092-1097.",
  },
  {
    slug: "depressao-phq-9",
    shortName: "PHQ-9",
    title: "Teste de depressão (PHQ-9)",
    seoTitle: "Teste de Depressão PHQ-9 Online e Gratuito",
    description:
      "Questionário PHQ-9 de rastreio de sintomas depressivos, gratuito e anónimo. 9 perguntas, 3 minutos. As respostas ficam apenas no seu dispositivo.",
    intro:
      "O PHQ-9 é um questionário validado, usado por médicos e psicólogos em todo o mundo para rastrear sintomas de depressão. Tem 9 perguntas sobre as últimas duas semanas e demora cerca de 3 minutos.",
    condition: "Depressão",
    stem: "Durante as últimas 2 semanas, com que frequência se sentiu incomodado(a) pelos seguintes problemas?",
    options: FREQ_2_WEEKS,
    items: [
      "Pouco interesse ou prazer em fazer as coisas",
      "Sentir-se em baixo, deprimido(a) ou sem esperança",
      "Dificuldade em adormecer ou em manter o sono, ou dormir demasiado",
      "Sentir-se cansado(a) ou com pouca energia",
      "Falta de apetite ou comer demasiado",
      "Sentir-se mal consigo próprio(a), ou sentir que é um fracasso ou que desiludiu a si próprio(a) ou à sua família",
      "Dificuldade em concentrar-se, por exemplo, a ler ou a ver televisão",
      "Mover-se ou falar tão devagar que os outros poderão ter notado, ou o oposto: estar tão agitado(a) ou inquieto(a) que se mexe muito mais do que o habitual",
      "Pensamentos de que seria melhor estar morto(a) ou de se magoar a si próprio(a) de alguma forma",
    ],
    scoring: "sum",
    bands: [
      { min: 0, label: "Sintomas mínimos", text: "As suas respostas indicam poucos sintomas depressivos nas últimas duas semanas. Se, ainda assim, algo o(a) preocupa, falar com um(a) psicólogo(a) pode ajudar." },
      { min: 5, label: "Sintomas ligeiros", text: "As suas respostas indicam sintomas depressivos ligeiros. Vale a pena estar atento(a) e, se se mantiverem, procurar apoio." },
      { min: 10, label: "Sintomas moderados", text: "As suas respostas indicam sintomas depressivos moderados. É recomendável falar com um(a) profissional de saúde mental para uma avaliação." },
      { min: 15, label: "Sintomas moderadamente graves", text: "As suas respostas indicam sintomas depressivos importantes. Recomendo que procure uma avaliação com um(a) profissional de saúde mental em breve." },
      { min: 20, label: "Sintomas graves", text: "As suas respostas indicam sintomas depressivos intensos. Recomendo que procure ajuda profissional rapidamente, através do seu médico ou de um(a) psicólogo(a). A depressão é tratável." },
    ],
    crisisItem: 8,
    areaSlug: "depressao",
    source: "Kroenke K, Spitzer RL, Williams JB. The PHQ-9: validity of a brief depression severity measure. J Gen Intern Med. 2001;16(9):606-613.",
  },
  {
    slug: "phda-adultos-asrs",
    shortName: "ASRS",
    title: "Teste de PHDA para adultos (ASRS v1.1)",
    seoTitle: "Teste de PHDA para Adultos (ASRS) Online e Gratuito",
    description:
      "Questionário ASRS v1.1 da Organização Mundial de Saúde para rastreio de PHDA (TDAH) em adultos. 6 perguntas, gratuito e anónimo.",
    intro:
      "A ASRS v1.1 (Adult ADHD Self-Report Scale) foi desenvolvida com a Organização Mundial de Saúde para rastrear sintomas de PHDA em adultos. Estas são as 6 perguntas da Parte A, as mais preditivas, sobre os últimos 6 meses.",
    condition: "Perturbação de Hiperatividade e Défice de Atenção (PHDA)",
    stem: "Pensando nos últimos 6 meses, com que frequência…",
    options: [
      { label: "Nunca", value: 0 },
      { label: "Raramente", value: 1 },
      { label: "Às vezes", value: 2 },
      { label: "Frequentemente", value: 3 },
      { label: "Muito frequentemente", value: 4 },
    ],
    items: [
      "…tem dificuldade em finalizar os pormenores de um projeto, depois de as partes mais desafiantes estarem feitas?",
      "…tem dificuldade em pôr as coisas em ordem quando tem de fazer uma tarefa que exige organização?",
      "…tem dificuldade em lembrar-se de compromissos ou obrigações?",
      "…evita ou adia o início de uma tarefa que exige muita concentração?",
      "…mexe ou agita as mãos ou os pés quando tem de ficar sentado(a) durante muito tempo?",
      "…se sente excessivamente ativo(a) e compelido(a) a fazer coisas, como se fosse movido(a) por um motor?",
    ],
    scoring: "asrs",
    bands: [
      { min: 0, label: "Poucos sinais", text: "As suas respostas não são típicas de PHDA. Se sente que a atenção, a organização ou a impulsividade lhe causam dificuldades, uma conversa com um(a) profissional pode ajudar a perceber o que se passa." },
      { min: 4, label: "Sinais compatíveis com PHDA", text: "As suas respostas são compatíveis com sintomas de PHDA em adultos. Isto não é um diagnóstico, mas justifica uma avaliação clínica aprofundada." },
    ],
    areaSlug: "phda-adultos",
    source: "Kessler RC, Adler L, Ames M, et al. The World Health Organization Adult ADHD Self-Report Scale (ASRS). Psychol Med. 2005;35(2):245-256.",
  },
];

/**
 * ASRS Part A: items 1–3 count when answered "Às vezes" (2) or more,
 * items 4–6 when "Frequentemente" (3) or more. 4+ → consistent with ADHD.
 */
export const ASRS_THRESHOLDS = [2, 2, 2, 3, 3, 3];
