import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { ESLint } from "eslint";

describe("lint", () => {
  it("passes ESLint with zero errors or warnings", async () => {
    const eslint = new ESLint();
    const results = await eslint.lintFiles(["."]);
    const formatter = await eslint.loadFormatter("stylish");
    const output = formatter.format(results);

    const errorCount = results.reduce((sum, r) => sum + r.errorCount, 0);
    const warningCount = results.reduce((sum, r) => sum + r.warningCount, 0);

    assert.equal(errorCount, 0, `ESLint reported ${errorCount} error(s):\n${output}`);
    assert.equal(warningCount, 0, `ESLint reported ${warningCount} warning(s):\n${output}`);
  });
});
