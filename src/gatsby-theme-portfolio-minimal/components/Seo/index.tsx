import React from "react";
import { Helmet } from "react-helmet";
import { useLocation } from "@reach/router";
import { useSiteMetadata } from "gatsby-theme-portfolio-minimal/src/hooks/useSiteMetadata";

const DEFAULT_OG_IMAGE = "/og-image.jpg";
const SITE_NAME = "Emanuelle Fehr · Psicóloga";

interface SeoProps {
  title: string;
  useTitleTemplate?: boolean;
  noIndex?: boolean;
  description?: string;
}

export function Seo(props: Readonly<SeoProps>): React.ReactElement {
  const location = useLocation();
  const siteMetadata = { ...useSiteMetadata(), ...props };
  const canonicalUrl = (siteMetadata.siteUrl + location.pathname).replaceAll(
    /([^:]\/)\/+/g,
    "$1"
  );

  // Social preview image: theme thumbnail if configured, otherwise /og-image.jpg
  const thumbnailUrl = (
    siteMetadata.siteUrl +
    (siteMetadata.thumbnail?.childImageSharp?.original?.src ?? DEFAULT_OG_IMAGE)
  ).replaceAll(/([^:]\/)\/+/g, "$1");

  return (
    <Helmet
      title={siteMetadata.title}
      titleTemplate={
        props.useTitleTemplate ? siteMetadata.titleTemplate : undefined
      }
      htmlAttributes={{ lang: siteMetadata.language }}
    >
      {props.noIndex && <meta name="robots" content="noindex" />}
      <meta name="description" content={siteMetadata.description} />
      <meta property="og:title" content={siteMetadata.title} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="pt_PT" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={thumbnailUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Emanuelle Fehr, psicóloga clínica" />
      <link rel="canonical" href={canonicalUrl} />
      <meta name="google-site-verification" content="l6cC7Q-QvO0ehFInMUDsweWJxlJOabT7DNdsZsnhaBM" />
      <meta property="og:description" content={siteMetadata.description} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={siteMetadata.title} />
      <meta name="twitter:description" content={siteMetadata.description} />
      <meta name="twitter:image" content={thumbnailUrl} />
      <meta name="theme-color" content="#234634" />
    </Helmet>
  );
}
