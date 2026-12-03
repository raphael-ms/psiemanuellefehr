// Single source for the FAQ: rendered visibly by <Faq /> and as JSON-LD by
// <FAQPageSchema />. Google requires FAQ structured data to match visible text.
export interface FaqEntry {
  q: string;
  a: string;
}

export const FAQ: FaqEntry[] = [
  {
    q: "Como funciona a primeira consulta?",
    a: "O processo começa com uma videochamada introdutória gratuita de 15 minutos, para conhecer a psicóloga e o formato do acompanhamento, sem compromisso. As sessões de psicoterapia têm cerca de 50 minutos e são construídas de forma colaborativa, com uma avaliação inicial das necessidades e objetivos de cada pessoa, respeitando sempre o seu ritmo.",
  },
  {
    q: "Quanto tempo dura uma sessão de psicoterapia online?",
    a: "As sessões têm uma duração de cerca de 50 minutos e decorrem por videochamada. A frequência é combinada consigo: pode ser semanal ou mais espaçada, conforme cada caso.",
  },
  {
    q: "A psicoterapia online é tão eficaz quanto a presencial?",
    a: "Sim. Diversos estudos científicos, incluindo meta-análises publicadas em revistas internacionais, mostram que a psicoterapia online tem uma eficácia equivalente à presencial para a ansiedade, a depressão e as perturbações do humor. A modalidade é reconhecida pela Ordem dos Psicólogos Portugueses (OPP) e pela American Psychological Association (APA) como uma forma válida e segura de acompanhamento psicológico.",
  },
  {
    q: "Vivo fora de Portugal. Posso fazer terapia consigo?",
    a: "Sim. As sessões são online e em português, para quem vive em Portugal e para portugueses e brasileiros da diáspora, onde quer que estejam. Só precisa de um local tranquilo e privado e de uma ligação à internet estável.",
  },
  {
    q: "As sessões são confidenciais?",
    a: "Sim. Toda a informação partilhada em contexto terapêutico está protegida pelo sigilo profissional, nos termos do Código Deontológico da Ordem dos Psicólogos Portugueses. O sigilo só pode ser quebrado nos casos expressamente previstos na lei.",
  },
  {
    q: "O que é a Terapia Cognitivo-Comportamental (TCC)?",
    a: "A TCC é uma abordagem psicológica baseada em evidência científica, desenvolvida por Aaron T. Beck nos anos 1960. Trabalha a relação entre pensamentos, emoções e comportamentos, ajudando a identificar padrões que causam sofrimento e a desenvolver estratégias mais adaptativas. É um tratamento de primeira linha para a ansiedade, a depressão, a PHDA e as fobias.",
  },
];
