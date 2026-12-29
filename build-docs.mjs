import { copyFile, mkdir } from "node:fs/promises";
import * as esbuild from "esbuild";
import manifest from "./var_masterpiece_extension/manifest.json" with { type: "json" };

await mkdir("_site/css", { recursive: true });
await Promise.all([
  copyFile("docs/index.html", "_site/index.html"),
  copyFile("docs/css/main.css", "_site/css/main.css"),
  copyFile(`var_masterpiece_extension/${manifest.icons[128]}`, "_site/extension.png"),
  // The generated parser uses top-level `this`, so load it as a classic script.
  copyFile(
    "var_masterpiece_extension/core/content_scripts/var_dump_grammar.js",
    "_site/var_dump_grammar.js",
  ),
  esbuild.build({
    entryPoints: ["src/docs-demo.js"],
    outfile: "_site/demo.js",
    bundle: true,
    format: "iife",
    target: ["chrome114"],
    minify: true,
  }),
]);
