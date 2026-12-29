/**
 * Runs the PEG.js formal grammar parser (loaded globally as `varDumpParser`)
 * against the provided text.
 * @param {string | null} dumpText
 * @returns {Array | null}
 */
export function parseVarDump(dumpText) {
  if (!dumpText) {
    return null;
  }

  try {
    const trimmedDumpText = dumpText.trim();
    return globalThis.varDumpParser.parse(trimmedDumpText);
  } catch {
    return null;
  }
}

/**
 * Grabs the user's selected text while preserving newlines (which are required
 * for parsing var_dump output).
 * @returns {string}
 */
export function getSelectionHtml() {
  let html = "";
  const sel = window.getSelection();
  if (!sel) {
    return html;
  }

  const len = sel.rangeCount;
  if (len) {
    // Use an inert document so cloning selected HTML (e.g. <img onerror=...>)
    // cannot execute handlers or trigger network fetches.
    const container = document.implementation
      .createHTMLDocument("")
      .createElement("div");
    for (let i = 0; i < len; ++i) {
      container.appendChild(sel.getRangeAt(i).cloneContents());
    }
    html = container.innerHTML;
  }

  return html;
}

/**
 * Strips any leading/trailing text outside the outer `array(...)` or `object(...)`
 * boundaries of a var_dump selection.
 * @param {string} html
 * @returns {string}
 */
export function removeBadChars(html) {
  const arrayStart = html.indexOf("array(");
  const objectStart = html.indexOf("object(");

  const objectEnd = html.lastIndexOf("}");

  let start = 0;
  let end = html.length;

  if (arrayStart > -1 && objectStart > -1) {
    start = Math.min(arrayStart, objectStart);
  } else if (arrayStart > -1) {
    start = arrayStart;
  } else if (objectStart > -1) {
    start = objectStart;
  }

  if (objectEnd > -1) {
    end = objectEnd + 1;
  }

  return html.slice(start, end);
}

/**
 * Checks whether the current page body starts with a PHP var_dump.
 * Runs automatically on every page when autorun is enabled.
 * @returns {string | null}
 */
export function findVarDump() {
  if (!document.body) {
    return null;
  }

  let firstNode = document.body.firstChild;
  while (
    firstNode &&
    firstNode.nodeType === 3 &&
    !firstNode.textContent.trim()
  ) {
    firstNode = firstNode.nextSibling;
  }

  if (!firstNode || firstNode.nodeType !== 3) {
    return null;
  }

  const leading = firstNode.textContent.trimStart();
  if (!leading.startsWith("object(") && !leading.startsWith("array(")) {
    return null;
  }

  const bodyHtml = document.body.innerHTML;
  return bodyHtml ? bodyHtml.trim() : null;
}

export function parseVarDumpFromPage() {
  return parseVarDump(findVarDump());
}

export function parseVarDumpFromSelection() {
  return parseVarDump(removeBadChars(getSelectionHtml()));
}

export function getRawSelection() {
  return removeBadChars(getSelectionHtml());
}
