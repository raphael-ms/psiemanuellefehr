import React from "react";
import { StaticImage } from "gatsby-plugin-image";
import { Section } from "gatsby-theme-portfolio-minimal/src/components/Section";
import { PageSection } from "gatsby-theme-portfolio-minimal/src/types";
import { useLocalDataSource } from "gatsby-theme-portfolio-minimal/src/sections/Hero/data";
import { ERS_NUMBER, OPP_NUMBER, OPP_VERIFY_URL, WHATSAPP_URL } from "../../data/contact";
// @ts-ignore
import * as classes from "./style.module.css";

/**
 * Splits the title so its last clause can be set in the accent colour:
 * "Psicoterapia online em português," + <span>"onde quer que esteja."</span>
 */
function splitTitle(title: string): [string, string] {
  const i = title.lastIndexOf(",");
  return i === -1 ? [title, ""] : [title.slice(0, i + 1), title.slice(i + 1).trim()];
}

const CheckIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Key facts, all stated elsewhere on the site
const FACTS: { value: string; label: string }[] = [
  { value: "15 min", label: "primeira conversa gratuita" },
  { value: "50 min", label: "por sessão, por videochamada" },
  { value: "Desde 2020", label: "em prática clínica" },
];

export function HeroSection(props: Readonly<PageSection>): React.ReactElement {
  const response = useLocalDataSource();
  const data = response.allHeroJson.sections[0];
  const [titleLead, titleAccent] = splitTitle(data.title);

  return (
    <Section anchor={props.sectionId} additionalClasses={[classes.HeroContainer]}>
      <div className={classes.Hero}>
        <p className={`${classes.Intro} enter`}>
          <span className={classes.Dot} aria-hidden="true" />
          {data.intro}
        </p>

        <h1 className={`${classes.Title} enter enter-2`}>
          {titleLead} {titleAccent && <span className={classes.Accent}>{titleAccent}</span>}
        </h1>

        <p className={`${classes.Subtitle} enter enter-3`}>{data.subtitle.prefix}</p>

        <div className={`${classes.Actions} enter enter-4`}>
          <a
            className={classes.ScheduleButton}
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Marcar sessão gratuita de 15 min
            <span className={classes.ButtonArrow} aria-hidden="true">→</span>
          </a>
          <a className={classes.SecondaryLink} href="#como-funciona">
            Como funciona
          </a>
        </div>

        <dl className={`${classes.Facts} enter enter-4`}>
          {FACTS.map((fact) => (
            <div key={fact.value} className={classes.Fact}>
              <dt>{fact.value}</dt>
              <dd>{fact.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={`${classes.Visual} enter enter-2`}>
        <div className={classes.Frame}>
          <StaticImage
            src="../../../../content/images/heroimage.jpeg"
            alt="Emanuelle Fehr, psicóloga clínica, sorrindo no seu consultório online"
            className={classes.Photo}
            aspectRatio={4 / 5}
            width={640}
            quality={78}
            avifOptions={{ quality: 55 }}
            webpOptions={{ quality: 72 }}
            formats={["auto", "avif", "webp"]}
            transformOptions={{ cropFocus: "north" }}
            placeholder="blurred"
            loading="eager"
            // @ts-ignore — supported by gatsby-plugin-image at runtime
            fetchPriority="high"
          />
        </div>

        <a
          className={classes.Badge}
          href={OPP_VERIFY_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Psicóloga registada na OPP nº ${OPP_NUMBER} e na ERS ${ERS_NUMBER}. Verificar no site da Ordem dos Psicólogos (abre num novo separador)`}
        >
          <span className={classes.BadgeIcon} aria-hidden="true">
            <CheckIcon />
          </span>
          <span>
            <strong>Psicóloga registada</strong>
            <span className={classes.BadgeSub}>
              OPP nº {OPP_NUMBER} · ERS {ERS_NUMBER}
            </span>
          </span>
          <span className={classes.BadgeArrow} aria-hidden="true">↗</span>
        </a>
      </div>
    </Section>
  );
}
