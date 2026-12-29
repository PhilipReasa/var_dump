import { describe, it, before, after, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

const ROOT = path.resolve(import.meta.dirname, "..");
const EXT_DIR = path.join(ROOT, "var_masterpiece_extension");
const TEST_PAGES_DIR = path.join(ROOT, "test_pages");
const SITE_DIR = path.join(ROOT, "_site");
const SITE_FILES = new Map([
  ["index.html", "text/html; charset=utf-8"],
  ["css/main.css", "text/css"],
  ["extension.png", "image/png"],
  ["var_dump_grammar.js", "text/javascript"],
  ["demo.js", "text/javascript"],
]);

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

const CHROME_PATH = CHROME_CANDIDATES.find((p) => fs.existsSync(p));

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitFor(
  fn,
  { timeoutMs = 4000, intervalMs = 50, message = "Timed out waiting for condition" } = {}
) {
  const deadline = Date.now() + timeoutMs;
  let lastError;
  while (Date.now() < deadline) {
    try {
      const value = await fn();
      if (value) {
        return value;
      }
    } catch (err) {
      lastError = err;
    }
    await sleep(intervalMs);
  }
  throw lastError ?? new Error(message);
}

async function makeCdpClient(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let nextId = 1;
  const listeners = [];

  ws.addEventListener("message", (ev) => {
    const msg = JSON.parse(ev.data);
    for (const fn of [...listeners]) {
      fn(msg);
    }
  });

  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve, { once: true });
    ws.addEventListener("error", reject, { once: true });
  });

  return {
    ws,
    onEvent(fn) {
      listeners.push(fn);
    },
    send(method, params = {}) {
      return new Promise((resolve, reject) => {
        const id = nextId++;
        const handler = (msg) => {
          if (msg.id === id) {
            const idx = listeners.indexOf(handler);
            if (idx >= 0) listeners.splice(idx, 1);
            if (msg.error) {
              reject(new Error(`CDP ${method}: ${JSON.stringify(msg.error)}`));
            } else {
              resolve(msg.result);
            }
          }
        };
        listeners.push(handler);
        ws.send(JSON.stringify({ id, method, params }));
      });
    },
    close() {
      ws.close();
    },
  };
}

