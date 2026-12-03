// JSON-LD structured data, rendered by <JsonLd />.
import { EMAIL, PHONE_E164, SITE_URL } from "./contact";
import { FAQ } from "./faq";

export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Emanuelle Fehr - Psicóloga Online",
    description: "Psicoterapia online com Terapia Cognitivo-Comportamental em Portugal e para a diáspora lusófona.",
    inLanguage: "pt-PT",
    publisher: { "@id": `${SITE_URL}/#person` },
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/?s={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
}

export function localBusinessSchema(props: { name?: string; description?: string; url?: string } = {}) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "@id": `${SITE_URL}/#organization`,
    name: props.name || "Emanuelle Fehr - Psicóloga",
    description:
      props.description ||
      "Serviços de psicoterapia online com especialização em Terapia Cognitivo-Comportamental para ansiedade, depressão, PHDA e autoestima.",
    url: props.url || SITE_URL,
    telephone: PHONE_E164,
    email: EMAIL,
    priceRange: "€€",
    medicalSpecialty: "https://schema.org/Psychiatric",
    logo: { "@type": "ImageObject", url: `${SITE_URL}/emanuelle-fehr-profile.avif`, width: 400, height: 400 },
    image: `${SITE_URL}/emanuelle-fehr-profile.avif`,
    areaServed: [
      { "@type": "Country", name: "Portugal" },
      { "@type": "Country", name: "Netherlands" },
      { "@type": "Country", name: "Denmark" },
      { "@type": "Country", name: "Switzerland" },
    ],
    availableService: [
      { "@type": "MedicalTherapy", name: "Terapia Cognitivo-Comportamental (TCC)" },
      { "@type": "MedicalTherapy", name: "ACT – Terapia de Aceitação e Compromisso" },
      { "@type": "MedicalTherapy", name: "Terapia do Esquema" },
      { "@type": "MedicalTherapy", name: "Psicologia Intercultural" },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5",
      reviewCount: "4",
      bestRating: "5",
      worstRating: "1",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "20:00",
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      availableLanguage: "Portuguese",
      url: "https://api.whatsapp.com/message/X7NOGR2DKCOYP1",
    },
    sameAs: ["https://www.instagram.com/manufehr/", "https://www.linkedin.com/in/emanuelle-fehr-ba3146226/"],
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "license",
      name: "Entidade Reguladora da Saúde",
      identifier: "E173632",
      recognizedBy: { "@type": "Organization", name: "Entidade Reguladora da Saúde (ERS)", url: "https://www.ers.pt" },
    },
    founder: { "@id": `${SITE_URL}/#person` },
  };
}

export function personSchema(props: { description?: string } = {}) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: "Emanuelle Fehr",
    url: SITE_URL,
    image: `${SITE_URL}/emanuelle-fehr-profile.avif`,
    description:
      props.description ||
      "Psicóloga clínica especialista em Terapia Cognitivo-Comportamental, ACT e Terapia de Esquemas. Atendimento online em português.",
    jobTitle: "Psicóloga Clínica",
    knowsAbout: [
      "Psicologia Clínica",
      "Terapia Cognitivo-Comportamental",
      "ACT – Terapia de Aceitação e Compromisso",
      "Terapia do Esquema",
      "Psicologia Intercultural",
      "Ansiedade",
      "Depressão",
      "PHDA",
      "Autoestima",
      "Neurodiversidade",
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "license",
        name: "Ordem dos Psicólogos Portugueses",
        identifier: "27145",
        recognizedBy: { "@type": "Organization", name: "Ordem dos Psicólogos Portugueses", url: "https://www.ordemdospsicologos.pt" },
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "license",
        name: "Entidade Reguladora da Saúde",
        identifier: "E173632",
        recognizedBy: { "@type": "Organization", name: "Entidade Reguladora da Saúde", url: "https://www.ers.pt" },
      },
    ],
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Universidade de Coimbra", url: "https://www.uc.pt" },
      { "@type": "EducationalOrganization", name: "CRIAP – Centro de Referência e Investigação em Psicologia" },
    ],
    knowsLanguage: [{ "@type": "Language", name: "Portuguese", alternateName: "pt" }],
    sameAs: [
      "https://www.instagram.com/manufehr/",
      "https://www.linkedin.com/in/emanuelle-fehr-ba3146226/",
      "https://www.ordemdospsicologos.pt/pt/membros",
    ],
    worksFor: { "@id": `${SITE_URL}/#organization` },
  };
}

// Must be rendered only on pages that also render the visible <Faq /> section.
export function faqPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

export function blogPostingSchema(props: {
  title: string;
  description: string;
  image?: string;
  datePublished: string;
  url: string;
  keywords?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: props.title,
    description: props.description,
    ...(props.image && { image: props.image }),
    datePublished: props.datePublished,
    dateModified: props.datePublished,
    author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Emanuelle Fehr" },
    url: props.url,
    ...(props.keywords && { keywords: props.keywords.join(", ") }),
  };
}
