import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Served from the custom domain chrisvelez.dev (see public/CNAME), so base is root.
const base = process.env.BASE_PATH ?? "/";

const withBasePath = (path) => {
  const prefix = base === "/" ? "" : base.replace(/\/$/, "");
  return `${prefix}${path}`;
};

export default defineConfig({
  site: process.env.SITE_URL ?? "https://chrisvelez.dev",
  base,
  output: "static",
  // Keep spaces between inline elements that sit on separate lines.
  compressHTML: true,
  integrations: [sitemap()],
  vite: {
    build: {
      // Keep CSS that older phones and laptops can read, such as Safari 15.
      cssTarget: ["safari15", "chrome100", "firefox100"]
    }
  },
  redirects: {
    "/experience": withBasePath("/resume/")
  }
});
