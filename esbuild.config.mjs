import * as esbuild from "esbuild";
import { sassPlugin } from "esbuild-sass-plugin";
import postcss from "postcss";
import tailwindcss from "tailwindcss";
import autoprefixer from "autoprefixer";
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { SITE_URL, SITE_NAME, pages } from "./src/seo.mjs";

const serve = process.argv.includes("--serve");

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });
cpSync("public", "dist", { recursive: true });

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const bakerySchema = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/img/og/og-default.png`,
  telephone: "+15092282308",
  email: "hannahscornerbakery@gmail.com",
  address: { "@type": "PostalAddress", addressLocality: "Spokane", addressRegion: "WA", addressCountry: "US" },
  sameAs: [
    "https://www.facebook.com/profile.php?id=61582075775110",
    "https://www.instagram.com/hannahscornerbakery/",
  ],
};

function headTags(page) {
  const url = SITE_URL + (page.path === "/" ? "/" : page.path);
  const title = esc(page.title);
  const description = esc(page.description);
  const image = `${SITE_URL}/img/og/og-default.png`;
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(SITE_NAME)}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ];
  if (page.path === "/") {
    tags.push(`<script type="application/ld+json">${JSON.stringify(bakerySchema)}</script>`);
  }
  return tags.join("\n    ");
}

// Firebase serves /about from about.html (cleanUrls), so each route gets its own head without JS.
const template = readFileSync("public/index.html", "utf8");
for (const page of pages) {
  const file = page.path === "/" ? "index.html" : `${page.path.slice(1)}.html`;
  writeFileSync(`dist/${file}`, template.replace("<!-- seo -->", headTags(page)));
}

writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((p) => `  <url><loc>${SITE_URL}${p.path === "/" ? "/" : p.path}</loc></url>`)
    .join("\n")}\n</urlset>\n`,
);

const options = {
  entryPoints: ["src/main.jsx"],
  outdir: "dist",
  bundle: true,
  minify: !serve,
  sourcemap: serve,
  jsx: "automatic",
  loader: { ".jsx": "jsx" },
  // Root-absolute asset URLs are served from public/, not bundled.
  external: ["/font/*", "/img/*", "/svg/*"],
  define: { "process.env.NODE_ENV": JSON.stringify(serve ? "development" : "production") },
  // Dev only: reload the page when esbuild finishes a rebuild.
  banner: serve
    ? { js: `new EventSource("/esbuild").addEventListener("change", () => location.reload());` }
    : {},
  plugins: [
    sassPlugin({
      // Tailwind directives pass through Sass untouched, then PostCSS expands them.
      transform: async (source, _resolveDir, filePath) => {
        const { css } = await postcss([tailwindcss, autoprefixer]).process(source, {
          from: filePath,
        });
        return css;
      },
    }),
  ],
};

if (serve) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
  const { hosts, port } = await ctx.serve({ servedir: "dist", fallback: "dist/index.html" });
  console.log(`Serving on http://${hosts[0]}:${port}`);
} else {
  await esbuild.build(options);
}
