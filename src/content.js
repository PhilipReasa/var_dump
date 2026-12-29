import { ACTIONS, coerceOptionBoolean } from "./constants.js";
import {
  parseVarDumpFromPage,
  parseVarDumpFromSelection,
  getRawSelection,
} from "./parsing.js";
import { mountVarMasterpieceModal } from "./components/var-masterpiece-modal.js";

let currentOptions = {
  colors: {},
  autorun: false,
  cascade: false,
};

function showModal(dumps, rawSelection = "", parseMs = 0) {
  mountVarMasterpieceModal({
    dumps,
    rawSelection,
    parseMs,
    colors: currentOptions.colors ?? {},
    cascade: coerceOptionBoolean(currentOptions.cascade, false),
    onOpenOptions: () => chrome.runtime.sendMessage({ action: ACTIONS.openOptionsPage }),
  });
}

function autoRun() {
  const start = performance.now();
  const varDumpArray = parseVarDumpFromPage();
  const parseMs = performance.now() - start;
  if (Array.isArray(varDumpArray)) {
    showModal(varDumpArray, "", parseMs);
  }
}

function runFromSelection() {
  const start = performance.now();
  const varDumpArray = parseVarDumpFromSelection();
  const parseMs = performance.now() - start;
  if (Array.isArray(varDumpArray)) {
    showModal(varDumpArray, "", parseMs);
  } else {
    showModal(null, getRawSelection(), parseMs);
  }
}

chrome.runtime.sendMessage({ action: ACTIONS.getAllOptions }, (response) => {
  if (response) {
    currentOptions = response;
  }

  if (coerceOptionBoolean(currentOptions.autorun, false)) {
    autoRun();
  }
});

chrome.runtime.onMessage.addListener((message) => {
  if (message.action === ACTIONS.displayVarDump) {
    runFromSelection();
  }
});
