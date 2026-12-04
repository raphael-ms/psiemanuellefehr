// Landing pages for Portuguese speakers (Brazilians and Portuguese) living abroad.
// Emanuelle is Brazilian, registered in Portugal (OPP), hence "psicóloga brasileira".
// Served at /psicologa-brasileira/<slug>/.
// Each page needs genuinely country-specific text (local context, time zone,
// language barrier) so Google doesn't treat them as duplicates.
// DRAFT: the "localSystem" paragraphs describe public mental-health access in
// each country in general terms; Emanuelle should confirm them before publishing.
import type { FaqEntry } from "./faq";

export interface CountryPage {
  slug: string;
  /** "Suíça" */
  country: string;
  /** English name for schema.org areaServed */
  countryEn: string;
  /** "na Suíça", "no Luxemburgo", "em França" */
  inCountry: string;
  /** Short note on time difference to Lisbon */
  timezone: string;
  /** Local languages a Portuguese speaker has to navigate */
  localLanguages: string;
  intro: string;
  localSystem: string;
  /** Example cities, used in copy and FAQ */
  cities: string;
  faq: FaqEntry[];
}

const sharedFaq = (c: { inCountry: string; timezone: string }): FaqEntry[] => [
  {
    q: `É possível fazer terapia com uma psicóloga brasileira vivendo ${c.inCountry}?`,
    a: `Sim. As sessões decorrem por videochamada, em português, e pode participar a partir de casa ${c.inCountry}. Só precisa de um local privado e de uma ligação à internet estável.`,
  },
  {
    q: "Em que horário são as consultas?",
    a: `As consultas decorrem de segunda a sexta, entre as 9h e as 20h (hora de Lisboa). ${c.timezone} Combinamos o horário que funciona melhor para si.`,
  },
  {
    q: "Como funciona a primeira consulta?",
    a: "Começamos com uma videochamada gratuita de 15 minutos, sem compromisso, para se familiarizar comigo e com o formato online. Depois, as sessões de psicoterapia têm cerca de 50 minutos.",
  },
];

export const COUNTRY_PAGES: CountryPage[] = [
  {
    slug: "suica",
    country: "Suíça",
    countryEn: "Switzerland",
    inCountry: "na Suíça",
    timezone: "A Suíça está uma hora à frente de Portugal, por isso os horários ao fim do dia costumam ser os mais procurados.",
    localLanguages: "alemão, francês ou italiano",
    cities: "Genebra, Lausanne, Zurique, Berna ou Lucerna",
    intro:
      "A comunidade portuguesa na Suíça é uma das maiores da Europa, e muitos brasileiros também vivem e trabalham no país. Entre o ritmo exigente do trabalho, o custo de vida e a distância da família, não é raro sentir que falta um espaço para cuidar da saúde mental na própria língua.",
    localSystem:
      "Na Suíça, o acesso à psicoterapia comparticipada pelo seguro de saúde depende normalmente de prescrição médica e de profissionais reconhecidos no país, e as sessões decorrem na língua do cantão. As sessões comigo são particulares e em português, sem necessidade de prescrição.",
    faq: [],
  },
  {
    slug: "luxemburgo",
    country: "Luxemburgo",
    countryEn: "Luxembourg",
    inCountry: "no Luxemburgo",
    timezone: "O Luxemburgo está uma hora à frente de Portugal.",
    localLanguages: "luxemburguês, francês ou alemão",
    cities: "Cidade do Luxemburgo, Esch-sur-Alzette ou Differdange",
    intro:
      "O Luxemburgo tem, proporcionalmente, uma das maiores comunidades portuguesas do mundo. Ainda assim, viver entre várias línguas no dia a dia pode tornar difícil encontrar um espaço onde falar de emoções seja natural.",
    localSystem:
      "No Luxemburgo existe acompanhamento psicoterapêutico no sistema local, mas encontrar um(a) profissional que fale português e tenha disponibilidade nem sempre é fácil. As sessões comigo são particulares, online e em português.",
    faq: [],
  },
  {
    slug: "franca",
    country: "França",
    countryEn: "France",
    inCountry: "em França",
    timezone: "França está uma hora à frente de Portugal.",
    localLanguages: "francês",
    cities: "Paris, Lyon, Bordéus, Toulouse ou Marselha",
    intro:
      "França acolhe uma das maiores comunidades portuguesas fora de Portugal, incluindo várias gerações de lusodescendentes. Para quem chegou há pouco ou para quem cresceu entre duas culturas, a terapia em português pode ser um espaço de reencontro.",
    localSystem:
      "Em França existem programas de comparticipação de consultas de psicologia, mas exigem profissionais registados no sistema francês e as sessões decorrem em francês. As sessões comigo são particulares, online e em português.",
    faq: [],
  },
  {
    slug: "reino-unido",
    country: "Reino Unido",
    countryEn: "United Kingdom",
    inCountry: "no Reino Unido",
    timezone: "O Reino Unido tem o mesmo fuso horário de Portugal continental, o que facilita encontrar horários.",
    localLanguages: "inglês",
    cities: "Londres, Manchester, Jersey, Guernsey ou Norwich",
    intro:
      "Muitos portugueses e brasileiros construíram vida no Reino Unido. Mesmo com um bom nível de inglês, falar de emoções numa segunda língua pode ser cansativo e deixar a sensação de não se ser totalmente compreendido(a).",
    localSystem:
      "No Reino Unido, o acesso à terapia pelo NHS faz-se normalmente através do médico de família ou por autorreferenciação, muitas vezes com listas de espera e sempre em inglês. As sessões comigo são particulares, online e em português.",
    faq: [],
  },
  {
    slug: "paises-baixos",
    country: "Países Baixos",
    countryEn: "Netherlands",
    inCountry: "nos Países Baixos",
    timezone: "Os Países Baixos estão uma hora à frente de Portugal.",
    localLanguages: "neerlandês",
    cities: "Amesterdão, Roterdão, Haia, Utrecht ou Eindhoven",
    intro:
      "Cada vez mais portugueses e brasileiros vivem nos Países Baixos, muitos em contextos internacionais exigentes. Entre o clima, a cultura direta e a distância da família, a adaptação pode pesar mais do que se esperava.",
    localSystem:
      "Nos Países Baixos, o acesso à saúde mental comparticipada passa normalmente pelo médico de família (huisarts), e as listas de espera podem ser longas. As sessões comigo são particulares, online e em português, sem necessidade de referenciação.",
    faq: [],
  },
  {
    slug: "dinamarca",
    country: "Dinamarca",
    countryEn: "Denmark",
    inCountry: "na Dinamarca",
    timezone: "A Dinamarca está uma hora à frente de Portugal.",
    localLanguages: "dinamarquês",
    cities: "Copenhaga, Aarhus, Odense ou Aalborg",
    intro:
      "Viver na Dinamarca traz qualidade de vida, mas também desafios conhecidos de quem chega: invernos longos e escuros, uma cultura mais reservada e a dificuldade em construir amizades próximas. A solidão e o desânimo sazonal são queixas frequentes.",
    localSystem:
      "Na Dinamarca, as consultas de psicologia comparticipadas dependem normalmente de referenciação pelo médico de família e decorrem em dinamarquês ou inglês. As sessões comigo são particulares, online e em português.",
    faq: [],
  },
].map((c) => ({ ...c, faq: [...c.faq, ...sharedFaq(c)] }));

export const countryPageBySlug = (slug: string) => COUNTRY_PAGES.find((c) => c.slug === slug);