describe(
  "var_masterpiece extension (Chrome E2E)",
  { skip: !CHROME_PATH ? "Chrome executable not found" : false },
  () => {
    let server;
    let baseUrl;
    let chrome;
    let userDataDir;
    let debugPort;
    let browser;
    let extId;
    let runtimeErrors;

    async function openPage(url, { waitForSelector = null } = {}) {
      const { targetId } = await browser.send("Target.createTarget", {
        url: "about:blank",
      });
      const list = await (
        await fetch(`http://127.0.0.1:${debugPort}/json`)
      ).json();
      const target = list.find((t) => t.id === targetId);
      const page = await makeCdpClient(target.webSocketDebuggerUrl);

      page.onEvent((msg) => {
        if (msg.method === "Runtime.exceptionThrown") {
          runtimeErrors.push(
            msg.params.exceptionDetails?.exception?.description ??
              msg.params.exceptionDetails?.text
          );
        }
        if (
          msg.method === "Runtime.consoleAPICalled" &&
          msg.params.type === "error"
        ) {
          runtimeErrors.push(
            (msg.params.args ?? []).map((a) => a.value ?? a.description).join(" ")
          );
        }
      });

      await page.send("Runtime.enable");
      await page.send("Page.enable");
      await page.send("Emulation.setDeviceMetricsOverride", {
        width: 1280,
        height: 900,
        deviceScaleFactor: 1,
        mobile: false,
      });
      await page.send("Page.navigate", { url });

      const tab = {
        page,
        targetId,
        async evaluate(expression) {
          const res = await page.send("Runtime.evaluate", {
            expression,
            returnByValue: true,
            awaitPromise: true,
          });
          if (res.exceptionDetails) {
            throw new Error(
              res.exceptionDetails.exception?.description ??
                res.exceptionDetails.text
            );
          }
          return res.result?.value;
        },
        async close() {
          page.close();
          await browser.send("Target.closeTarget", { targetId });
        },
      };

      await waitFor(
        () =>
          tab.evaluate(
            `document.readyState === "complete" && location.href !== "about:blank"`
          ),
        { message: `Timed out loading ${url}` }
      );

      if (waitForSelector) {
        await waitFor(
          () =>
            tab.evaluate(
              `!!document.querySelector(${JSON.stringify(waitForSelector)})`
            ),
          { message: `Timed out waiting for selector ${waitForSelector} on ${url}` }
        );
      }

      return tab;
    }

    async function clearExtensionStorage() {
      const optTab = await openPage(
        `chrome-extension://${extId}/options/options.html`
      );
      try {
        await optTab.evaluate(`chrome.storage.local.clear()`);
      } finally {
        await optTab.close();
      }
    }

    async function getServiceWorkerClient() {
      const target = await waitFor(
        async () => {
          const list = await (
            await fetch(`http://127.0.0.1:${debugPort}/json`)
          ).json();
          return (
            list.find(
              (t) =>
                t.type === "service_worker" &&
                t.url.startsWith(`chrome-extension://${extId}/`)
            ) ?? null
          );
        },
        { message: "Timed out waiting for extension service worker" }
      );
      return makeCdpClient(target.webSocketDebuggerUrl);
    }

    before(async () => {
      runtimeErrors = [];

      server = http.createServer((req, res) => {
        const reqPath = (req.url ?? "/").split("?")[0].replace(/^\//, "");
        if (reqPath === "plain-invalid") {
          res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
          res.end(
            `<html><body><p id="bad">array(broken) <img src=x onerror="window.__xss=1"></p></body></html>`
          );
          return;
        }
        const siteFile = reqPath.startsWith("docs/") ? reqPath.slice(5) : null;
        if (SITE_FILES.has(siteFile)) {
          const sitePath = path.join(SITE_DIR, siteFile);
          if (fs.existsSync(sitePath)) {
            res.writeHead(200, { "Content-Type": SITE_FILES.get(siteFile) });
            res.end(fs.readFileSync(sitePath));
            return;
          }
        }
        const filePath = path.join(TEST_PAGES_DIR, reqPath);
        if (fs.existsSync(filePath)) {
          res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
          res.end(fs.readFileSync(filePath));
          return;
        }
        res.writeHead(404);
        res.end("not found");
      });

      await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
      baseUrl = `http://127.0.0.1:${server.address().port}`;

      userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "vm-e2e-"));
      debugPort = 9300 + Math.floor(Math.random() * 500);

      chrome = spawn(
        CHROME_PATH,
        [
          `--user-data-dir=${userDataDir}`,
          `--remote-debugging-port=${debugPort}`,
          "--enable-unsafe-extension-debugging",
          "--remote-allow-origins=*",
          "--no-first-run",
          "--no-default-browser-check",
          "--headless=new",
          "about:blank",
        ],
        { stdio: ["ignore", "pipe", "pipe"] }
      );

      let version;
      for (let i = 0; i < 40; i++) {
        try {
          const r = await fetch(`http://127.0.0.1:${debugPort}/json/version`);
          version = await r.json();
          break;
        } catch {
          await sleep(150);
        }
      }
      assert.ok(version?.webSocketDebuggerUrl, "Chrome DevTools failed to start");

      browser = await makeCdpClient(version.webSocketDebuggerUrl);
      const loadRes = await browser.send("Extensions.loadUnpacked", {
        path: EXT_DIR,
      });
      extId = loadRes.id;
      assert.ok(extId, "Extension failed to load");
      const sw = await getServiceWorkerClient();
      sw.close();
    });

    beforeEach(() => {
      runtimeErrors = [];
    });

    afterEach(() => {
      assert.deepEqual(runtimeErrors, []);
    });

    after(async () => {
      browser?.close();
      chrome?.kill("SIGKILL");
      server?.close();
      await sleep(250);
      if (userDataDir) {
        fs.rmSync(userDataDir, { recursive: true, force: true });
      }
    });

    it("opens the live docs demo with the current manifest version and viewer", async () => {
      const manifest = JSON.parse(fs.readFileSync(path.join(EXT_DIR, "manifest.json"), "utf8"));
      const tab = await openPage(`${baseUrl}/docs/index.html`, {
        waitForSelector: "#showVarDump:not(:disabled)",
      });
      try {
        assert.equal(
          await tab.evaluate(`document.querySelector("#version").textContent`),
          `v${manifest.version}`
        );
        const result = await tab.evaluate(`(() => {
          document.querySelector("#showVarDump").click();
          const root = document.querySelector("[data-var-masterpiece]").shadowRoot;
          const tree = root.querySelector(".vd-tree");
          const title = "Ruby at Dusk";
          const text = tree.textContent;
          root.querySelector('[aria-label="Collapse all"]').click();
          const collapsed = !tree.textContent.includes(title);
          root.querySelector('[aria-label="Expand all"]').click();
          const expanded = tree.textContent.includes(title);
          const hasSettings = !!root.querySelector('[aria-label="Settings"]');
          root.querySelector('.close-btn').click();
          return { text, collapsed, expanded, hasSettings,
            closed: !document.querySelector("[data-var-masterpiece]") };
        })()`);
        assert.match(result.text, /Ruby at Dusk/);
        assert.equal(result.collapsed, true);
        assert.equal(result.expanded, true);
        assert.equal(result.hasSettings, false);
        assert.equal(result.closed, true);
      } finally {
        await tab.close();
      }
    });

    it("autoruns and renders key fixtures cleanly inside Shadow DOM", async () => {
      const cases = [
        { file: "quotes-and-multiline-strings.html", minNodes: 11 },
        { file: "floats-and-scientific-notation.html", minNodes: 5 },
        { file: "all-types-and-references.html", minNodes: 19 },
        { file: "multiple-dumps-with-resource.html", minNodes: 6 },
      ];

      for (const { file, minNodes } of cases) {
        const tab = await openPage(`${baseUrl}/${file}`, {
          waitForSelector: "[data-var-masterpiece]",
        });
        try {
          const result = await tab.evaluate(`(() => {
            const host = document.querySelector("[data-var-masterpiece]");
            const sr = host?.shadowRoot;
            const tree = sr?.querySelector(".vd-tree");
            return {
              hasHost: !!host,
              hasShadowRoot: !!sr,
              nodes: tree ? tree.querySelectorAll("li").length : 0,
              whiteSpace: tree ? getComputedStyle(tree).whiteSpace : null,
              footerText: sr?.querySelector(".footer span")?.textContent?.trim() ?? "",
            };
          })()`);

          assert.equal(result.hasHost, true, `${file}: modal did not mount`);
          assert.equal(result.hasShadowRoot, true, `${file}: missing shadowRoot`);
          assert.ok(
            result.nodes >= minNodes,
            `${file}: expected >= ${minNodes} nodes, got ${result.nodes}`
          );
          assert.equal(
            result.whiteSpace,
            "normal",
            `${file}: .vd-tree white-space must be normal to prevent template gaps`
          );
          assert.match(
            result.footerText,
            /^(var_dump|\d+ var_dumps) made into a masterpiece in \d+(\.\d+)?ms$/,
            `${file}: unexpected footer text "${result.footerText}"`
          );
        } finally {
          await tab.close();
        }
      }
    });

    it("safely renders HTML strings and decodes entities without double-escaping", async () => {
      const tab4 = await openPage(`${baseUrl}/html-in-keys-and-values.html`, {
        waitForSelector: "[data-var-masterpiece]",
      });
      try {
        const res = await tab4.evaluate(`(() => {
          const tree = document.querySelector("[data-var-masterpiece]")?.shadowRoot?.querySelector(".vd-tree");
          return {
            anchorCount: tree?.querySelectorAll("a").length ?? -1,
            text: tree?.textContent ?? "",
          };
        })()`);
        assert.equal(res.anchorCount, 0, "HTML inside var_dump must not inject <a> elements");
        assert.match(res.text, /<a href="#">link<\/a>/);
        assert.match(res.text, /<a href="#">key<\/a>/);
      } finally {
        await tab4.close();
      }

      const tab10 = await openPage(
        `${baseUrl}/dashes-apostrophes-and-angle-bracket.html`,
        { waitForSelector: "[data-var-masterpiece]" }
      );
      try {
        const text = await tab10.evaluate(
          `document.querySelector("[data-var-masterpiece]")?.shadowRoot?.querySelector(".vd-tree")?.textContent ?? ""`
        );
        assert.match(text, /<--- I sure hope you see dashses over there/);
        assert.doesNotMatch(text, /&lt;---/);
      } finally {
        await tab10.close();
      }
    });

    it("maintains uniform nesting indentation and non-overlapping chevrons on nested-wp-query-object.html", async () => {
      const tab = await openPage(`${baseUrl}/nested-wp-query-object.html`, {
        waitForSelector: "[data-var-masterpiece]",
      });
      try {
        const layout = await tab.evaluate(`(() => {
          const sr = document.querySelector("[data-var-masterpiece]")?.shadowRoot;
          const modal = sr.querySelector(".modal");
          const topItems = Array.from(sr.querySelectorAll(".vd-tree > ul.root > li > ul > li"));
          const queryLi = topItems.find(li => li.querySelector(".key")?.textContent === "query:");
          const queryVarsLi = topItems.find(li => li.querySelector(".key")?.textContent === "query_vars:");

          const queryChildUl = queryLi?.querySelector(":scope > ul");
          const queryVarsChildUl = queryVarsLi?.querySelector(":scope > ul");

          const queryKeyRect = queryLi?.querySelector(".key").getBoundingClientRect();
          const queryBtnRect = queryLi?.querySelector(".toggle-btn").getBoundingClientRect();

          const parentUlLeft = queryLi?.parentElement?.getBoundingClientRect().left ?? 0;

          return {
            modalBg: getComputedStyle(modal).backgroundColor,
            queryChildLeft: queryChildUl?.getBoundingClientRect().left ?? -1,
            queryVarsChildLeft: queryVarsChildUl?.getBoundingClientRect().left ?? -2,
            chevronLeft: queryBtnRect?.left ?? 0,
            chevronRight: queryBtnRect?.right ?? 0,
            parentUlLeft,
            keyLeft: queryKeyRect?.left ?? 0,
          };
        })()`);

        assert.equal(layout.modalBg, "rgb(255, 255, 255)");
        assert.equal(
          Math.round(layout.queryChildLeft),
          Math.round(layout.queryVarsChildLeft),
          "Child lists under query: and query_vars: must align identically"
        );
        assert.ok(
          layout.chevronLeft > layout.parentUlLeft + 1,
          `Toggle chevron (left=${layout.chevronLeft}) overlaps guide line (left=${layout.parentUlLeft})`
        );
        assert.ok(
          layout.chevronRight <= layout.keyLeft,
          `Toggle chevron (right=${layout.chevronRight}) overlaps key (left=${layout.keyLeft})`
        );
      } finally {
        await tab.close();
      }
    });

    it("renders chevrons for empty arrays/objects without shifting layout on click", async () => {
      const tab = await openPage(`${baseUrl}/all-types-and-references.html`, {
        waitForSelector: "[data-var-masterpiece]",
      });
      try {
        const res = await tab.evaluate(`(() => {
          const sr = document.querySelector("[data-var-masterpiece]")?.shadowRoot;
          const items = Array.from(sr.querySelectorAll(".vd-tree li"));
          const emptyNames = ["normalArray:", "normalObject:", "array:", "arrayReference:", "object:", "objectReference:"];
          const missingChevrons = emptyNames.filter((name) => {
            const li = items.find((el) => el.querySelector(".key")?.textContent === name);
            return !li?.querySelector(":scope > .toggle-btn");
          });
          const emptyWithUl = emptyNames.filter((name) => {
            const li = items.find((el) => el.querySelector(".key")?.textContent === name);
            return !!li?.querySelector(":scope > ul");
          });

          const normalArrayLi = items.find((el) => el.querySelector(".key")?.textContent === "normalArray:");
          const nextLi = normalArrayLi.nextElementSibling;
          const topBefore = nextLi.getBoundingClientRect().top;
          normalArrayLi.querySelector(":scope > .toggle-btn").click();
          const topAfter = nextLi.getBoundingClientRect().top;

          return { missingChevrons, emptyWithUl, topBefore, topAfter };
        })()`);

        assert.deepEqual(res.missingChevrons, []);
        assert.deepEqual(res.emptyWithUl, []);
        assert.equal(res.topAfter, res.topBefore);
      } finally {
        await tab.close();
      }
    });

    it("supports collapse/expand all, cascade toggle, fullscreen, and Escape/Close", async () => {
      const tab = await openPage(`${baseUrl}/nested-wp-query-object.html`, {
        waitForSelector: "[data-var-masterpiece]",
      });
      try {
        const res = await tab.evaluate(`(async () => {
          const sr = document.querySelector("[data-var-masterpiece]")?.shadowRoot;
          const tree = sr.querySelector(".vd-tree");
          const collapseBtn = sr.querySelector('[aria-label="Collapse all"]');
          const expandBtn = sr.querySelector('[aria-label="Expand all"]');
          const fullBtn = sr.querySelector('[aria-label="Toggle fullscreen"]');
          const modal = sr.querySelector(".modal");

          await Promise.all(
            modal.getAnimations({ subtree: false }).map((a) => a.finished.catch(() => {}))
          );

          const initialLis = tree.querySelectorAll("li").length;
          const initialHeaderTop = sr.querySelector(".header").getBoundingClientRect().top;

          collapseBtn.click();
          const collapsedLis = tree.querySelectorAll("li").length;
          const collapsedHeaderTop = sr.querySelector(".header").getBoundingClientRect().top;

          expandBtn.click();
          const expandedLis = tree.querySelectorAll("li").length;

          // Collapse just root toggle button (cascade defaults to true)
          const rootBtn = tree.querySelector(".toggle-btn");
          rootBtn.click();
          const afterRootCollapse = tree.querySelectorAll("li").length;

          // Re-expand root — nested children should remain collapsed because cascade=true
          tree.querySelector(".toggle-btn").click();
          const nestedStillCollapsed =
            tree.querySelectorAll(".toggle-btn.closed").length > 0;

          fullBtn.click();
          const isFull = modal.classList.contains("full-screen");

          // Escape key closes modal
          window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
          const removedByEscape = !document.querySelector("[data-var-masterpiece]");

          return {
            initialLis,
            collapsedLis,
            expandedLis,
            initialHeaderTop,
            collapsedHeaderTop,
            afterRootCollapse,
            nestedStillCollapsed,
            isFull,
            removedByEscape,
          };
        })()`);

        assert.ok(res.initialLis > 50);
        assert.equal(res.collapsedLis, 1);
        assert.equal(res.expandedLis, res.initialLis);
        assert.equal(
          Math.round(res.collapsedHeaderTop),
          Math.round(res.initialHeaderTop),
          "Header top offset must stay fixed when collapsing a tall dump"
        );
        assert.equal(res.afterRootCollapse, 1);
        assert.equal(res.nestedStillCollapsed, true);
        assert.equal(res.isFull, true);
        assert.equal(res.removedByEscape, true);
      } finally {
        await tab.close();
      }
    });

    it("saves options in options.html and applies custom colors to the modal", async () => {
      try {
        const optTab = await openPage(
          `chrome-extension://${extId}/options/options.html`
        );
        try {
          await waitFor(
            () =>
              optTab.evaluate(
                `!!document.querySelector("var-masterpiece-options")?.shadowRoot?.querySelector("#intColor")`
              ),
            { message: "Timed out waiting for options form to load" }
          );

          const saved = await optTab.evaluate(`(async () => {
            const el = document.querySelector("var-masterpiece-options");
            const sr = el?.shadowRoot;
            const intInput = sr.querySelector("#intColor");
            intInput.value = "rgb(1, 2, 3)";
            intInput.dispatchEvent(new Event("input", { bubbles: true }));
            sr.querySelector("button.save-btn").click();
            return !!sr;
          })()`);

          assert.equal(saved, true);

          const status = await waitFor(
            () =>
              optTab.evaluate(
                `document.querySelector("var-masterpiece-options")?.shadowRoot?.querySelector(".saved-status")?.textContent?.trim() ?? ""`
              ),
            { message: "Timed out waiting for saved status" }
          );
          const storedIntColor = await optTab.evaluate(
            `(async () => (await chrome.storage.local.get(["intColor"])).intColor)()`
          );

          assert.equal(status, "Options saved!");
          assert.equal(storedIntColor, "rgb(1, 2, 3)");
        } finally {
          await optTab.close();
        }

        const tab = await openPage(
          `${baseUrl}/multiple-dumps-with-resource.html`,
          { waitForSelector: "[data-var-masterpiece]" }
        );
        try {
          const intColor = await tab.evaluate(`(() => {
            const intEl = document.querySelector("[data-var-masterpiece]")?.shadowRoot?.querySelector(".int");
            return intEl ? getComputedStyle(intEl).color : null;
          })()`);
          assert.equal(intColor, "rgb(1, 2, 3)");
        } finally {
          await tab.close();
        }
      } finally {
        await clearExtensionStorage();
      }
    });

    it('coerces legacy string "false" options to boolean false', async () => {
      try {
        const optTab = await openPage(
          `chrome-extension://${extId}/options/options.html`
        );
        try {
          const res = await optTab.evaluate(`(async () => {
            await chrome.storage.local.set({ autorun: "false", cascade: "false" });
            const response = await chrome.runtime.sendMessage({ action: "getAllOptions" });
            const stored = await chrome.storage.local.get(["autorun", "cascade"]);
            return { response, stored };
          })()`);

          assert.equal(res.response.autorun, false);
          assert.equal(res.response.cascade, false);
          assert.equal(res.stored.autorun, false);
          assert.equal(res.stored.cascade, false);
        } finally {
          await optTab.close();
        }
      } finally {
        await clearExtensionStorage();
      }
    });

    it("shows unparsed fallback UI safely on /plain-invalid without executing XSS", async () => {
      const tab = await openPage(`${baseUrl}/plain-invalid`);
      const sw = await getServiceWorkerClient();
      try {
        // Autorun should not mount on HTML pages that don't start with a var_dump.
        const mountedOnLoad = await tab.evaluate(
          `!!document.querySelector("[data-var-masterpiece]")`
        );
        assert.equal(mountedOnLoad, false);

        await tab.evaluate(`(() => {
          window.__xss = false;
          const range = document.createRange();
          range.selectNodeContents(document.querySelector("#bad"));
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
        })()`);

        await sw.send("Runtime.enable");
        await sw.send("Runtime.evaluate", {
          expression: `(async () => {
            const tabs = await chrome.tabs.query({});
            await Promise.all(
              tabs
                .filter((t) => t.id !== undefined)
                .map((t) =>
                  chrome.tabs
                    .sendMessage(t.id, { action: "displayVarDump" })
                    .catch(() => {})
                )
            );
          })()`,
          awaitPromise: true,
        });

        await waitFor(
          () => tab.evaluate(`!!document.querySelector("[data-var-masterpiece]")`),
          { message: "Timed out waiting for fallback modal on /plain-invalid" }
        );

        const res = await tab.evaluate(`(() => {
          const sr = document.querySelector("[data-var-masterpiece]")?.shadowRoot;
          return {
            failedMsg: sr?.querySelector(".failed-message")?.textContent?.trim() ?? "",
            preText: sr?.querySelector("pre")?.textContent ?? "",
            preImgCount: sr?.querySelectorAll("pre img").length ?? -1,
            footerText: sr?.querySelector(".footer-label")?.textContent?.trim() ?? "",
            xssRan: !!window.__xss,
          };
        })()`);

        assert.match(res.failedMsg, /not able to parse/i);
        assert.match(res.preText, /array\(broken\)/);
        assert.equal(res.preImgCount, 0);
        assert.equal(res.footerText, "Unparsed selection");
        assert.equal(res.xssRan, false);
      } finally {
        sw.close();
        await tab.close();
      }
    });
  }
);
