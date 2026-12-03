import React from "react";
import { Link } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";
import { ImageObject } from "gatsby-theme-portfolio-minimal/src/types";
import { formatDatePt, isoDate, readingTimePt } from "../../data/blog";
// @ts-ignore
import * as classes from "./style.module.css";

export interface ArticleCard {
  image?: ImageObject;
  category: string;
  title: string;
  publishedAt: Date;
  readingTime?: string;
  link: string;
}

interface ArticleCardProps {
  data: ArticleCard;
  showBanner?: boolean;
}

export function ArticleCard(props: ArticleCardProps): React.ReactElement {
  const { data } = props;
  const isExternal = data.link.indexOf("://") > 0 || data.link.indexOf("//") === 0;
  const readingTime = readingTimePt(data.readingTime);

  const card = (
    <article className={classes.Card}>
      {props.showBanner && (
        <div className={classes.Banner}>
          {data.image?.src && (
            <GatsbyImage
              className={classes.ImageWrapper}
              imgClassName={classes.Image}
              objectFit={data.image.objectFit || "cover"}
              image={data.image.src.childImageSharp.gatsbyImageData}
              alt=""
            />
          )}
        </div>
      )}
      <div className={classes.Description}>
        <span className={classes.Category}>{data.category}</span>
        <h3 className={classes.Title}>{data.title}</h3>
        <p className={classes.Details}>
          <time dateTime={isoDate(data.publishedAt)}>
            {formatDatePt(data.publishedAt)}
          </time>
          {readingTime && <span className={classes.ReadingTime}>{readingTime}</span>}
        </p>
      </div>
    </article>
  );

  return isExternal ? (
    <a className={classes.CardLink} href={data.link} target="_blank" rel="noopener noreferrer">
      {card}
    </a>
  ) : (
    <Link className={classes.CardLink} to={data.link}>
      {card}
    </Link>
  );
}

// Kept for compatibility with theme components that import it.
export function ArticleCardSkeleton(): React.ReactElement {
  return <div className={`${classes.Card} ${classes.Skeleton}`} aria-hidden="true" />;
}
