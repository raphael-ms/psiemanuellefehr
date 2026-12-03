// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { satteri } from "@astrojs/markdown-satteri";

export default defineConfig({
  site: "https://www.psimanufehr.com",
  // Same URLs as the previous Gatsby site: /about/, /blog/, /<article>/
  trailingSlash: "always",
  build: { format: "directory" },
  // Static files (favicons, og-image, reels, llms.txt, _redirects) live in /static
  publicDir: "./static",
  outDir: "./dist",
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/404"),
    }),
  ],
  markdown: {
    // Keep article text exactly as written ("--" stays "--", straight quotes stay straight)
    processor: satteri({ features: { smartPunctuation: false } }),
  },
});
