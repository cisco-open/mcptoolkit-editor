// Copyright 2026 Cisco Systems, Inc. and its affiliates
//
// SPDX-License-Identifier: Apache-2.0

import { useRef, useCallback, useState, useEffect } from 'react';
import MonacoEditor, { type OnMount, type OnChange } from '@monaco-editor/react';
import { type editor } from 'monaco-editor';
import { useDoc } from '../hooks/useDoc';
import { V0_9_1_DRAFT_1_SCHEMA_URI } from '@mcpdesc/core';
import { MCPDESC_SCHEMA_URI } from '../core';
import { MCPDESC_DRAFT_FORMAT_VERSION } from '../core/validator';
import { diagnosticMessage } from '../core/diagnosticMessage';
import mcpdescSchema from '../core/mcpdesc-schema.json';
import mcpdescDraftSchema from '../core/mcpdesc-draft-schema.json';
import { sourcePathToLine } from './preview/navigation';
import { findComponentDefinitionLine } from './componentNavigation';
import { groupEditorIssues, type EditorIssue } from './editorDiagnostics';

const DEFAULT_FONT_SIZE = 15;
const MIN_FONT_SIZE = 10;
const MAX_FONT_SIZE = 28;
const FONT_STEP = 1;

// Findings point at authored values; an absent path anchors to its closest existing ancestor.
function pathToLine(text: string, path: string): number {
  return sourcePathToLine(text, path, { nearestAncestor: true });
}

/**
 * Simple two-step search for preview→editor navigation:
 * 1. Find the root-level section key (e.g. `tools:`) — indent 0 for YAML, ≤ 2 for JSON
 * 2. Search for the item value within that section (stop at the next root-level key)
 * Returns a 1-based line number, or 0 if not found.
 */
