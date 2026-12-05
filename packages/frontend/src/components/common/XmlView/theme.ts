import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { type Extension } from "@codemirror/state";
import { EditorView } from "@codemirror/view";
import { classHighlighter, tags } from "@lezer/highlight";

const highlightStyle = HighlightStyle.define([
  { tag: tags.angleBracket, color: "var(--color-syntax-punctuation)" },
  { tag: tags.attributeValue, color: "var(--color-syntax-string)" },
  { tag: tags.blockComment, color: "var(--color-syntax-comment)" },
  { tag: tags.className, color: "var(--color-syntax-name)" },
  { tag: tags.keyword, color: "var(--color-syntax-string)" },
  { tag: tags.labelName, color: "var(--color-syntax-name)" },
  { tag: tags.literal, color: "var(--color-syntax-attribute)" },
  { tag: tags.name, color: "var(--color-syntax-attribute)" },
  { tag: tags.null, color: "var(--color-syntax-constant)" },
  { tag: tags.number, color: "var(--color-syntax-number)" },
  { tag: tags.propertyName, color: "var(--color-syntax-attribute)" },
  { tag: tags.tagName, color: "var(--color-syntax-name)" },
  { tag: tags.variableName, color: "var(--color-syntax-string)" },
  { tag: tags.documentMeta, color: "var(--color-syntax-meta)" },
  { tag: tags.separator, color: "var(--color-syntax-punctuation)" },
]);

const editorTheme = EditorView.theme({
  "&": {
    height: "auto",
    "font-size": "var(--c-editor-font-size)",
    "-webkit-user-select": "initial",
  },

  "&.cm-focused": {
    outline: "unset",
  },

  ".cm-content": {
    flex: "1",
    "min-width": "0",
    "-webkit-user-select": "initial",
    "user-select": "text",
  },

  ".cm-lineWrapping": {
    "word-break": "break-all",
  },

  ".cm-scroller": {
    overflow: "visible",
    "font-family": "Menlo, Monaco, Consolas, monospace",
    "font-size": "0.9em",
  },

  ".cm-gutters": {
    "background-color": "transparent",
    border: "none",
  },

  ".cm-lineNumbers .cm-gutterElement": {
    color: "var(--color-fg-subtle)",
    "user-select": "none",
    "-webkit-user-select": "none",
  },

  ".cm-scroller > .cm-selectionLayer > .cm-selectionBackground": {
    background: "var(--color-surface-selection)",
  },

  "&.cm-focused > .cm-scroller > .cm-selectionLayer > .cm-selectionBackground":
    {
      background: "var(--color-surface-selection-focus)",
    },

  ".cm-activeLine, .cm-activeLineGutter": {
    "background-color": "transparent",
  },
});

export const buildTheme = (): Extension[] => [
  editorTheme,
  syntaxHighlighting(highlightStyle),
  syntaxHighlighting(classHighlighter),
];
