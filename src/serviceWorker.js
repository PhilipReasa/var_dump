import { ACTIONS, COLOR_FIELDS, coerceOptionBoolean } from "./constants.js";

const CONTEXT_MENU_ID = "var_dump_here";

/**
 * Adds a "var_dump here" item to the selection context menu. Removing first
 * prevents duplicates when the service worker wakes up.
 */
chrome.contextMenus.removeAll(() => {
  chrome.contextMenus.create({
    id: CONTEXT_MENU_ID,
    title: "var_dump here",
    contexts: ["selection"],
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === CONTEXT_MENU_ID && tab?.id !== undefined) {
    chrome.tabs
      .sendMessage(tab.id, { action: ACTIONS.displayVarDump })
      .catch(() => {
        // Content script is not available in this tab (e.g. chrome:// pages,
        // file:// URLs without file access, or tabs opened before reload).
      });
  }
});

/**
 * Handles reading/normalizing extension options from local storage.
 */
chrome.runtime.onMessage.addListener((request, _sender, sendResponse) => {
  if (request.action === ACTIONS.openOptionsPage) {
    chrome.runtime.openOptionsPage();
    return false;
  }

  if (request.action !== ACTIONS.getAllOptions) {
    return false;
  }

  (async () => {
    function getRawValueFromLocalStorage(keyName) {
      return new Promise((resolve) => {
        chrome.storage.local.get([keyName], (val) => {
          resolve(val[keyName]);
        });
      });
    }

    async function getFromLocalStorage(localStorageName) {
      const val = await getRawValueFromLocalStorage(localStorageName);
      if (val === undefined || val === "default") {
        return null;
      }
      return val;
    }

    async function getColors() {
      const colors = {};
      for (const { key, cssKey } of COLOR_FIELDS) {
        colors[cssKey] = await getFromLocalStorage(key);
      }
      return colors;
    }

    async function normalizeBoolean(keyName, val) {
      const coercedVal = coerceOptionBoolean(val, true);
      return new Promise((resolve) => {
        chrome.storage.local.set({ [keyName]: coercedVal }, () => {
          resolve(coercedVal);
        });
      });
    }

    const colors = await getColors();

    const autoRunConfig = await normalizeBoolean(
      "autorun",
      await getRawValueFromLocalStorage("autorun")
    );

    const cascadeConfig = await normalizeBoolean(
      "cascade",
      await getRawValueFromLocalStorage("cascade")
    );

    sendResponse({
      colors,
      autorun: autoRunConfig,
      cascade: cascadeConfig,
    });
  })();

  return true;
});
