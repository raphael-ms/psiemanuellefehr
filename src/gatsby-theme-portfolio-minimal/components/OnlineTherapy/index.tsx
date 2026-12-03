import React from "react";
import { Section } from "gatsby-theme-portfolio-minimal/src/components/Section";
import * as classes from "./style.module.css";
import { StaticImage } from "gatsby-plugin-image";
import { AnimatedSection, StaggerContainer, StaggerItem } from "../AnimatedComponents";
import { Faq } from "../Faq";
import { WHATSAPP_URL } from "../../data/contact";

export function OnlineTherapy(): React.ReactElement {
  return (
    <>
      <Section anchor="about">
      <div>
        <AnimatedSection direction="up" delay={0.1}>
          <div className={classes.AboutImage}>
            <StaticImage
              src="../../../../content/images/terapia-online.avif"
              alt="Terapia online - atendimento psicológico"
              placeholder="blurred"
              height={300}
              width={920}
              imgStyle={{ borderRadius: 'var(--border-radius)' }}
            />
          </div>
        </AnimatedSection>
        <AnimatedSection direction="up" delay={0.3}>
          <div className={classes.AboutImageText}>
            <h1>Psicoterapia Online: cuidado e conexão no seu espaço</h1>
          </div>
        </AnimatedSection>

        <StaggerContainer className={classes.AboutText} staggerDelay={0.15}>
          <StaggerItem>
            <ul>
              <li>
                <p>
                  A <strong>psicoterapia online</strong> é um espaço de encontro
                  consigo mesmo — um lugar onde é possível expressar afetos,
                  reconhecer necessidades e desenvolver a capacidade de
                  estabelecer limites saudáveis. Neste processo, há espaço para olhar para as próprias emoções com
                  gentileza,
                  compreendendo como se relacionam com os seus{" "}
                  <strong>valores e escolhas de vida.</strong>
                </p>
              </li>
            </ul>
          </StaggerItem>

          <StaggerItem>
            <ul>
              <li>
                <p>
                  A psicoterapia online oferece um espaço{" "}
                  <strong>seguro, acolhedor e acessível</strong> para que
                  possa explorar{" "}
                  <strong>pensamentos, emoções e desafios pessoais</strong>, sem
                  precisar de sair do conforto do lugar onde se sente à vontade. As
                  sessões decorrem por <strong>videochamada</strong>, sendo
                  importante estar num ambiente tranquilo e seguro,
                  com uma ligação à internet estável, favorecendo uma
                  experiência confortável e sem interrupções.
                </p>
              </li>
            </ul>
          </StaggerItem>

          <StaggerItem>
            <ul>
              <li>
                <p>
                  Além disso, a <strong>psicoterapia online</strong> é uma
                  modalidade reconhecida e validada por importantes entidades
                  profissionais, como a{" "}
                  <strong>
                    Ordem dos Psicólogos Portugueses (OPP) e a American
                    Psychological Association (APA).
                  </strong>{" "}
                  Isto significa que os atendimentos seguem{" "}
                  <strong>padrões éticos, científicos</strong> e de{" "}
                  <strong>eficácia comprovada,</strong> oferecendo{" "}
                  <strong>segurança e confiança</strong> para quem procura apoio
                  psicológico à distância.
                </p>
              </li>
            </ul>
          </StaggerItem>

          <StaggerItem>
            <ul>
              <li>
                <p>
                  Pode marcar uma{" "}
                  <strong>
                    videochamada gratuita introdutória de 15 minutos
                  </strong>{" "}
                  ou iniciar diretamente com uma sessão de{" "}
                  <strong>psicoterapia</strong>. A videochamada é um breve
                  encontro pensado para que se familiarize com a psicóloga,
                  conheça o formato do atendimento online e partilhe as suas
                  principais <strong>preocupações e expectativas,</strong>{" "}
                  <strong>
                    sem se caracterizar como uma sessão de terapia.
                  </strong>{" "}
                  O processo terapêutico começa com as sessões de psicoterapia,
                  que têm duração aproximada de 50 minutos, realizadas por
                  videochamada num ambiente seguro, confidencial e acolhedor,
                  garantindo atenção personalizada e suporte profissional ao
                  longo de toda a trajetória.
                </p>
              </li>
            </ul>
          </StaggerItem>
          <StaggerItem>
            <a
              className={classes.ScheduleButton}
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Marcar sessão gratuita de 15 min
            </a>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </Section>

    <Section anchor="abordagens" heading="Abordagens Terapêuticas">
        <AnimatedSection direction="up" delay={0.2}>
          <div className={classes.ExperienceText}>
            <StaticImage
              className={classes.ExperienceImage}
              src="../../../../content/images/trabalho-casa.avif"
              alt="Psicóloga trabalhando em casa - terapia online"
              placeholder="blurred"
              imgStyle={{ borderRadius: 'var(--border-radius)' }}
            />
            <ul>
            <li>
              <p>
                Uma <strong>abordagem terapêutica</strong> é o{" "}
                <strong>conjunto de métodos</strong> e estratégias que o{" "}
                <strong>profissional</strong> utiliza para orientar o processo,
                ajudando a compreender as próprias{" "}
                <strong>
                  experiências, identificar padrões e desenvolver novas formas
                  de agir e se relacionar.
                </strong>
              </p>
            </li>

            <li>
              <p>
                Por meio de diferentes modelos terapêuticos, como a{" "}
                <strong>
                  Terapia de Aceitação e Compromisso (ACT), a Terapia
                  Cognitivo-Comportamental (TCC), a Terapia do Esquema e a
                  Psicologia Intercultural,
                </strong>{" "}
                é possível{" "}
                <strong>
                  aprender a aceitar emoções difíceis sem se deixar dominar por
                  elas
                </strong>
                , identificar padrões antigos que se repetem e encontrar formas
                mais saudáveis de interpretar os pensamentos, de viver e se
                relacionar.
              </p>
            </li>

            <li>
              <p>
                A terapia também ajuda a refletir sobre como{" "}
                <strong>experiências</strong> e{" "}
                <strong>contextos culturais</strong> influenciam a forma como
                sentimos e agimos, promovendo{" "}
                <strong>
                  compreensão, empatia e valorização das diferenças individuais
                </strong>
                . Com o acompanhamento qualificado, a psicoterapia oferece
                atenção personalizada, segurança e{" "}
                <strong>
                  estratégias práticas para lidar com os desafios do dia a dia,
                </strong>{" "}
                fortalecendo os recursos internos e apoiando a construção de
                uma vida mais consciente, autêntica e alinhada com os próprios
                valores e objetivos.
              </p>
            </li>

            <a
              className={classes.ScheduleButton}
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Marcar sessão
            </a>
          </ul>
        </div>
        </AnimatedSection>
        <AnimatedSection direction="up" delay={0.4}>
        <div className={classes.SecondExperienceText}>
          <StaticImage
            className={classes.ExperienceImage}
            src="../../../../content/images/homem-laptop.avif"
            alt="Homem usando laptop - psicoterapia online"
            placeholder="blurred"
            imgStyle={{ borderRadius: 'var(--border-radius)' }}
          />
          <ul>
            <li>
              <p>
                <strong>ACT – Terapia de Aceitação e Compromisso</strong>
              </p>
            </li>

            <p className={classes.Caption}>
              (Desenvolvida por Steven C. Hayes, Kelly G. Wilson e Kirk D.
              Strosahl na década de 1980).
            </p>

            <p>
              Indicada para quem quer deixar de lutar contra pensamentos e
              emoções negativas, aprendendo a desenvolver aceitação e a
              concentrar-se no que realmente tem valor na vida.
            </p>

            <li>
              <p>
                <strong>Terapia do Esquema</strong>
              </p>
            </li>

            <p className={classes.Caption}>
              (Desenvolvida por Jeffrey E. Young na década de 1990).
            </p>

            <p>
              Indicada para pessoas que querem quebrar padrões emocionais e
              relacionais repetitivos, ou “esquemas” formados ainda na infância,
              que continuam a influenciar a forma de sentir, pensar e se
              relacionar.
            </p>

            <li>
              <p>
                <strong>Psicologia Intercultural</strong>
              </p>
            </li>

            <p className={classes.Caption}>
              (Criada por John W. Berry, Walter J. Lonner e Peter B. Smith na
              década de 1970/1980.)
            </p>

            <p>
              A Psicologia Intercultural estuda como a cultura influencia a
              forma de pensar, sentir e agir. No contexto clínico, valoriza as
              diferenças culturais e pessoais, reconhecendo que cada história é
              moldada pelas experiências e pelos contextos em que vivemos.
              <br />
              Essa abordagem promove empatia, inclusão e compreensão, sendo
              especialmente importante no acompanhamento de pessoas imigrantes,
              neurodiversas ou que transitam entre diferentes culturas.
            </p>
            <a
              className={classes.ScheduleButton}
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Fale comigo
            </a>
          </ul>
        </div>
        </AnimatedSection>
      </Section>

      <Section anchor="tcc" heading="Terapia Cognitivo-Comportamental (TCC)">
        <AnimatedSection direction="up" delay={0.2}>
        <div className={classes.tcc}>
          <ul>
            <li>
              <p>
                A <strong>Terapia Cognitivo-Comportamental (TCC)</strong>{" "}
                (Criada por Aaron T. Beck na década de 1960) é uma abordagem
                psicológica reconhecida cientificamente pela sua eficácia. Parte da ideia de que os nossos{" "}
                <strong>
                  pensamentos, emoções e comportamentos estão interligados
                </strong>{" "}
                — e que, muitas vezes, são as interpretações que fazemos das
                situações que determinam como nos sentimos e reagimos.
              </p>
            </li>

            <li>
              <p>
                Durante o processo terapêutico, psicóloga e paciente caminham
                lado a lado na identificação de{" "}
                <strong>padrões de pensamento</strong> que podem causar
                sofrimento, trabalhando juntos para desenvolver novas formas de
                lidar com desafios e construir estratégias mais equilibradas e
                saudáveis para o dia a dia.
              </p>
            </li>

            <li>
              <p>
                A TCC costuma ser muito eficaz no tratamento de{" "}
                <strong>
                  ansiedade, depressão, fobias, stress, dificuldades de
                  autoestima e questões relacionais
                </strong>
                , entre outros desafios emocionais e comportamentais. Por ser
                uma{" "}
                <strong>terapia estruturada e orientada para objetivos</strong>,
                oferece ferramentas práticas que ajudam a lidar com situações
                difíceis, promovendo o{" "}
                <strong>
                  autoconhecimento, a resolução de problemas e o fortalecimento
                  de recursos internos
                </strong>
                .
              </p>
            </li>

            <li>
              <p>
                O acompanhamento começa com uma avaliação inicial, em que são{" "}
                <strong>
                  compreendidos os sintomas, as necessidades e os objetivos de
                  cada pessoa
                </strong>
                . A partir daí, o processo é construído de forma{" "}
                <strong>
                  colaborativa, com metas pequenas e alcançáveis, respeitando
                  sempre o ritmo individual
                </strong>
                . Cada sessão é um espaço de reflexão e construção conjunta, com
                feedback constante para ajustar o foco e a frequência dos
                encontros, que podem ser semanais ou mais espaçados, conforme
                cada caso.
              </p>
            </li>

            <li>
              <p>
                Atualmente, muitas pessoas têm encontrado no{" "}
                <strong>atendimento psicológico online</strong> uma forma
                segura, acessível e eficaz de cuidar da saúde mental. A terapia
                à distância oferece a mesma qualidade do acompanhamento
                presencial, com a vantagem de permitir que o apoio chegue a quem
                precisa, independentemente do local onde esteja.{" "}
                <strong>
                  É uma oportunidade de priorizar o bem-estar, encontrar
                  equilíbrio e construir um espaço de escuta e acolhimento, no
                  conforto da sua casa.
                </strong>
              </p>
            </li>
          </ul>
        </div>
        </AnimatedSection>
      </Section>

      <Faq />
    </>
  );
}
