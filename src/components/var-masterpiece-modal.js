import { html, render } from "lit";
import { COLOR_FIELDS } from "../constants.js";
import {
  iconBrandMark,
  iconCollapseAll,
  iconExpandAll,
  iconMaximize,
  iconMinimize,
  iconSettings,
  iconClose,
} from "./icons.js";
import {
  TREE_STYLES,
  collectCollapsible,
  renderVarDumpTree,
} from "./var-dump-tree.js";

const MODAL_STYLES = `
  :host {
    all: initial;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
      Helvetica, Arial, sans-serif;
    color: #1c1917;
  }

  @keyframes vm-backdrop-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes vm-modal-in {
    from {
      opacity: 0;
      transform: translateY(10px) scale(0.985);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .backdrop {
    position: fixed;
    inset: 0;
    z-index: 2147483647;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding: 48px 36px 36px;
    background-color: rgba(28, 25, 23, 0.42);
    backdrop-filter: blur(4px);
    box-sizing: border-box;
    animation: vm-backdrop-in 160ms ease-out;
  }

  .backdrop.full-screen {
    padding: 0;
    background-color: transparent;
    backdrop-filter: none;
  }

  .modal {
    position: relative;
    width: min(1060px, 100%);
    max-height: 100%;
    display: flex;
    flex-direction: column;
    background-color: #fff;
    border: 1px solid #e5e0d7;
    border-radius: 14px;
    box-shadow:
      0 32px 72px -16px rgba(28, 25, 23, 0.34),
      0 10px 24px -8px rgba(28, 25, 23, 0.12),
      0 0 0 1px rgba(255, 255, 255, 0.6) inset;
    box-sizing: border-box;
    overflow: hidden;
    animation: vm-modal-in 210ms cubic-bezier(0.16, 1, 0.3, 1);
  }

  .modal::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2.5px;
    background: linear-gradient(90deg, #b83214 0%, #d95f32 55%, #b83214 100%);
    pointer-events: none;
    z-index: 2;
  }

  .modal.full-screen {
    width: 100%;
    height: 100%;
    max-height: 100%;
    border: none;
    border-radius: 0;
    box-shadow: none;
  }

  @media (prefers-reduced-motion: reduce) {
    .backdrop,
    .modal {
      animation: none;
    }
  }

  .header {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    background-color: #faf9f6;
    border-bottom: 1px solid #e9e4db;
    color: #44403c;
    padding: 2px 14px 0 18px;
    height: 52px;
    box-sizing: border-box;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
      Helvetica, Arial, sans-serif;
    font-size: 12.5px;
  }

  .header-group {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .brand {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    margin-right: 10px;
    color: #1c1917;
    user-select: none;
  }

  .brand-mark {
    width: 26px;
    height: 26px;
    display: block;
    flex-shrink: 0;
  }

  .wordmark {
    font-family: Georgia, "Iowan Old Style", "Palatino Linotype", serif;
    font-size: 15.5px;
    letter-spacing: -0.015em;
    color: #1c1917;
    line-height: 1;
  }

  .wordmark-var {
    font-weight: 700;
  }

  .wordmark-masterpiece {
    font-style: italic;
    font-weight: 400;
    color: #b83214;
  }

  .segmented {
    display: inline-flex;
    align-items: center;
    height: 30px;
    padding: 2px;
    border-radius: 8px;
    background-color: #f1ede4;
    border: 1px solid #e5dfd3;
    box-sizing: border-box;
  }

  .segmented-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 26px;
    height: 24px;
    padding: 0;
    border: none;
    border-radius: 6px;
    background: transparent;
    color: #57534e;
    cursor: pointer;
    transition: background-color 0.14s ease, color 0.14s ease,
      box-shadow 0.14s ease;
  }

  .segmented-btn:hover {
    background-color: #fff;
    color: #1c1917;
    box-shadow: 0 1px 2px rgba(28, 25, 23, 0.08);
  }

  .segmented-btn:focus-visible {
    outline: 2px solid #b83214;
    outline-offset: 1px;
  }

  .segmented-divider {
    width: 1px;
    height: 14px;
    background-color: #dcd5c7;
    margin: 0 1px;
  }

  .divider {
    width: 1px;
    height: 18px;
    background-color: #e2dcd1;
    margin: 0 4px;
  }

  .header-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    height: 30px;
    padding: 0 10px;
    border: 1px solid transparent;
    border-radius: 7px;
    background: transparent;
    color: #57534e;
    font: inherit;
    font-weight: 500;
    cursor: pointer;
    transition: background-color 0.14s ease, color 0.14s ease,
      border-color 0.14s ease;
  }

  .header-btn.icon-only {
    width: 30px;
    padding: 0;
  }

  .header-btn:hover {
    background-color: #efebe3;
    border-color: #e5dfd3;
    color: #1c1917;
  }

  .header-btn.close-btn:hover {
    background-color: #fef2f2;
    border-color: #fecaca;
    color: #b42318;
  }

  .header-btn:focus-visible {
    outline: 2px solid #b83214;
    outline-offset: 1px;
  }

  .icon {
    width: 15px;
    height: 15px;
    display: block;
    flex-shrink: 0;
  }

  .body {
    flex: 1;
    overflow: auto;
    padding: 24px 28px 28px 42px;
    scrollbar-width: thin;
    scrollbar-color: #d6d0c4 transparent;
  }

  .body::-webkit-scrollbar {
    width: 10px;
    height: 10px;
  }

  .body::-webkit-scrollbar-thumb {
    background-color: #d6d0c4;
    border-radius: 999px;
    border: 2px solid transparent;
    background-clip: content-box;
  }

  .body::-webkit-scrollbar-thumb:hover {
    background-color: #a8a29e;
  }

  .footer {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px;
    height: 32px;
    background-color: #faf9f6;
    border-top: 1px solid #efebe3;
    font-size: 11px;
    color: #78716c;
    letter-spacing: 0.01em;
  }

  .kbd {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 10px;
    padding: 1px 5px;
    border-radius: 4px;
    background-color: #fff;
    border: 1px solid #dcd6ca;
    color: #57534e;
    margin-right: 4px;
  }

  .failed-message {
    padding: 13px 16px;
    margin-bottom: 16px;
    background-color: #fef3f2;
    border: 1px solid #fecdca;
    border-radius: 8px;
    color: #912018;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
      Helvetica, Arial, sans-serif;
    font-size: 13px;
    line-height: 1.5;
  }

  .failed-message a {
    color: #912018;
    font-weight: 600;
    text-decoration: underline;
  }

  pre {
    margin: 0;
    padding: 16px;
    background-color: #faf9f6;
    border: 1px solid #e9e4db;
    border-radius: 8px;
    white-space: pre-wrap;
    word-break: break-word;
    font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas,
      monospace;
    font-size: 13px;
    line-height: 1.55;
    color: #44403c;
  }

  ${TREE_STYLES}
`;

