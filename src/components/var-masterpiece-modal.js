import { html, render } from "lit";
import { ACTIONS } from "../constants.js";
import {
  TREE_STYLES,
  collectCollapsible,
  renderVarDumpTree,
} from "./var-dump-tree.js";

const iconUrl = (name) => chrome.runtime.getURL(`images/${name}`);

const MODAL_STYLES = `
  :host {
    all: initial;
    font-family: monospace;
    color: #000;
  }

  .modal {
    position: fixed;
    top: 10%;
    left: 10%;
    width: 80%;
    max-height: 80%;
    display: flex;
    flex-direction: column;
    background-color: #fff;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
    border-radius: 4px;
    box-sizing: border-box;
    z-index: 2147483647;
    overflow: hidden;
  }

  .modal.full-screen {
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    max-height: 100%;
    border-radius: 0;
  }

  .header {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: #bc2d09;
    color: #fff;
    padding: 0 20px;
    height: 40px;
    box-sizing: border-box;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
      Helvetica, Arial, sans-serif;
    font-size: 14px;
  }

  .header-group {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .header-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 6px;
    border: none;
    border-radius: 3px;
    background: transparent;
    color: #fff;
    font: inherit;
    cursor: pointer;
  }

  .header-btn:hover {
    background-color: rgba(255, 255, 255, 0.15);
  }

  .icon {
    width: 15px;
    height: 15px;
    display: block;
  }

  .rotate180 {
    transform: rotate(180deg);
  }

  .body {
    flex: 1;
    overflow: auto;
    padding: 28px 36px 28px 48px;
  }

  .failed-message {
    padding: 10px 14px;
    margin-bottom: 16px;
    background-color: #bc2d09;
    border-radius: 3px;
    color: #fff;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
      Helvetica, Arial, sans-serif;
    font-size: 14px;
    line-height: 1.4;
  }

  .failed-message a {
    color: #fff;
    text-decoration: underline;
  }

  pre {
    margin: 0;
    white-space: pre-wrap;
    word-break: break-word;
    font-family: monospace;
    font-size: 14px;
  }

  ${TREE_STYLES}
`;

function colorStyleString(colors) {
  const vars = [];
  for (const key of [
    "int",
    "float",
    "string",
    "bool",
    "array",
    "object",
    "null",
  ]) {
    if (colors?.[key]) {
      vars.push(`--vd-${key}: ${colors[key]}`);
    }
  }
  return vars.join("; ");
}

/**
 * Mounts a Shadow DOM modal rendered with Lit's `render()` (avoids
 * `customElements.define`, which is unavailable in Chrome MV3 content script
 * isolated worlds).
 */
export function mountVarMasterpieceModal({
  dumps = null,
  rawSelection = "",
  colors = {},
  cascade = false,
}) {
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

  const openOptions = () => {
    chrome.runtime.sendMessage({ action: ACTIONS.openOptionsPage });
  };

  const draw = () => {
    const hasDumps = Array.isArray(dumps);

    render(
      html`
        <style>${MODAL_STYLES}</style>
        <div
          class="modal ${fullScreen ? "full-screen" : ""}"
          style=${colorStyleString(colors)}
          role="dialog"
          aria-label="var_masterpiece viewer"
        >
          <div class="header">
            <div class="header-group">
              ${hasDumps
                ? html`
                    <button
                      type="button"
                      class="header-btn"
                      @click=${expandAll}
                    >
                      <img
                        class="icon"
                        src=${iconUrl("chevron-sign-down.svg")}
                        alt=""
                      />
                      Expand All
                    </button>
                    <button
                      type="button"
                      class="header-btn"
                      @click=${collapseAll}
                    >
                      <img
                        class="icon rotate180"
                        src=${iconUrl("chevron-sign-down.svg")}
                        alt=""
                      />
                      Collapse All
                    </button>
                  `
                : ""}
            </div>

            <div class="header-group">
              ${hasDumps
                ? html`
                    <button
                      type="button"
                      class="header-btn"
                      title="Toggle fullscreen"
                      aria-label="Toggle fullscreen"
                      @click=${toggleFullScreen}
                    >
                      <img class="icon" src=${iconUrl("expand.svg")} alt="" />
                    </button>
                    <button
                      type="button"
                      class="header-btn"
                      title="Settings"
                      aria-label="Settings"
                      @click=${openOptions}
                    >
                      <img class="icon" src=${iconUrl("gear.svg")} alt="" />
                    </button>
                  `
                : ""}
              <button
                type="button"
                class="header-btn"
                title="Close"
                aria-label="Close"
                @click=${cleanup}
              >
                <img class="icon" src=${iconUrl("close.svg")} alt="" />
              </button>
            </div>
          </div>

          <div class="body">
            ${hasDumps
              ? renderVarDumpTree(dumps, collapsed, toggleNode)
              : html`
                  <div class="failed-message">
                    We were not able to parse this var_dump. If this is a valid
                    var_dump, please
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
        </div>
      `,
      shadow
    );
  };

  window.addEventListener("keydown", onKeyDown);
  draw();
  document.body.appendChild(host);

  return { close: cleanup, host };
}
