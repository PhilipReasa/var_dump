import { ACTIONS } from "./constants.js";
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

function showModal(dumps, rawSelection = "") {
  mountVarMasterpieceModal({
    dumps,
    rawSelection,
    colors: currentOptions.colors ?? {},
    cascade:
      currentOptions.cascade === true || currentOptions.cascade === "true",
  });
}

function autoRun() {
  const varDumpArray = parseVarDumpFromPage();
  if (Array.isArray(varDumpArray)) {
    showModal(varDumpArray);
  }
}

function runFromSelection() {
  const varDumpArray = parseVarDumpFromSelection();
  if (Array.isArray(varDumpArray)) {
    showModal(varDumpArray);
  } else {
    showModal(null, getRawSelection());
  }
}

chrome.runtime.sendMessage({ action: ACTIONS.getAllOptions }, (response) => {
  if (response) {
    currentOptions = response;
  }

  if (currentOptions.autorun === true || currentOptions.autorun === "true") {
    autoRun();
  }
});

chrome.runtime.onMessage.addListener((message) => {
  if (message.action === ACTIONS.displayVarDump) {
    runFromSelection();
  }
});
