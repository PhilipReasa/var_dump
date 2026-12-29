import { version } from "../var_masterpiece_extension/manifest.json";
import { parseVarDump } from "./parsing.js";
import { mountVarMasterpieceModal } from "./components/var-masterpiece-modal.js";

const example = document.querySelector("#example");
const button = document.querySelector("#showVarDump");
document.querySelector("#version").textContent = `v${version}`;

button.addEventListener("click", () => {
  const start = performance.now();
  // Match the extension, which passes HTML-escaped text to the parser.
  const dumps = parseVarDump(example.innerHTML);
  mountVarMasterpieceModal({
    dumps,
    rawSelection: example.textContent,
    parseMs: performance.now() - start,
  });
});
button.disabled = false;
