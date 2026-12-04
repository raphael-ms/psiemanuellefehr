// One landing page per area of help, served at /terapia/<slug>/.
// The homepage "Como posso ajudar" cards link here (see services.ts).
// DRAFT: clinical wording to be reviewed by Emanuelle before publishing.
import type { FaqEntry } from "./faq";

export interface AreaPage {
  slug: string;
  /** Short name, used in cards and breadcrumbs */
  name: string;
  /** Visible H1 */
  title: string;
  /** <title> and og:title */
  seoTitle: string;
  description: string;
  lead: string;
  /** Condition name for MedicalWebPage.about */
  condition: string;
  signsHeading: string;
  signs: string[];
  helpHeading: string;
  help: string[];
  faq: FaqEntry[];
  /** Related self-test in /testes/ */
  testSlug?: string;
  /** Related blog article slug */
  articleSlug?: string;
}

export const AREA_PAGES: AreaPage[] = [
  {
    slug: "ansiedade",
    name: "Ansiedade",
    title: "Terapia online para a ansiedade",
    seoTitle: "Psicóloga Online para Ansiedade | Terapia em Português",
    description:
      "Acompanhamento psicológico online para a ansiedade, com Terapia Cognitivo-Comportamental. Sessões em português, onde quer que viva. Videochamada inicial gratuita.",
    lead: "Quando a mente não para, as preocupações se acumulam e o corpo não descansa, a ansiedade deixa de ser um sinal útil e passa a ocupar espaço demais na sua vida. A boa notícia é que a ansiedade responde muito bem a tratamento psicológico.",
    condition: "Ansiedade",
    signsHeading: "Sinais de que a ansiedade está a pesar",
    signs: [
      "Preocupações constantes, difíceis de controlar, sobre trabalho, saúde, família ou dinheiro",
      "Tensão muscular, aperto no peito, coração acelerado ou falta de ar sem causa física",
      "Dificuldade em adormecer porque a cabeça não desliga",
      "Evitar situações, pessoas ou lugares por medo do que possa acontecer",
      "Irritabilidade, cansaço e dificuldade de concentração",
      "Ataques de pânico ou a sensação de que algo terrível vai acontecer",
    ],
    helpHeading: "Como a terapia ajuda",
    help: [
      "A Terapia Cognitivo-Comportamental (TCC) é considerada um tratamento de primeira linha para as perturbações de ansiedade. Em conjunto, identificamos os pensamentos que alimentam o ciclo da preocupação, os comportamentos de evitamento que o mantêm e as situações que o desencadeiam.",
      "A partir daí, construímos estratégias concretas: técnicas de regulação emocional e respiração, reestruturação de pensamentos catastróficos, e exposição gradual e segura àquilo que tem evitado. Quando faz sentido, integro também a ACT, para aprender a conviver com o desconforto sem deixar que ele decida por si.",
    ],
    faq: [
      {
        q: "Quanto tempo demora o tratamento da ansiedade?",
        a: "Depende de cada pessoa e da intensidade dos sintomas. Muitas pessoas notam melhorias nas primeiras semanas, à medida que aprendem estratégias práticas. Um acompanhamento com TCC dura tipicamente entre alguns meses e um ano, e o ritmo é sempre combinado consigo.",
      },
      {
        q: "A terapia online funciona para a ansiedade?",
        a: "Sim. Os estudos mostram que a TCC por videochamada tem uma eficácia equivalente à presencial para a ansiedade. Para muitas pessoas é até mais fácil começar a partir de casa, num ambiente onde se sentem seguras.",
      },
      {
        q: "Preciso de medicação para a ansiedade?",
        a: "Nem sempre. A psicoterapia é eficaz por si só em muitos casos. Quando os sintomas são intensos, pode ser útil uma avaliação médica em paralelo, e posso orientá-lo(a) nesse sentido. A decisão sobre medicação cabe sempre a um médico.",
      },
    ],
    testSlug: "ansiedade-gad-7",
  },
  {
    slug: "depressao",
    name: "Depressão",
    title: "Terapia online para a depressão",
    seoTitle: "Psicóloga Online para Depressão | Terapia em Português",
    description:
      "Acompanhamento psicológico online para a depressão, com Terapia Cognitivo-Comportamental e ACT. Sessões em português para Portugal e para quem vive no estrangeiro.",
    lead: "Quando tudo parece pesado, sem energia nem vontade, e falta sentido no dia a dia, pode ser mais do que uma fase. A depressão é tratável e não precisa de a enfrentar sozinho(a).",
    condition: "Depressão",
    signsHeading: "Sinais a que vale a pena estar atento(a)",
    signs: [
      "Tristeza, vazio ou desânimo na maior parte dos dias, durante semanas",
      "Perda de interesse ou prazer em coisas de que gostava",
      "Cansaço constante, mesmo depois de descansar",
      "Alterações no sono ou no apetite",
      "Sentimentos de culpa, de inutilidade ou de ser um peso para os outros",
      "Dificuldade em concentrar-se ou em tomar decisões",
    ],
    helpHeading: "Como a terapia ajuda",
    help: [
      "Na terapia, começamos por compreender o que está a acontecer consigo: o seu contexto, a sua história e o que mantém o humor em baixo. Com a TCC, trabalhamos os pensamentos autocríticos e a forma como a depressão vai reduzindo a atividade, o que por sua vez agrava o humor.",
      "Aos poucos, reintroduzimos atividades com significado (ativação comportamental), desenvolvemos uma relação mais gentil consigo e reconstruímos ligação aos seus valores. O ritmo é sempre o seu: pequenos passos contam.",
    ],
    faq: [
      {
        q: "Como sei se é depressão ou apenas uma fase difícil?",
        a: "A diferença está sobretudo na duração e no impacto. Se os sintomas duram mais de duas semanas e afetam o trabalho, as relações ou o autocuidado, vale a pena procurar uma avaliação. Pode começar pelo questionário PHQ-9 disponível neste site, que não substitui uma avaliação, mas ajuda a pôr em palavras o que sente.",
      },
      {
        q: "A terapia online é adequada para a depressão?",
        a: "Sim, para a maioria das situações. A psicoterapia online tem eficácia comparável à presencial. Em situações de risco, a prioridade é garantir apoio presencial e de emergência, e ajudo a encontrá-lo.",
      },
      {
        q: "E se eu estiver a ter pensamentos de me magoar?",
        a: "Procure ajuda imediata: ligue 112 em caso de perigo, ou a linha SNS 24 (808 24 24 24) para aconselhamento psicológico. Não é fraqueza pedir ajuda, e estes pensamentos podem ser tratados.",
      },
    ],
    testSlug: "depressao-phq-9",
  },
  {
    slug: "phda-adultos",
    name: "PHDA e neurodiversidade",
    title: "PHDA em adultos e neurodiversidade",
    seoTitle: "PHDA em Adultos | Psicóloga Online em Português",
    description:
      "Apoio psicológico online para adultos com PHDA (TDAH) ou suspeita de PHDA. Compreender o seu funcionamento e encontrar estratégias práticas. Sessões em português.",
    lead: "Muitos adultos só descobrem que têm PHDA depois de anos a sentirem que \"não se esforçam o suficiente\". Compreender o seu funcionamento muda a forma como se vê, e abre espaço para estratégias que realmente funcionam para si.",
    condition: "Perturbação de Hiperatividade e Défice de Atenção (PHDA)",
    signsHeading: "Sinais frequentes de PHDA em adultos",
    signs: [
      "Dificuldade em começar ou em terminar tarefas, sobretudo as aborrecidas",
      "Esquecer compromissos, perder objetos, atrasos frequentes",
      "Sentir-se sobrecarregado(a) com organização, prazos e burocracias",
      "Inquietação interna, dificuldade em estar parado(a) ou em relaxar",
      "Impulsividade nas decisões, nas palavras ou nos gastos",
      "Hiperfoco em temas de interesse e grande dificuldade com o resto",
    ],
    helpHeading: "Como a terapia ajuda",
    help: [
      "O acompanhamento começa por compreender o seu perfil: onde estão as dificuldades e também os pontos fortes. A TCC adaptada à PHDA tem boa evidência em adultos e foca-se em estratégias concretas de organização, gestão do tempo e regulação emocional.",
      "Trabalhamos também o impacto que anos de críticas e frustração podem ter tido na autoestima. A abordagem é neuroafirmativa: o objetivo não é \"corrigir\" quem é, mas encontrar formas de funcionar que façam sentido para si. Quando é necessário um diagnóstico formal ou medicação, oriento para a avaliação médica adequada.",
    ],
    faq: [
      {
        q: "Faz diagnóstico de PHDA?",
        a: "O diagnóstico de PHDA em adultos envolve uma avaliação clínica aprofundada e, quando se considera medicação, um médico psiquiatra. Posso ajudar a compreender os sintomas, fazer uma avaliação inicial e orientá-lo(a) para o diagnóstico formal, acompanhando-o(a) antes e depois.",
      },
      {
        q: "É possível ter PHDA sem hiperatividade?",
        a: "Sim. Na apresentação predominantemente desatenta, a hiperatividade é pouco visível ou sentida apenas como inquietação interna. É uma das razões pelas quais muitas mulheres e adultos só são identificados mais tarde.",
      },
      {
        q: "A terapia online funciona para quem tem PHDA?",
        a: "Para muitas pessoas, sim, e até facilita: não há deslocações, as sessões encaixam melhor na rotina e é fácil partilhar no ecrã agendas e ferramentas que usamos em conjunto.",
      },
    ],
    testSlug: "phda-adultos-asrs",
    articleSlug: "tenho-perturbacao-de-deficit-de-atencao-e-hiperatividade",
  },
  {
    slug: "autoestima",
    name: "Autoestima",
    title: "Terapia online para a autoestima",
    seoTitle: "Terapia para a Autoestima | Psicóloga Online em Português",
    description:
      "Acompanhamento psicológico online para fortalecer a autoestima e reduzir a autocrítica. Terapia Cognitivo-Comportamental e Terapia do Esquema, em português.",
    lead: "A forma como fala consigo mesmo(a) influencia as suas escolhas, as suas relações e a forma como vive. Construir uma relação mais gentil consigo não é egoísmo: é a base para tudo o resto.",
    condition: "Baixa autoestima",
    signsHeading: "Quando a autoestima está fragilizada",
    signs: [
      "Uma voz interna muito crítica, que raramente reconhece o que faz bem",
      "Dificuldade em dizer não e em estabelecer limites",
      "Comparação constante com os outros",
      "Medo de errar, perfeccionismo ou adiar por receio de não estar à altura",
      "Sentir que precisa da aprovação dos outros para se sentir bem",
    ],
    helpHeading: "Como a terapia ajuda",
    help: [
      "Na terapia, olhamos para as crenças que tem sobre si próprio(a) e para a sua origem. A TCC ajuda a questionar a autocrítica e a construir uma visão mais equilibrada, enquanto a Terapia do Esquema permite compreender padrões que vêm de longe e que continuam a repetir-se.",
      "Trabalhamos também competências práticas: comunicação assertiva, limites saudáveis e autocompaixão, para que a mudança se note no dia a dia.",
    ],
    faq: [
      {
        q: "É possível mudar a autoestima em adulto?",
        a: "Sim. A autoestima não é fixa: forma-se a partir das experiências e pode ser fortalecida com trabalho consistente. Muitas pessoas notam mudanças na forma como se tratam ao fim de algumas semanas de terapia.",
      },
      {
        q: "Qual a diferença entre autoestima e autoconfiança?",
        a: "A autoconfiança refere-se à crença nas suas capacidades para fazer algo específico. A autoestima é mais profunda: é o valor que reconhece em si, independentemente do desempenho. Na terapia trabalhamos as duas.",
      },
    ],
    articleSlug: "autoestima-como-fortalecer",
  },
  {
    slug: "relacoes",
    name: "Relações e vínculos",
    title: "Terapia online para relações e vínculos",
    seoTitle: "Psicóloga Online para Relações e Vínculos | Em Português",
    description:
      "Apoio psicológico online para desafios nas relações amorosas, familiares e interpessoais. Compreender padrões relacionais e comunicar melhor. Sessões em português.",
    lead: "As relações são uma das maiores fontes de bem-estar e também de sofrimento. Quando os mesmos conflitos se repetem, ou quando é difícil confiar e sentir-se seguro(a) com os outros, a terapia ajuda a perceber porquê e a fazer diferente.",
    condition: "Dificuldades relacionais",
    signsHeading: "Quando pode ser útil procurar apoio",
    signs: [
      "Conflitos que se repetem com o(a) parceiro(a), família ou colegas",
      "Medo de abandono, ciúme ou necessidade constante de confirmação",
      "Dificuldade em criar proximidade ou em confiar",
      "Sentir que se perde de si próprio(a) dentro das relações",
      "Questões ligadas à intimidade e à sexualidade",
      "Separações, lutos ou mudanças na estrutura familiar",
    ],
    helpHeading: "Como a terapia ajuda",
    help: [
      "O acompanhamento é individual e foca-se na forma como se relaciona. Com a Terapia do Esquema, identificamos padrões emocionais formados cedo, que se ativam nas relações atuais. Com a TCC e a ACT, trabalhamos a comunicação, os limites e a gestão das emoções nos momentos de conflito.",
      "O objetivo é que consiga construir relações mais seguras e equilibradas, a começar pela relação consigo.",
    ],
    faq: [
      {
        q: "Faz terapia de casal?",
        a: "O acompanhamento que ofereço é individual. Muitas questões relacionais podem ser trabalhadas em terapia individual, com impacto direto na relação. Se a terapia de casal for mais indicada, posso ajudar a encontrar uma resposta adequada.",
      },
      {
        q: "Porque é que repito sempre o mesmo tipo de relação?",
        a: "Muitas vezes há padrões aprendidos cedo, a que a Terapia do Esquema chama esquemas, que nos levam a escolher ou a reagir de formas familiares, mesmo quando nos fazem mal. Reconhecê-los é o primeiro passo para os mudar.",
      },
    ],
    articleSlug: "conexao-emocional",
  },
  {
    slug: "emigracao",
    name: "Emigração e mudança",
    title: "Apoio psicológico na emigração e na mudança",
    seoTitle: "Psicóloga para Emigrantes | Terapia Online em Português",
    description:
      "Apoio psicológico online, em português, para quem emigrou ou está a viver uma grande mudança. Saudade, adaptação cultural, solidão e identidade. Psicologia Intercultural.",
    lead: "Mudar de país é uma das maiores transições que se pode viver. Mesmo quando é uma escolha desejada, traz perdas, saudade e a exigência de se adaptar a uma nova língua, cultura e rotina, muitas vezes sem a rede de apoio de sempre.",
    condition: "Stress de aculturação",
    signsHeading: "Desafios comuns de quem vive fora",
    signs: [
      "Saudade, solidão e sensação de não pertencer a lado nenhum",
      "Cansaço de viver noutra língua, sobretudo para falar de emoções",
      "Choque cultural no trabalho, nas relações ou na parentalidade",
      "Culpa por estar longe da família, especialmente em momentos difíceis",
      "Dúvidas sobre ficar ou regressar",
      "Perda de estatuto profissional ou recomeçar do zero",
    ],
    helpHeading: "Como a terapia ajuda",
    help: [
      "A Psicologia Intercultural reconhece que a cultura e a migração moldam a forma como sentimos e nos relacionamos. Fazer terapia na sua língua materna permite falar das emoções com mais nuance e menos esforço, algo que muitas pessoas que vivem fora sentem falta.",
      "Trabalhamos a adaptação, o luto migratório, a construção de uma nova rede de apoio e a integração das duas (ou mais) culturas que agora fazem parte de si.",
    ],
    faq: [
      {
        q: "Posso fazer terapia consigo se viver fora de Portugal?",
        a: "Sim. As sessões são online e em português, para portugueses e brasileiros que vivem em qualquer país. Basta um local privado e uma ligação à internet estável.",
      },
      {
        q: "Porque fazer terapia em português se já falo a língua do país?",
        a: "Falar de emoções numa segunda língua costuma criar distância: é mais difícil encontrar as palavras certas e sentir que é verdadeiramente compreendido(a). Na língua materna, o trabalho emocional tende a ser mais profundo e natural.",
      },
    ],
  },
];

export const areaPageBySlug = (slug: string) => AREA_PAGES.find((a) => a.slug === slug);
