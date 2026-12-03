import React from "react";
import {
  AboutSection,
  HeroSection,
  Page,
  Seo,
} from "gatsby-theme-portfolio-minimal";
import { ContactSection } from "../gatsby-theme-portfolio-minimal/sections/Contact";
import { AreasSection, StepsSection } from "../gatsby-theme-portfolio-minimal/components/Services";
import { Faq } from "../gatsby-theme-portfolio-minimal/components/Faq";
import { TestimonialSection } from "../gatsby-theme-portfolio-minimal/sections/Testimonials";
import { InstagramReels } from "../gatsby-theme-portfolio-minimal/components/InstagramReels";
import { IntroVideo } from "../gatsby-theme-portfolio-minimal/components/IntroVideo";
import { LocalBusinessSchema, PersonSchema, WebSiteSchema, FAQPageSchema } from "../gatsby-theme-portfolio-minimal/components/Schema";
import { FloatingWhatsAppButton } from "../gatsby-theme-portfolio-minimal/components/FloatingWhatsAppButton";
import { EMAIL, ERS_URL, OPP_VERIFY_URL, PHONE_E164, SITE_URL } from "../gatsby-theme-portfolio-minimal/data/contact";
import * as classes from "./index.module.css";

export default function IndexPage() {
  return (
    <>
      <Seo
        title="Psicóloga Online | Terapia Cognitivo-Comportamental | Emanuelle Fehr"
        description="Psicóloga clínica com atendimento online em português. Terapia Cognitivo-Comportamental para ansiedade, depressão, autoestima e relacionamentos."
        noIndex={false}
      />
      <WebSiteSchema />
      <LocalBusinessSchema
        name="Emanuelle Fehr - Psicóloga"
        description="Serviços de psicoterapia online com especialização em Terapia Cognitivo-Comportamental para ansiedade, depressão, PHDA e autoestima."
        url={SITE_URL}
        telephone={PHONE_E164}
        email={EMAIL}
      />
      <PersonSchema
        name="Emanuelle Fehr"
        description="Psicóloga clínica especialista em Terapia Cognitivo-Comportamental, ACT e Terapia de Esquemas. Atendimento online em português."
      />
      <FAQPageSchema />
      <Page>
        <HeroSection sectionId="hero" />

        <ul className={classes.TrustBar} aria-label="Credenciais profissionais">
          <li>
            <a href={OPP_VERIFY_URL} target="_blank" rel="noopener noreferrer">
              Registada na OPP nº 27145
            </a>
          </li>
          <li>
            <a href={ERS_URL} target="_blank" rel="noopener noreferrer">
              ERS E173632
            </a>
          </li>
          <li>Universidade de Coimbra</li>
          <li>Sessão introdutória gratuita</li>
          <li>Confidencialidade garantida</li>
          <li>Aderente ao cheque-psicólogo</li>
        </ul>

        {/* Disabling the intro video for now */}
        {/* <IntroVideo sectionId="apresentacao" heading="Conheça a Emanuelle" /> */}

        <AreasSection />

        <TestimonialSection sectionId="depoimentos" heading="Depoimentos" />

        <div className={classes.Callout}>
          <p>Para portugueses e brasileiros, onde quer que a vida vos tenha levado.</p>
        </div>

        <AboutSection sectionId="sobre" heading="Formação profissional" />
        <StepsSection />
        <InstagramReels sectionId="instagram" heading="No Instagram" />
        <Faq />
        <ContactSection sectionId="contacto" heading="Contacto" />
      </Page>
      <FloatingWhatsAppButton />
    </>
  );
}
