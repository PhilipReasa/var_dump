import { html, nothing } from "lit";
import { iconChevronRight } from "./icons.js";

let entityDecoder;
function decodeHtmlEntities(value) {
  if (typeof value !== "string" || !value.includes("&")) {
    return value;
  }
  if (!entityDecoder) {
    entityDecoder = document.createElement("textarea");
  }
  entityDecoder.innerHTML = value;
  return entityDecoder.value;
}

export const TREE_STYLES = `
  .vd-tree {
    display: block;
    font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas,
      "Liberation Mono", monospace;
    font-size: 13px;
    line-height: 1.65;
    color: #1c1917;
    white-space: normal;
  }

  .vd-tree ul {
    margin: 3px 0 6px 6px;
    padding: 0 0 0 24px;
    list-style: none;
    border-left: 1px solid #e9e4db;
  }

  .vd-tree ul.root {
    margin: 0;
    padding: 0;
    border-left: none;
  }

  .vd-tree ul.root > li + li {
    margin-top: 16px;
    padding-top: 16px;
    border-top: 1px dashed #e7e2d9;
  }

  .vd-tree ul.root > li + li > .toggle-btn {
    top: 20px;
  }

  .vd-tree li {
    position: relative;
    margin: 1px 0;
  }

  .toggle-btn {
    position: absolute;
    top: 4px;
    left: -20px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 17px;
    height: 17px;
    padding: 0;
    border: none;
    border-radius: 4px;
    background: transparent;
    color: #78716c;
    cursor: pointer;
    transform: rotate(90deg);
    transition: transform 0.18s cubic-bezier(0.16, 1, 0.3, 1),
      background-color 0.12s ease, color 0.12s ease;
  }

  .toggle-btn:hover {
    background-color: #efebe3;
    color: #1c1917;
  }

  .toggle-btn:focus-visible {
    outline: 2px solid #b83214;
    outline-offset: 1px;
  }

  .toggle-btn.closed {
    transform: rotate(0deg);
  }

  .toggle-btn .icon {
    width: 13px;
    height: 13px;
    display: block;
  }

  .node-line {
    display: flex;
    align-items: flex-start;
    gap: 7px;
    padding: 1.5px 8px;
    margin-left: -8px;
    border-radius: 5px;
    transition: background-color 0.12s ease;
  }

  .node-line:hover {
    background-color: #faf8f4;
  }

  .key {
    font-weight: 600;
    color: #292524;
    white-space: nowrap;
    flex-shrink: 0;
  }

  .key-colon {
    color: #a8a29e;
    font-weight: 400;
    margin-left: 1px;
  }

  .type-badge {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
      Helvetica, Arial, sans-serif;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    padding: 1px 5px;
    border-radius: 4px;
    border: 1px solid var(--badge-border, #e7e2d9);
    background-color: var(--badge-bg, #f7f5f0);
    color: var(--badge-color, #78716c);
    line-height: 1.35;
    display: inline-block;
    vertical-align: 1px;
    margin-right: 3px;
  }

  .ref-badge {
    font-weight: 700;
    color: #9a3412;
    margin-right: 3px;
  }

  .node-header > .ref-badge {
    margin-right: -3px;
  }

  .meta {
    font-size: 12px;
    color: #78716c;
  }

  .object-name {
    font-family: Georgia, "Iowan Old Style", "Palatino Linotype", serif;
    font-size: 14.5px;
    font-weight: 700;
    letter-spacing: -0.01em;
    color: #1c1917;
  }

  .null {
    color: var(--vd-null, #b42318);
    font-weight: 600;
    --badge-color: #b42318;
    --badge-bg: #fef3f2;
    --badge-border: #fecdca;
  }

  .recursion {
    color: #b42318;
    font-style: italic;
  }

  .undefined {
    color: #78716c;
  }

  .bool {
    color: var(--vd-bool, #6d3b8a);
    font-weight: 600;
    --badge-color: #6d3b8a;
    --badge-bg: #f6f1fa;
    --badge-border: #e4d4f0;
  }

  .int {
    color: var(--vd-int, #22449b);
    font-weight: 500;
    --badge-color: #22449b;
    --badge-bg: #eef3fc;
    --badge-border: #d3dff5;
  }

  .float {
    color: var(--vd-float, #b8531b);
    font-weight: 500;
    --badge-color: #b8531b;
    --badge-bg: #fdf3ec;
    --badge-border: #f5dcc9;
  }

  .string {
    color: var(--vd-string, #1b6b4d);
    white-space: pre-wrap;
    word-break: break-word;
    --badge-color: #1b6b4d;
    --badge-bg: #eef7f3;
    --badge-border: #cbe5d9;
  }

  .array {
    color: var(--vd-array, #44403c);
  }

  .object {
    color: var(--vd-object, #44403c);
    --badge-color: #9a3412;
    --badge-bg: #fdf4ef;
    --badge-border: #f2d8c9;
  }

  .resource {
    color: #7c4a1d;
    --badge-color: #7c4a1d;
    --badge-bg: #f9f3eb;
    --badge-border: #e8d9c5;
  }

  .node-header {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 6px;
  }
`;

