import React from "react";
import { Page } from "gatsby-theme-portfolio-minimal/src/components/Page";
import { Section } from "gatsby-theme-portfolio-minimal/src/components/Section";
import { Seo } from "gatsby-theme-portfolio-minimal/src/components/Seo";
import { ArticleTemplateData } from "gatsby-theme-portfolio-minimal/src/templates/Article/data";
import { ArticleCard } from "../../components/ArticleCard";
// @ts-ignore
import * as classes from "./style.module.css";

interface ArticleListingTemplateProps {
  pageContext: {
    articles: ArticleTemplateData[];
    entityName?: string;
  };
}

const ARTICLES_PER_PAGE = 9;

export default function ArticleListingTemplate(props: ArticleListingTemplateProps): React.ReactElement {
  const articles = props.pageContext.articles;
  const categories = React.useMemo(() => countCategories(articles), [articles]);
  const [selected, setSelected] = React.useState<string[]>([]);
  const [shown, setShown] = React.useState(ARTICLES_PER_PAGE);

  const toggle = (category: string) =>
    setSelected((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );

  const filtered =
    selected.length === 0
      ? articles
      : articles.filter((a) => a.categories.some((c) => selected.includes(c)));

  return (
    <>
      <Seo
        title="Blog"
        description="Artigos da psicóloga Emanuelle Fehr sobre saúde mental, ansiedade, autoestima, PHDA e relações."
        useTitleTemplate={true}
      />
      <Page>
        <Section anchor="blog" heading="Blog">
          <p className={classes.Intro}>
            Reflexões e ferramentas práticas sobre saúde mental, escritas para o dia a dia.
          </p>

          {categories.length > 1 && (
            <div className={classes.Filter} role="group" aria-label="Filtrar por tema">
              {categories.map(({ label, count }) => (
                <button
                  key={label}
                  type="button"
                  className={classes.Option}
                  aria-pressed={selected.includes(label)}
                  onClick={() => toggle(label)}
                >
                  {label} <span className={classes.Count}>{count}</span>
                </button>
              ))}
            </div>
          )}

          <ul className={classes.Listing}>
            {filtered.slice(0, shown).map((article) => (
              <li key={article.id}>
                <ArticleCard
                  showBanner={true}
                  data={{
                    image: article.banner as any,
                    title: article.title,
                    category: article.categories.join(" · "),
                    publishedAt: new Date(article.date),
                    link: article.slug,
                    readingTime: article.readingTime.text,
                  }}
                />
              </li>
            ))}
          </ul>

          {filtered.length > shown && (
            <div className={classes.LoadMore}>
              <button type="button" className={classes.Option} onClick={() => setShown((n) => n + 6)}>
                Ver mais artigos
              </button>
            </div>
          )}
        </Section>
      </Page>
    </>
  );
}

function countCategories(articles: ArticleTemplateData[]): { label: string; count: number }[] {
  const counts = new Map<string, number>();
  articles.forEach((a) => a.categories.forEach((c) => counts.set(c, (counts.get(c) ?? 0) + 1)));
  return [...counts.entries()]
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);
}
