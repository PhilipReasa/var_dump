import { html, nothing } from "lit";

const getArrowIconUrl = () =>
  chrome.runtime.getURL("images/angle-arrow-down.svg");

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
    font-family: monospace;
    font-size: 14px;
    line-height: 1.5;
    color: #000;
    white-space: normal;
  }

  .vd-tree ul {
    margin: 2px 0 2px 24px;
    padding: 0;
    list-style: none;
  }

  .vd-tree ul.root {
    margin-left: 0;
  }

  .vd-tree li {
    position: relative;
    margin: 1px 0;
  }

  .toggle-btn {
    position: absolute;
    top: 3px;
    left: -20px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    padding: 0;
    border: none;
    background: transparent;
    cursor: pointer;
    transition: transform 0.2s ease;
  }

  .toggle-btn.closed {
    transform: rotate(-90deg);
  }

  .toggle-btn img {
    width: 12px;
    height: 12px;
    display: block;
  }

  .node-line {
    display: flex;
    align-items: flex-start;
    gap: 6px;
  }

  .key {
    font-weight: bold;
    white-space: nowrap;
    flex-shrink: 0;
  }

  .object-name {
    font-weight: bold;
  }

  .null {
    color: var(--vd-null, red);
  }

  .recursion {
    color: red;
  }

  .undefined {
    color: gray;
  }

  .bool {
    color: var(--vd-bool, purple);
  }

  .int {
    color: var(--vd-int, blue);
  }

  .float {
    color: var(--vd-float, orange);
  }

  .string {
    color: var(--vd-string, green);
    white-space: pre-wrap;
    word-break: break-word;
  }

  .array {
    color: var(--vd-array, inherit);
  }

  .object {
    color: var(--vd-object, inherit);
  }

  .resource {
    color: saddlebrown;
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
  switch (node.type) {
    case "object": {
      const objectName =
        (node.className?.namespace ?? []).join("\\") +
        (node.className?.class ?? "");
      const propertyText = node.properties === 1 ? "property" : "properties";
      return html`<span class="node-header"><span class="object-name">${objectName}</span><span class="object">(object) [Object ID #${node.referenceId}] [${node.properties} ${propertyText}]</span></span>`;
    }

    case "array": {
      const elementText = node.count === 1 ? "element" : "elements";
      return html`<span class="node-header"><span class="array">(array) [${node.count} ${elementText}]</span></span>`;
    }

    case "integer":
      return html`<span class="int">(integer) ${node.value}</span>`;

    case "float":
      return html`<span class="float">(float) ${node.value}</span>`;

    case "boolean":
      return html`<span class="bool">(boolean) ${node.value}</span>`;

    case "string":
      return html`<span class="string">(string) "${decodeHtmlEntities(node.value)}"</span>`;

    case "null":
      return html`<span class="null">(null) NULL</span>`;

    case "resource":
      return html`<span class="resource">(resource) ${node.value}</span>`;

    case "recursion":
      return html`<span class="recursion">*${node.value}*</span>`;

    default:
      return html`<span class="undefined">${node.value}</span>`;
  }
}

function renderItem(node, key, collapsed, onToggle, arrowUrl) {
  if (!node) {
    return nothing;
  }

  const isCollapsible = node.type === "object" || node.type === "array";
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
          ><img src=${arrowUrl} alt="" /></button>`
        : nothing}
      <div class="node-line">
        ${key !== null
          ? html`<span class="key">${decodeHtmlEntities(String(key))}:</span>`
          : nothing}
        ${renderNodeHeader(node)}
      </div>
      ${isCollapsible && !isClosed
        ? html`<ul>${(node.values ?? []).map((child) =>
            renderItem(child.value, child.key, collapsed, onToggle, arrowUrl)
          )}</ul>`
        : nothing}
    </li>
  `;
}

export function renderVarDumpTree(dumps, collapsed, onToggle) {
  const arrowUrl = getArrowIconUrl();
  return html`
    <div class="vd-tree">
      <ul class="root">${(dumps ?? []).map((dump) =>
        renderItem(dump, null, collapsed, onToggle, arrowUrl)
      )}</ul>
    </div>
  `;
}
