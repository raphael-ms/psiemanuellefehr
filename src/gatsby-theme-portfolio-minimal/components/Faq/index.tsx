import React from "react";
import { Section } from "gatsby-theme-portfolio-minimal/src/components/Section";
import { FAQ } from "../../data/faq";
// @ts-ignore
import * as classes from "./style.module.css";

export function Faq(props: Readonly<{ sectionId?: string; heading?: string }>): React.ReactElement {
  return (
    <Section anchor={props.sectionId ?? "faq"} heading={props.heading ?? "Perguntas frequentes"}>
      <div className={`${classes.FaqList} reveal`}>
        {FAQ.map(({ q, a }) => (
          <details key={q} className={classes.FaqItem} name="faq">
            <summary className={classes.FaqSummary}>
              {q}
              <span className={classes.FaqIcon} aria-hidden="true">
                +
              </span>
            </summary>
            <p className={classes.FaqAnswer}>{a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
