import { LitElement, html, css } from "lit";
import { COLOR_FIELDS } from "../constants.js";

const DEFAULT_COLOR = "default";

export class VarMasterpieceOptions extends LitElement {
  static properties = {
    _cascade: { state: true },
    _autorun: { state: true },
    _colors: { state: true },
    _loaded: { state: true },
    _savedMessage: { state: true },
  };

  static styles = css`
    :host {
      display: block;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
        Helvetica, Arial, sans-serif;
      color: #1a1a1a;
      background-color: #f6f6f6;
      min-height: 100vh;
    }

    .container {
      margin: 0 auto;
      max-width: 600px;
      padding: 20px 16px;
    }

    .card {
      background-color: #fff;
      border: 1px solid #e0e0e0;
      border-radius: 6px;
      padding: 18px 20px;
      margin-bottom: 16px;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
    }

    h1 {
      margin: 0;
      text-align: center;
      font-size: 22px;
      font-weight: 600;
    }

    h1 a {
      color: #bc2d09;
      text-decoration: none;
    }

    h1 a:hover {
      text-decoration: underline;
    }

    h2 {
      margin: 0 0 4px;
      font-size: 16px;
      font-weight: 600;
    }

    p.hint {
      margin: 0 0 12px;
      font-size: 13px;
      color: #666;
    }

    .radio-group {
      display: flex;
      gap: 20px;
    }

    .radio-group label {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 14px;
      cursor: pointer;
    }

    .color-grid {
      display: grid;
      grid-template-columns: 90px 1fr;
      gap: 8px 12px;
      align-items: center;
    }

    .color-grid label {
      font-size: 14px;
      font-weight: 500;
    }

    .color-grid input[type="text"] {
      padding: 6px 10px;
      font-size: 14px;
      font-family: monospace;
      border: 1px solid #ccc;
      border-radius: 4px;
    }

    .actions {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    button.save-btn {
      padding: 8px 18px;
      border: none;
      border-radius: 4px;
      background-color: #bc2d09;
      color: #fff;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
    }

    button.save-btn:hover {
      background-color: #9e2507;
    }

    .saved-status {
      font-size: 13px;
      color: #1f7a1f;
      font-weight: 500;
    }

    a {
      color: #bc2d09;
    }
  `;

  constructor() {
    super();
    this._cascade = true;
    this._autorun = true;
    this._colors = Object.fromEntries(
      COLOR_FIELDS.map(({ key }) => [key, DEFAULT_COLOR])
    );
    this._loaded = false;
    this._savedMessage = "";
    this._statusTimer = null;
  }

  connectedCallback() {
    super.connectedCallback();
    this._restoreOptions();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._statusTimer) {
      clearTimeout(this._statusTimer);
      this._statusTimer = null;
    }
  }

  async _restoreOptions() {
    const colorKeys = COLOR_FIELDS.map((f) => f.key);
    const vals = await chrome.storage.local.get([
      ...colorKeys,
      "cascade",
      "autorun",
    ]);

    const nextColors = {};
    for (const key of colorKeys) {
      nextColors[key] = vals[key] === undefined ? DEFAULT_COLOR : vals[key];
    }

    this._colors = nextColors;
    this._cascade = vals.cascade === undefined ? true : vals.cascade === "true" || vals.cascade === true;
    this._autorun = vals.autorun === undefined ? true : vals.autorun === "true" || vals.autorun === true;
    this._loaded = true;
  }

  async _saveOptions(event) {
    event.preventDefault();

    await chrome.storage.local.set({
      ...this._colors,
      cascade: this._cascade,
      autorun: this._autorun,
    });

    this._savedMessage = "Options saved!";
    if (this._statusTimer) {
      clearTimeout(this._statusTimer);
    }
    this._statusTimer = setTimeout(() => {
      this._savedMessage = "";
      this._statusTimer = null;
    }, 2500);
  }

  _onColorInput(key, value) {
    this._colors = { ...this._colors, [key]: value };
  }

  render() {
    if (!this._loaded) {
      return html`<div class="container">Loading settings…</div>`;
    }

    return html`
      <form class="container" @submit=${this._saveOptions}>
        <div class="card">
          <h1>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://chrome.google.com/webstore/detail/varmasterpiece/chfhddogiigmfpkcmgfpolalagdcamkl"
              >var_masterpiece</a
            >
            settings
          </h1>
        </div>

        <div class="card">
          <h2>Have "close" cascade down</h2>
          <p class="hint">
            Do you want closing a structure to also close all substructures?
          </p>
          <div class="radio-group">
            <label>
              <input
                type="radio"
                name="cascade"
                .checked=${this._cascade === true}
                @change=${() => {
                  this._cascade = true;
                }}
              />
              Yes
            </label>
            <label>
              <input
                type="radio"
                name="cascade"
                .checked=${this._cascade === false}
                @change=${() => {
                  this._cascade = false;
                }}
              />
              No
            </label>
          </div>
        </div>

        <div class="card">
          <h2>Autorun</h2>
          <p class="hint">
            If selected, var_masterpiece will try to find a var_dump on the page
            automatically.
          </p>
          <div class="radio-group">
            <label>
              <input
                type="radio"
                name="autorun"
                .checked=${this._autorun === true}
                @change=${() => {
                  this._autorun = true;
                }}
              />
              Yes
            </label>
            <label>
              <input
                type="radio"
                name="autorun"
                .checked=${this._autorun === false}
                @change=${() => {
                  this._autorun = false;
                }}
              />
              No
            </label>
          </div>
        </div>

        <div class="card">
          <h2>Custom Styling</h2>
          <p class="hint">
            Use any CSS color value, or <code>"default"</code> for the built-in
            theme.
          </p>
          <div class="color-grid">
            ${COLOR_FIELDS.map(
              ({ key, label }) => html`
                <label for=${key}>${label}:</label>
                <input
                  id=${key}
                  type="text"
                  .value=${this._colors[key]}
                  @input=${(e) => this._onColorInput(key, e.target.value)}
                />
              `
            )}
          </div>
        </div>

        <div class="card">
          <h2>Save Your Changes</h2>
          <div class="actions">
            <button type="submit" class="save-btn">Save!</button>
            ${this._savedMessage
              ? html`<span class="saved-status">${this._savedMessage}</span>`
              : ""}
          </div>
        </div>

        <div class="card">
          <h2>Contribute</h2>
          <p class="hint">This is an open source project!</p>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/PhilipReasa/var_dump"
            >https://github.com/PhilipReasa/var_dump</a
          >
        </div>
      </form>
    `;
  }
}

if (!customElements.get("var-masterpiece-options")) {
  customElements.define("var-masterpiece-options", VarMasterpieceOptions);
}
