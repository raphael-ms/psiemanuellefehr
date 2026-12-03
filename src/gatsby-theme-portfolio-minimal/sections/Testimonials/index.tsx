import React from "react";
import { Section } from "gatsby-theme-portfolio-minimal/src/components/Section";
import { PageSection } from "gatsby-theme-portfolio-minimal/src/types";
import { useLocalDataSource } from "./data";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/splide/dist/css/splide.min.css";
import Quote from "../../../../content/images/blockquote.svg";
import "./index.css";
import { AnimatedSection } from "../../components/AnimatedComponents";

function getInitials(name: string): string {
  const letters = name.match(/\p{L}/gu) ?? [];
  return letters.slice(0, 2).join("").toUpperCase();
}

export function TestimonialSection(props: Readonly<PageSection>): React.ReactElement {
  const response = useLocalDataSource();
  const data = response.allTestimonialsJson.sections[0];

  return (
    <Section
      anchor={props.sectionId}
      heading={props.heading}
    >
      <AnimatedSection direction="up">
        <div className="testimonial-container">
          <div className="slider-container">
            <div aria-hidden="true">
              <img className="top-quote quote" src={Quote} alt="" />
              <img className="bottom-quote quote" src={Quote} alt="" />
            </div>

            <Splide
              aria-label="Depoimentos de pacientes"
              options={{
                perPage: 1,
                speed: 600,
                rewind: true,
                rewindByDrag: true,
                i18n: {
                  prev: "Depoimento anterior",
                  next: "Próximo depoimento",
                  first: "Ir para o primeiro depoimento",
                  last: "Ir para o último depoimento",
                  slideX: "Ir para o depoimento %s",
                  pageX: "Ir para a página %s",
                  carousel: "carrossel",
                  slide: "depoimento",
                  select: "Escolha o depoimento a mostrar",
                  slideLabel: "%s de %s",
                },
              }}
            >
              {data.testimonials.map((review, i) => (
                <SplideSlide key={review.name + i} className={undefined}>
                  <figure className="content">
                    <blockquote className="text">{review.text}</blockquote>
                    <figcaption className="attribution">
                      <span className="avatar" aria-hidden="true">
                        {getInitials(review.name)}
                      </span>
                      <div className="person">
                        <p className="user">
                          {review.name}
                          <span className="gender" aria-hidden="true">
                            {review.gender}
                          </span>
                        </p>
                        <p className="meta">
                          <span className="flag" aria-hidden="true">
                            {review.countryEmoji}
                          </span>
                          Paciente em terapia online
                        </p>
                      </div>
                    </figcaption>
                  </figure>
                </SplideSlide>
              ))}
            </Splide>
          </div>
        </div>
      </AnimatedSection>
    </Section>
  );
}
