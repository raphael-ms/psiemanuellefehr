import React from "react";
// @ts-ignore
import * as classes from "./style.module.css";

// Full-width quote band. Previously an autoplaying background video hot-linked
// from an old Wix site; replaced by a static band (no third-party request).
export function VideoQuoteSection(): React.ReactElement {
  return (
    <section className={`${classes.QuoteSection} reveal`} aria-label="Citação">
      <figure className={classes.Quote}>
        <blockquote>
          <p>
            “As cicatrizes lembram-nos de onde estivemos.
            <br />
            Mas não têm de ditar para onde vamos.”
          </p>
        </blockquote>
        <figcaption>— David Rossi</figcaption>
      </figure>
    </section>
  );
}
