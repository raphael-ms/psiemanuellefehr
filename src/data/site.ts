import { EMAIL, LINKEDIN_URL, WHATSAPP_URL } from "./contact";

export const SITE = {
  language: "pt-PT",
  name: "Emanuelle Fehr · Psicóloga",
  title: "Psicóloga Online | Terapia Cognitivo-Comportamental | Emanuelle Fehr",
  titleTemplate: "%s | Emanuelle Fehr",
  description:
    "Psicóloga clínica com atendimento online em português. Especializada em TCC, ACT e Terapia do Esquema para ansiedade, depressão, autoestima e neurodiversidade. Registada OPP Nº 27145 e ERS E173632.",
  author: "Emanuelle Fehr",
  bio: "Psicóloga Clínica (OPP Nº 27145), Mestre pela Universidade de Coimbra, especializada em TCC, ACT e Terapia do Esquema. Atendimento online em português para Portugal e diáspora.",
  social: { linkedin: LINKEDIN_URL, mail: `mailto:${EMAIL}` },
  ogImage: "/og-image.jpg",
  themeColor: "#234634",
  googleSiteVerification: "l6cC7Q-QvO0ehFInMUDsweWJxlJOabT7DNdsZsnhaBM",
  gaMeasurementId: "G-0Z5YJD8CL6",
};

export const NAVIGATION = {
  header: [
    { label: "Sobre Mim", url: "/about/" },
    { label: "Psicoterapia Online", url: "/online-therapy/" },
    { label: "Rastreio de Sintomas", url: "/testes/" },
    { label: "Blog", url: "/blog/" },
  ],
  cta: { label: "Marcar consulta", url: WHATSAPP_URL },
  footer: [
    "Ordem dos Psicólogos Portugueses nº 27145",
    "Entidade Reguladora da Saúde E173632",
  ],
};
