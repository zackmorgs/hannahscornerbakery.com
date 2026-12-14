import * as esbuild from "esbuild";
import { sassPlugin } from "esbuild-sass-plugin";
import postcss from "postcss";
import tailwindcss from "tailwindcss";
import autoprefixer from "autoprefixer";
import { cpSync, mkdirSync, rmSync } from "node:fs";

const serve = process.argv.includes("--serve");

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });
cpSync("public", "dist", { recursive: true });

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
