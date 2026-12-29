import { describe, it, before } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { parseVarDump, removeBadChars } from "../src/parsing.js";

const ROOT = path.resolve(import.meta.dirname, "..");
const GRAMMAR_PATH = path.join(
  ROOT,
  "var_masterpiece_extension/core/content_scripts/var_dump_grammar.js"
);
const TEST_PAGES_DIR = path.join(ROOT, "test_pages");

/**
 * Mirrors the HTML escaping Chrome applies when reading `element.innerHTML`.
 */
function simulateInnerHtml(raw) {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function loadPageBody(filename) {
  const html = fs.readFileSync(path.join(TEST_PAGES_DIR, filename), "utf8");
  const match = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const raw = (match ? match[1] : html).trim();
  return simulateInnerHtml(raw);
}

before(() => {
  const grammarCode = fs.readFileSync(GRAMMAR_PATH, "utf8");
  vm.runInThisContext(grammarCode, { filename: GRAMMAR_PATH });
});

describe("parseVarDump", () => {
  it("returns null for empty, null, or invalid input", () => {
    assert.equal(parseVarDump(null), null);
    assert.equal(parseVarDump(""), null);
    assert.equal(parseVarDump("   "), null);
    assert.equal(parseVarDump("not a var_dump"), null);
  });

  it("parses quotes-and-multiline-strings.html (quotes, empty strings, multiline strings)", () => {
    const dumps = parseVarDump(loadPageBody("quotes-and-multiline-strings.html"));
    assert.ok(Array.isArray(dumps));
    assert.equal(dumps.length, 1);
    assert.equal(dumps[0].type, "array");
    assert.equal(dumps[0].count, 10);
    assert.equal(dumps[0].values[0].key, "key 1");
    assert.equal(dumps[0].values[0].value.value, "value1");
  });

  it("parses html-in-keys-and-values.html (HTML inside keys and string values)", () => {
    const dumps = parseVarDump(loadPageBody("html-in-keys-and-values.html"));
    assert.ok(Array.isArray(dumps));
    assert.equal(dumps.length, 1);
    assert.equal(dumps[0].values[0].key, "value has html");
    assert.equal(
      dumps[0].values[0].value.value,
      "&lt;a href='#'&gt;link&lt;/a&gt;"
    );
    assert.equal(dumps[0].values[1].key, "&lt;a href='#'&gt;key&lt;/a&gt;");
  });

  it("parses newlines-in-keys-and-values.html (leading newlines and newlines in keys)", () => {
    const dumps = parseVarDump(loadPageBody("newlines-in-keys-and-values.html"));
    assert.ok(Array.isArray(dumps));
    assert.equal(dumps.length, 1);
    assert.equal(dumps[0].count, 3);
    assert.match(dumps[0].values[0].value.value, /Not empty!/);
  });

  it("parses nested-wp-query-object.html (large deeply nested WP_Query object)", () => {
    const dumps = parseVarDump(loadPageBody("nested-wp-query-object.html"));
    assert.ok(Array.isArray(dumps));
    assert.equal(dumps.length, 1);
    assert.equal(dumps[0].type, "object");
    assert.equal(dumps[0].className.class, "WP_Query");
    assert.equal(dumps[0].properties, 47);

    const queryVars = dumps[0].values.find((v) => v.key === "query_vars");
    assert.ok(queryVars);
    assert.equal(queryVars.value.type, "array");
    assert.equal(queryVars.value.count, 62);
  });

  it("parses floats-and-scientific-notation.html (regular and scientific-notation floats)", () => {
    const dumps = parseVarDump(loadPageBody("floats-and-scientific-notation.html"));
    assert.ok(Array.isArray(dumps));
    assert.equal(dumps[0].count, 4);
    assert.deepEqual(
      dumps[0].values.map((v) => v.value.type),
      ["float", "float", "float", "float"]
    );
    assert.equal(dumps[0].values[2].value.value, "1E+18");
    assert.equal(dumps[0].values[3].value.value, "1E-19");
  });

  it("parses dashes-apostrophes-and-angle-bracket.html (dashes/apostrophes in keys and '<' in value)", () => {
    const dumps = parseVarDump(loadPageBody("dashes-apostrophes-and-angle-bracket.html"));
    assert.ok(Array.isArray(dumps));
    assert.equal(dumps[0].values[0].key, "array-key-has-dashe's");
    assert.match(dumps[0].values[0].value.value, /^&lt;---/);
  });

  it("parses all-types-and-references.html (all core types and PHP references)", () => {
    const dumps = parseVarDump(loadPageBody("all-types-and-references.html"));
    assert.ok(Array.isArray(dumps));
    assert.equal(dumps[0].type, "object");
    assert.equal(dumps[0].properties, 18);
    const byKey = Object.fromEntries(
      dumps[0].values.map((v) => [v.key, v.value])
    );
    assert.equal(byKey.normalString.type, "string");
    assert.equal(byKey.normalInt.type, "integer");
    assert.equal(byKey.normalFloat.type, "float");
    assert.equal(byKey.normalBool.type, "boolean");
    assert.equal(byKey.normalArray.type, "array");
    assert.equal(byKey.normalObject.type, "object");
    assert.equal(byKey.stringReference.reference, true);
    assert.equal(byKey.intReference.reference, true);
    assert.equal(byKey.arrayReference.reference, true);
    assert.equal(byKey.objectReference.reference, true);
  });

  it("parses at-sign-in-array-key.html and at-sign-in-object-property.html ('@' in keys)", () => {
    const arr = parseVarDump(loadPageBody("at-sign-in-array-key.html"));
    assert.equal(arr[0].values[0].key, "array key has at sign: @");

    const obj = parseVarDump(loadPageBody("at-sign-in-object-property.html"));
    assert.equal(obj[0].className.class, "stdClass");
    assert.equal(obj[0].values[0].key, "@a");
  });

  it("parses multiple-dumps-with-resource.html (multiple var_dumps and resource type)", () => {
    const dumps = parseVarDump(loadPageBody("multiple-dumps-with-resource.html"));
    assert.ok(Array.isArray(dumps));
    assert.equal(dumps.length, 3);
    assert.equal(dumps[0].values[0].value.type, "resource");
    assert.equal(dumps[0].values[0].value.value, "curl");
    assert.equal(dumps[1].values[0].value.type, "integer");
    assert.equal(dumps[2].type, "object");
  });
});

describe("removeBadChars", () => {
  it("extracts a var_dump wrapped in HTML tags (selection-wrapped-in-html-tag.html)", () => {
    const raw = simulateInnerHtml(
      fs.readFileSync(
        path.join(TEST_PAGES_DIR, "selection-wrapped-in-html-tag.html"),
        "utf8"
      )
    );
    const cleaned = removeBadChars(raw);
    const dumps = parseVarDump(cleaned);
    assert.ok(Array.isArray(dumps));
    assert.equal(dumps[0].count, 3);
  });

  it("strips leading and trailing garbage around a var_dump (selection-with-surrounding-garbage.html)", () => {
    const raw = simulateInnerHtml(
      fs.readFileSync(
        path.join(TEST_PAGES_DIR, "selection-with-surrounding-garbage.html"),
        "utf8"
      )
    );
    const cleaned = removeBadChars(raw);
    const dumps = parseVarDump(cleaned);
    assert.ok(Array.isArray(dumps));
    assert.equal(dumps[0].values[0].value.type, "resource");
    assert.equal(dumps[0].values[0].value.value, "curl");
  });
});
