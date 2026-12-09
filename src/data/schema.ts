// JSON-LD structured data, rendered by <JsonLd />.
import { BOOKING_URL, EMAIL, PHONE_E164, SITE_URL } from "./contact";
import { FAQ, type FaqEntry } from "./faq";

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
  };
}

export function localBusinessSchema(props: { description?: string } = {}) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "@id": `${SITE_URL}/#organization`,
    name: "Emanuelle Fehr - Psicóloga",
    description:
      props.description ||
      "Serviços de psicoterapia online com especialização em Terapia Cognitivo-Comportamental para ansiedade, depressão, PHDA e autoestima.",
    url: SITE_URL,
    telephone: PHONE_E164,
    email: EMAIL,
    priceRange: "€€",
    logo: { "@type": "ImageObject", url: `${SITE_URL}/emanuelle-fehr-profile.avif`, width: 400, height: 400 },
    image: `${SITE_URL}/emanuelle-fehr-profile.avif`,
    areaServed: [
      { "@type": "Country", name: "Portugal" },
      { "@type": "Country", name: "Netherlands" },
      { "@type": "Country", name: "Denmark" },
      { "@type": "Country", name: "Switzerland" },
      { "@type": "Country", name: "Luxembourg" },
      { "@type": "Country", name: "France" },
      { "@type": "Country", name: "United Kingdom" },
    ],
    availableService: [
      { "@type": "MedicalTherapy", name: "Terapia Cognitivo-Comportamental (TCC)" },
      { "@type": "MedicalTherapy", name: "ACT – Terapia de Aceitação e Compromisso" },
      { "@type": "MedicalTherapy", name: "Terapia do Esquema" },
      { "@type": "MedicalTherapy", name: "Psicologia Intercultural" },
    ],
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
    // Online booking (Paciengo agenda); WhatsApp stays the contact point above
    potentialAction: {
      "@type": "ReserveAction",
      name: "Agendar sessão de psicoterapia online",
      target: {
        "@type": "EntryPoint",
        urlTemplate: BOOKING_URL,
        inLanguage: "pt-PT",
        actionPlatform: ["https://schema.org/DesktopWebPlatform", "https://schema.org/MobileWebPlatform"],
      },
      result: { "@type": "Reservation", name: "Sessão experimental gratuita (15 min) ou sessão de psicoterapia (50 min)" },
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

// Must be rendered only on pages that also render the visible <Faq /> section
// with the same items.
export function faqPageSchema(items: FaqEntry[] = FAQ) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({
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
    inLanguage: "pt-PT",
    mainEntityOfPage: { "@type": "WebPage", "@id": props.url },
    url: props.url,
    author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Emanuelle Fehr", url: `${SITE_URL}/about/` },
    publisher: { "@id": `${SITE_URL}/#person` },
    ...(props.keywords && { keywords: props.keywords.join(", ") }),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: item.url })),
  };
}

/** A health-information page (condition, self-test, or service page). */
export function medicalWebPageSchema(props: {
  name: string;
  description: string;
  url: string;
  /** Condition the page is about, e.g. "Ansiedade" */
  about?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: props.name,
    description: props.description,
    url: props.url,
    inLanguage: "pt-PT",
    ...(props.about && { about: { "@type": "MedicalCondition", name: props.about } }),
    author: { "@id": `${SITE_URL}/#person` },
    reviewedBy: { "@id": `${SITE_URL}/#person` },
    publisher: { "@id": `${SITE_URL}/#person` },
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };
}

/** The online therapy service as offered to people living in a given country. */
export function serviceSchema(props: { name: string; description: string; url: string; country: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: props.name,
    description: props.description,
    url: props.url,
    serviceType: "Psicoterapia online em português",
    availableChannel: { "@type": "ServiceChannel", serviceUrl: props.url, name: "Videochamada" },
    areaServed: { "@type": "Country", name: props.country },
    provider: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "pt-PT",
  };
}
