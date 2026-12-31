// @ts-check

import { satteri } from "@astrojs/markdown-satteri";
import mdx from "@astrojs/mdx";
import { defineConfig } from "astro/config";

import { wrapTextLinks } from "./src/plugins/wrapTextLinks.ts";

// https://astro.build/config
export default defineConfig({
  site: "https://yasako.dev",
  integrations: [mdx()],
  markdown: {
    processor: satteri({ hastPlugins: [wrapTextLinks] }),
  },
});
