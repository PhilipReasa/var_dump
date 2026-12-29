import js from "@eslint/js";
import globals from "globals";

export default [
  {
    ignores: [
      "node_modules/**",
      "docs/**",
      "_archived_builds/**",
      "extra_images/**",
      "test_pages/**",
      "var_masterpiece_extension/dist/**",
      "var_masterpiece_extension/core/content_scripts/var_dump_grammar.js",
    ],
  },
  js.configs.recommended,
  {
    files: ["src/**/*.js", "var_masterpiece_extension/core/service_worker/**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.browser,
        ...globals.webextensions,
      },
    },
    rules: {
      "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
    },
  },
  {
    files: ["build.mjs", "eslint.config.mjs", "tests/**/*.mjs"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.node,
      },
    },
    rules: {
      "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
    },
  },
];
