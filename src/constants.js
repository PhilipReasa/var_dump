export const ACTIONS = {
  getAllOptions: "getAllOptions",
  displayVarDump: "displayVarDump", // Also referenced in serviceWorker.js
  openOptionsPage: "openOptionsPage",
};

export const COLOR_FIELDS = [
  { key: "intColor", cssKey: "int", label: "Int" },
  { key: "floatColor", cssKey: "float", label: "Float" },
  { key: "stringColor", cssKey: "string", label: "String" },
  { key: "boolColor", cssKey: "bool", label: "Bool" },
  { key: "arrayColor", cssKey: "array", label: "Array" },
  { key: "objectColor", cssKey: "object", label: "Object" },
  { key: "nullColor", cssKey: "null", label: "Null" },
];
