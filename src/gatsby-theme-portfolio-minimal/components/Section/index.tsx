import React from "react";
// @ts-ignore
import * as classes from "gatsby-theme-portfolio-minimal/src/components/Section/style.module.css";
// @ts-ignore
import * as local from "./heading.module.css";

interface SectionProps {
  anchor?: string;
  heading?: string;
  additionalClasses?: string[];
  children: React.ReactNode;
}

// Shadows the theme's Section: headings are <h2> (the theme used <h3>, which
// skipped a level after the page's <h1>) and sized for the heading font.
export function Section(props: SectionProps): React.ReactElement {
  const classList = [...(props.additionalClasses ?? []), classes.ContentWrapper].join(" ");
  const heading = props.heading?.trim();
  return (
    <section id={props.anchor} className={classes.Section}>
      <div className={classList}>
        {heading && <h2 className={`${classes.Heading} ${local.Heading}`}>{heading}</h2>}
        {props.children}
      </div>
    </section>
  );
}