function colorStyleString(colors) {
  const vars = [];
  for (const { cssKey } of COLOR_FIELDS) {
    if (colors?.[cssKey]) {
      vars.push(`--vd-${cssKey}: ${colors[cssKey]}`);
    }
  }
  return vars.join("; ");
}

function formatFooterLabel(hasDumps, dumpCount) {
  if (!hasDumps) {
    return "Unparsed selection";
  }
  const noun = dumpCount > 1 ? `${dumpCount} var_dumps` : "var_dump";
  return `${noun} made into a masterpiece in `;
}

/**
 * Mounts a Shadow DOM modal rendered with Lit's `render()` (avoids
 * `customElements.define`, which is unavailable in Chrome MV3 content script
 * isolated worlds).
 */
function formatDuration(ms) {
  if (ms < 10) {
    return `${ms.toFixed(1)}ms`;
  }
  return `${Math.round(ms)}ms`;
}

export function mountVarMasterpieceModal({
  dumps = null,
  rawSelection = "",
  parseMs = 0,
  colors = {},
  cascade = false,
  onOpenOptions,
}) {
  const renderStart = performance.now();
  const host = document.createElement("div");
  host.setAttribute("data-var-masterpiece", "");
  const shadow = host.attachShadow({ mode: "open" });

  let fullScreen = false;
  let collapsed = new Set();

  const cleanup = () => {
    window.removeEventListener("keydown", onKeyDown);
    host.remove();
  };

  const onKeyDown = (event) => {
    if (event.key === "Escape") {
      cleanup();
    }
  };

  const onBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      cleanup();
    }
  };

  const expandAll = () => {
    if (collapsed.size === 0) {
      return;
    }
    collapsed = new Set();
    draw();
  };

  const collapseAll = () => {
    const next = new Set();
    for (const dump of dumps ?? []) {
      collectCollapsible(dump, next);
    }
    collapsed = next;
    draw();
  };

  const toggleNode = (node) => {
    const next = new Set(collapsed);
    if (next.has(node)) {
      next.delete(node);
    } else {
      next.add(node);
      if (cascade) {
        for (const child of node.values ?? []) {
          collectCollapsible(child.value, next);
        }
      }
    }
    collapsed = next;
    draw();
  };

  const toggleFullScreen = () => {
    fullScreen = !fullScreen;
    draw();
  };

  const draw = () => {
    const hasDumps = Array.isArray(dumps);
    const dumpCount = hasDumps ? dumps.length : 0;
    const footerLabel = formatFooterLabel(hasDumps, dumpCount);

    render(
      html`
        <style>${MODAL_STYLES}</style>
        <div
          class="backdrop ${fullScreen ? "full-screen" : ""}"
          @click=${onBackdropClick}
        >
          <div
            class="modal ${fullScreen ? "full-screen" : ""}"
            style=${colorStyleString(colors)}
            role="dialog"
            aria-label="var_masterpiece viewer"
          >
            <div class="header">
              <div class="header-group">
                <span class="brand">
                  ${iconBrandMark()}
                  <span class="wordmark"
                    ><span class="wordmark-var">var_</span
                    ><span class="wordmark-masterpiece">masterpiece</span></span
                  >
                </span>
              </div>

              <div class="header-group">
                ${hasDumps
                  ? html`
                      <div
                        class="segmented"
                        role="group"
                        aria-label="Tree expansion"
                      >
                        <button
                          type="button"
                          class="segmented-btn"
                          title="Expand all"
                          aria-label="Expand all"
                          @click=${expandAll}
                        >
                          ${iconExpandAll()}
                        </button>
                        <span
                          class="segmented-divider"
                          aria-hidden="true"
                        ></span>
                        <button
                          type="button"
                          class="segmented-btn"
                          title="Collapse all"
                          aria-label="Collapse all"
                          @click=${collapseAll}
                        >
                          ${iconCollapseAll()}
                        </button>
                      </div>
                      <span class="divider" aria-hidden="true"></span>
                      <button
                        type="button"
                        class="header-btn icon-only"
                        title=${fullScreen ? "Exit fullscreen" : "Fullscreen"}
                        aria-label="Toggle fullscreen"
                        @click=${toggleFullScreen}
                      >
                        ${fullScreen ? iconMinimize() : iconMaximize()}
                      </button>
                      ${onOpenOptions
                        ? html`
                            <button
                              type="button"
                              class="header-btn icon-only"
                              title="Settings"
                              aria-label="Settings"
                              @click=${onOpenOptions}
                            >
                              ${iconSettings()}
                            </button>
                          `
                        : ""}
                    `
                  : ""}
                <button
                  type="button"
                  class="header-btn icon-only close-btn"
                  title="Close (Esc)"
                  aria-label="Close"
                  @click=${cleanup}
                >
                  ${iconClose()}
                </button>
              </div>
            </div>

            <div class="body">
              ${hasDumps
                ? renderVarDumpTree(dumps, collapsed, toggleNode)
                : html`
                    <div class="failed-message">
                      We were not able to parse this var_dump. If this is a
                      valid var_dump, please
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://github.com/PhilipReasa/var_dump/issues"
                        >notify us</a
                      >
                      so we can get this fixed!
                    </div>
                    <pre>${rawSelection}</pre>
                  `}
            </div>

            <div class="footer">
              <span class="footer-label">${footerLabel}<span class="footer-duration"></span></span>
              <span><span class="kbd">Esc</span>to close</span>
            </div>
          </div>
        </div>
      `,
      shadow
    );
  };

  window.addEventListener("keydown", onKeyDown);
  draw();
  document.body.appendChild(host);
  const totalMs = parseMs + (performance.now() - renderStart);
  if (Array.isArray(dumps)) {
    const durationEl = shadow.querySelector(".footer-duration");
    if (durationEl) {
      durationEl.textContent = formatDuration(totalMs);
    }
  }

  return { close: cleanup, host };
}
