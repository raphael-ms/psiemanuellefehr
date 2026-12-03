import React from 'react';
import { Link } from 'gatsby';
import { GatsbyImage } from 'gatsby-plugin-image';
import { Page } from 'gatsby-theme-portfolio-minimal/src/components/Page';
import { Seo } from 'gatsby-theme-portfolio-minimal/src/components/Seo';
import { ArticleTemplateData } from 'gatsby-theme-portfolio-minimal/src/templates/Article/data';
// @ts-ignore
import * as classes from 'gatsby-theme-portfolio-minimal/src/templates/Article/style.module.css';
import { AuthorSnippet } from '../../components/AuthorSnippet';
import { BlogSeo } from '../../components/BlogSeo';
import { formatDatePt, isoDate, readingTimePt } from '../../data/blog';

interface ArticleTemplateProps {
    pageContext: {
        article: ArticleTemplateData;
        listingPagePath: string;
        entityName?: string;
    };
}

export default function ArticleTemplate(props: ArticleTemplateProps): React.ReactElement {
    const article = props.pageContext.article;
    return (
        <>
            <Seo title={article.title} description={article.description || undefined} useTitleTemplate={true} />
            <BlogSeo
                title={article.title}
                description={article.description || undefined}
                datePublished={isoDate(article.date)}
                image={article.banner?.src?.childImageSharp.gatsbyImageData.images.fallback?.src}
                keywords={article.keywords || undefined}
            />
            <Page>
                <article className={classes.Article}>
                    <div className={classes.Breadcrumb}>
                        <Link to={props.pageContext.listingPagePath}>
                            <span className={classes.BackArrow} aria-hidden="true">&#10094;</span>
                            Todos os artigos
                        </Link>
                    </div>
                    <section className={classes.Header}>
                        <span className={classes.Category}>{article.categories.join(' · ')}</span>
                        <h1>{article.title}</h1>
                        <div className={classes.Details}>
                            <time dateTime={isoDate(article.date)}>{formatDatePt(article.date)}</time>
                            <span className={classes.ReadingTime}>{readingTimePt(article.readingTime.text)}</span>
                        </div>
                    </section>
                    {article.banner && article.banner.src && (
                        <section className={classes.Banner}>
                            <GatsbyImage
                                image={article.banner.src.childImageSharp.gatsbyImageData}
                                alt={article.banner.alt || ''}
                                imgClassName={classes.BannerImage}
                            />
                            {article.banner.caption && (
                                <span
                                    className={classes.BannerCaption}
                                    dangerouslySetInnerHTML={{ __html: article.banner.caption }}
                                />
                            )}
                        </section>
                    )}
                    <section className={classes.Body}>
                        <div className={classes.Content} dangerouslySetInnerHTML={{ __html: article.body }} />
                        {article.keywords &&
                            article.keywords.map((keyword, key) => {
                                return (
                                    <span key={key} className={classes.Keyword}>
                                        {keyword}
                                    </span>
                                );
                            })}
                    </section>
                    <section className={classes.Footer}>
                        <AuthorSnippet />
                    </section>
                </article>
            </Page>
        </>
    );
}