function findSectionItem(text: string, section: string, value: string): number {
  const lines = text.split('\n');
  const isJson = text.trimStart().startsWith('{');
  // Root-level keys: indent 0 in YAML, indent ≤ 2 in JSON (inside outer {})
  const maxRootIndent = isJson ? 2 : 0;

  // Step 1: find the root-level section key
  const secEsc = section.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const secPat = new RegExp(`["']?${secEsc}["']?\\s*[:\\[{]`);
  let sectionStart = -1;
  for (let i = 0; i < lines.length; i++) {
    const indent = lines[i].length - lines[i].trimStart().length;
    if (indent > maxRootIndent) continue;
    if (secPat.test(lines[i])) { sectionStart = i; break; }
  }
  if (sectionStart === -1) return 0;

  // Step 2: search for the value within the section, stop at next root-level key
  const valEsc = value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const valPat = new RegExp(`["']?${valEsc}["']?`);
  for (let i = sectionStart + 1; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trimStart();
    if (!trimmed) continue;
    const indent = line.length - trimmed.length;
    // Stop at next root-level key
    if (indent <= maxRootIndent && /^["']?\w/.test(trimmed) && !trimmed.startsWith('- ') && trimmed !== '-') break;
    if (valPat.test(line)) return i + 1;
  }

  return sectionStart + 1; // fallback to section header
}

export default function Editor() {

  const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null);
  const monacoRef = useRef<typeof import('monaco-editor') | null>(null);
  const monacoConfigured = useRef(false);
  const definitionProvidersRef = useRef<import('monaco-editor').IDisposable[]>([]);
  const decorationsRef = useRef<editor.IEditorDecorationsCollection | null>(null);
  const handledDocumentLoadRevisionRef = useRef(0);
  const [fontSize, setFontSize] = useState(DEFAULT_FONT_SIZE);
  const [unmappedIssues, setUnmappedIssues] = useState<string[]>([]);
  const [editorReady, setEditorReady] = useState(false);

  const applyFontSize = useCallback((size: number) => {
    setFontSize(size);
    editorRef.current?.updateOptions({ fontSize: size });
  }, []);

  const { state, setText, revealSectionItemRef, revealPathRef } = useDoc();

  useEffect(() => {
    if (!editorReady || handledDocumentLoadRevisionRef.current === state.documentLoadRevision) return;
    editorRef.current?.setScrollTop(0);
    handledDocumentLoadRevisionRef.current = state.documentLoadRevision;
  }, [editorReady, state.documentLoadRevision]);

  // Register reveal callback so the preview can jump to a section item in the editor
  useEffect(() => {
    revealSectionItemRef.current = (section: string, value: string) => {
      const ed = editorRef.current;
      if (!ed) return;
      const line = findSectionItem(ed.getValue(), section, value);
      if (line > 0) {
        ed.revealLineInCenter(line);
        ed.setPosition({ lineNumber: line, column: 1 });
        ed.focus();
      }
    };
    return () => { revealSectionItemRef.current = null; };
  }, [revealSectionItemRef]);

  useEffect(() => {
    revealPathRef.current = (path: string) => {
      const ed = editorRef.current;
      if (!ed) return;
      const line = pathToLine(ed.getValue(), path);
      if (line > 0) {
        ed.revealLineInCenter(line);
        ed.setPosition({ lineNumber: line, column: 1 });
        ed.focus();
      }
    };
    return () => { revealPathRef.current = null; };
  }, [revealPathRef]);

  const handleMount: OnMount = useCallback((ed, monaco) => {
    editorRef.current = ed;
    monacoRef.current = monaco;

    if (!monacoConfigured.current) {
      monacoConfigured.current = true;

      const definitionProvider: import('monaco-editor').languages.DefinitionProvider = {
        provideDefinition(model, position) {
          const line = findComponentDefinitionLine(model.getValue(), position.lineNumber, position.column);
          if (line === 0) return null;

          return {
            uri: model.uri,
            range: new monaco.Range(line, 1, line, model.getLineMaxColumn(line)),
          };
        },
      };
      definitionProvidersRef.current = ['json', 'yaml'].map((language) =>
        monaco.languages.registerDefinitionProvider(language, definitionProvider),
      );
    }

    ed.focus();
    setEditorReady(true);
  }, []);

  useEffect(() => {
    const monaco = monacoRef.current;
    if (!editorReady || !monaco) return;
    const draft = state.doc?.mcpdesc === MCPDESC_DRAFT_FORMAT_VERSION;
    monaco.languages.json.jsonDefaults.setDiagnosticsOptions({
      validate: true,
      schemas: [{ uri: draft ? V0_9_1_DRAFT_1_SCHEMA_URI : MCPDESC_SCHEMA_URI, fileMatch: ['*'], schema: draft ? mcpdescDraftSchema : mcpdescSchema }],
      allowComments: false,
      enableSchemaRequest: false,
      schemaValidation: 'ignore',
    });
  }, [editorReady, state.doc?.mcpdesc]);

  useEffect(() => () => {
    definitionProvidersRef.current.forEach((provider) => provider.dispose());
  }, []);

  // Update glyph-margin decorations when validation changes
  useEffect(() => {
    const ed = editorRef.current;
    const monaco = monacoRef.current;
    if (!ed || !monaco) return;

    const allIssues: EditorIssue[] = [
      ...state.validation.errors.map(e => ({ ...e, severity: 'error' as const })),
      ...state.validation.warnings.map(w => ({ ...w, severity: 'warning' as const })),
    ];

    const parserMarkers: editor.IMarkerData[] = [];
    for (const issue of allIssues) {
      const line = issue.line ?? pathToLine(state.text, issue.path);
      if (line > 0 && ed.getModel()) {
        parserMarkers.push({
          severity: issue.severity === 'error' ? monaco.MarkerSeverity.Error : monaco.MarkerSeverity.Warning,
          message: diagnosticMessage(issue),
          code: issue.rule ?? issue.keyword,
          source: issue.protocolVersions?.join(', ') ?? 'mcpdesc',
          startLineNumber: line,
          startColumn: issue.column ?? 1,
          endLineNumber: line,
          endColumn: (issue.column ?? 1) + 1,
        });
      }
    }
    const { byLine, unmapped } = groupEditorIssues(
      allIssues,
      issue => issue.line ?? pathToLine(state.text, issue.path),
    );
    setUnmappedIssues(unmapped);

    const newDecorations: editor.IModelDeltaDecoration[] = [];
    for (const [line, issues] of byLine) {
      const mixedSeverity = issues.errors.length > 0 && issues.warnings.length > 0;
      if (issues.errors.length > 0) {
        newDecorations.push({
          range: new monaco.Range(line, 1, line, 1),
          options: {
            isWholeLine: true,
            glyphMarginClassName: 'error-glyph',
            glyphMarginHoverMessage: { value: issues.errors.join('\n\n') },
            glyphMargin: {
              position: mixedSeverity ? monaco.editor.GlyphMarginLane.Left : monaco.editor.GlyphMarginLane.Center,
            },
            className: 'error-line-highlight',
          },
        });
      }
      if (issues.warnings.length > 0) {
        newDecorations.push({
          range: new monaco.Range(line, 1, line, 1),
          options: {
            isWholeLine: true,
            glyphMarginClassName: 'warning-glyph',
            glyphMarginHoverMessage: { value: issues.warnings.join('\n\n') },
            glyphMargin: {
              position: mixedSeverity ? monaco.editor.GlyphMarginLane.Right : monaco.editor.GlyphMarginLane.Center,
            },
            className: issues.errors.length === 0 ? 'warning-line-highlight' : undefined,
          },
        });
      }
    }

    if (decorationsRef.current) {
      decorationsRef.current.clear();
    }
    decorationsRef.current = ed.createDecorationsCollection(newDecorations);
    const model = ed.getModel();
    if (model) {
      monaco.editor.setModelMarkers(model, 'mcpdesc-parser', parserMarkers);
    }
  }, [editorReady, state.validation, state.text]);

  const handleChange: OnChange = useCallback(
    (value) => {
      if (value !== undefined) setText(value);
    },
    [setText],
  );

  // Detect language from format (YAML when the text doesn't start with { or [)
  const language = state.format === 'yaml' ? 'yaml' : 'json';

  const fontBtnClass =
    'px-1.5 py-0.5 text-xs rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors cursor-pointer leading-none';

  return (
    <div className="flex flex-col h-full">
      {/* Editor font-size controls — right-aligned */}
      <div className="flex items-center justify-end gap-1 px-2 py-1 bg-zinc-900 border-b border-zinc-800 shrink-0">
        <button
          className={fontBtnClass}
          onClick={() => applyFontSize(Math.max(MIN_FONT_SIZE, fontSize - FONT_STEP))}
          title="Decrease font size"
        >
          −
        </button>
        <button
          className={fontBtnClass}
          onClick={() => applyFontSize(DEFAULT_FONT_SIZE)}
          title="Reset to default"
        >
          {fontSize}px
        </button>
        <button
          className={fontBtnClass}
          onClick={() => applyFontSize(Math.min(MAX_FONT_SIZE, fontSize + FONT_STEP))}
          title="Increase font size"
        >
          +
        </button>
      </div>
      <div className="flex-1 overflow-hidden">
        <MonacoEditor
          height="100%"
          language={language}
          theme="vs-dark"
          value={state.text}
          onChange={handleChange}
          onMount={handleMount}
          options={{
            minimap: { enabled: false },
            fontSize,
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            tabSize: 2,
            automaticLayout: true,
            folding: true,
            formatOnPaste: true,
            glyphMargin: true,
          }}
        />
      </div>
      {unmappedIssues.length > 0 && (
        <div className="shrink-0 max-h-32 overflow-auto border-t border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-400 space-y-0.5">
          {unmappedIssues.map((msg, i) => (
            <div key={i} className={msg.startsWith('✕') ? 'text-red-400' : 'text-yellow-400'}>{msg}</div>
          ))}
        </div>
      )}
    </div>
  );
}
