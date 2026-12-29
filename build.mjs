import * as esbuild from "esbuild";

const isWatch = process.argv.includes("--watch");

/** @type {import("esbuild").BuildOptions} */
const buildOptions = {
  entryPoints: {
    content: "src/content.js",
    options: "src/options.js",
    serviceWorker: "src/serviceWorker.js",
  },
  outdir: "var_masterpiece_extension/dist",
  bundle: true,
  format: "iife",
  target: ["chrome114"],
  minify: !isWatch,
  sourcemap: isWatch,
  logLevel: "info",
};

if (isWatch) {
  const ctx = await esbuild.context(buildOptions);
  await ctx.watch();
  console.log("Watching for changes...");
} else {
  await esbuild.build(buildOptions);
}
