import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const articles = defineCollection({
  loader: glob({
    pattern: "*/index.md",
    base: "./content/articles",
    // "autoestima-como-fortalecer/index.md" -> "autoestima-como-fortalecer"
    generateId: ({ entry }) => entry.split("/")[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Shorter title for search results and browser tabs (defaults to title) */
      seoTitle: z.string().optional(),
      description: z.string(),
      date: z.coerce.date(),
      author: z.string().optional(),
      banner: z.object({ src: image(), alt: z.string().optional() }).optional(),
      categories: z.array(z.string()).default([]),
      keywords: z.array(z.string()).optional(),
    }),
});

export const collections = { articles };
