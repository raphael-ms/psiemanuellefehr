import React from "react";
import { Section } from "gatsby-theme-portfolio-minimal/src/components/Section";
import { WHATSAPP_URL } from "../../data/contact";
// @ts-ignore
import * as classes from "./style.module.css";

const AREAS: { title: string; text: string }[] = [
  {
    title: "Ansiedade",
    text: "Quando a mente não para, as preocupações se acumulam e o corpo não descansa.",
  },
  {
    title: "Depressão",
    text: "Para quando tudo parece pesado, sem energia nem vontade, e falta sentido no dia a dia.",
  },
  {
    title: "PHDA e neurodiversidade",
    text: "Compreender o seu funcionamento e encontrar estratégias que façam sentido para si.",
  },
  {
    title: "Autoestima",
    text: "Construir uma relação mais gentil consigo e reconhecer o seu próprio valor.",
  },
  {
    title: "Relações e vínculos",
    text: "Desafios nas relações amorosas, familiares e interpessoais.",
  },
  {
    title: "Emigração e mudança",
    text: "Adaptar-se a um novo país, cultura ou fase da vida, sem perder quem é.",
  },
];

const STEPS: { title: string; text: string }[] = [
  {
    title: "Fale comigo",
    text: "Envie uma mensagem pelo WhatsApp ou por e-mail. Combinamos um horário que funcione para si.",
  },
  {
    title: "Videochamada gratuita de 15 min",
    text: "Uma conversa breve e sem compromisso para se familiarizar comigo e com o formato online.",
  },
  {
    title: "Sessões de 50 min",
    text: "Por videochamada, num espaço seguro e confidencial, com um plano construído consigo e ao seu ritmo.",
  },
];

export function AreasSection(): React.ReactElement {
  return (
    <Section anchor="servicos" heading="Como posso ajudar">
      <ul className={`${classes.Areas} reveal`}>
        {AREAS.map((area) => (
          <li key={area.title} className={classes.Area}>
            <h3>{area.title}</h3>
            <p>{area.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function StepsSection(): React.ReactElement {
  return (
    <Section anchor="como-funciona" heading="Como funciona">
      <ol className={`${classes.Steps} reveal`}>
        {STEPS.map((step, i) => (
          <li key={step.title} className={classes.Step}>
            <span className={classes.StepNumber} aria-hidden="true">
              {i + 1}
            </span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
      <a className={classes.Cta} href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
        Marcar sessão gratuita de 15 min
      </a>
    </Section>
  );
}