export function collectCollapsible(node, targetSet) {
  if (!node || (node.type !== "object" && node.type !== "array")) {
    return;
  }
  targetSet.add(node);
  for (const child of node.values ?? []) {
    collectCollapsible(child.value, targetSet);
  }
}

function renderNodeHeader(node) {
  const refBadge = node.reference
    ? html`<span class="ref-badge" title="PHP reference">&amp;</span>`
    : nothing;

  switch (node.type) {
    case "object": {
      const objectName =
        (node.className?.namespace ?? []).join("\\") +
        (node.className?.class ?? "");
      const propertyText = node.properties === 1 ? "property" : "properties";
      return html`<span class="node-header">${refBadge}<span class="object-name">${objectName}</span><span class="object"><span class="type-badge">object</span><span class="meta">#${node.referenceId} · ${node.properties} ${propertyText}</span></span></span>`;
    }

    case "array": {
      const elementText = node.count === 1 ? "element" : "elements";
      return html`<span class="node-header">${refBadge}<span class="array"><span class="type-badge">array</span><span class="meta">${node.count} ${elementText}</span></span></span>`;
    }

    case "integer":
      return html`<span class="int">${refBadge}<span class="type-badge">int</span>${node.value}</span>`;

    case "float":
      return html`<span class="float">${refBadge}<span class="type-badge">float</span>${node.value}</span>`;

    case "boolean":
      return html`<span class="bool">${refBadge}<span class="type-badge">bool</span>${node.value}</span>`;

    case "string":
      return html`<span class="string">${refBadge}<span class="type-badge">str</span>"${decodeHtmlEntities(node.value)}"</span>`;

    case "null":
      return html`<span class="null">${refBadge}<span class="type-badge">null</span>NULL</span>`;

    case "resource":
      return html`<span class="resource">${refBadge}<span class="type-badge">res</span>${node.value}</span>`;

    case "recursion":
      return html`<span class="recursion">*${node.value}*</span>`;

    default:
      return html`<span class="undefined">${node.value}</span>`;
  }
}

function renderItem(node, key, collapsed, onToggle) {
  if (!node) {
    return nothing;
  }

  const isCollapsible = node.type === "object" || node.type === "array";
  const hasChildren =
    isCollapsible && Array.isArray(node.values) && node.values.length > 0;
  const isClosed = isCollapsible && collapsed.has(node);

  return html`
    <li>
      ${isCollapsible
        ? html`<button
            type="button"
            class="toggle-btn ${isClosed ? "closed" : ""}"
            aria-expanded=${String(!isClosed)}
            aria-label=${isClosed ? "Expand" : "Collapse"}
            @click=${() => onToggle(node)}
          >${iconChevronRight()}</button>`
        : nothing}
      <div class="node-line">
        ${key !== null
          ? html`<span class="key">${decodeHtmlEntities(String(key))}<span class="key-colon">:</span></span>`
          : nothing}
        ${renderNodeHeader(node)}
      </div>
      ${hasChildren && !isClosed
        ? html`<ul>${node.values.map((child) =>
            renderItem(child.value, child.key, collapsed, onToggle)
          )}</ul>`
        : nothing}
    </li>
  `;
}

export function renderVarDumpTree(dumps, collapsed, onToggle) {
  return html`
    <div class="vd-tree">
      <ul class="root">${(dumps ?? []).map((dump) =>
        renderItem(dump, null, collapsed, onToggle)
      )}</ul>
    </div>
  `;
}
