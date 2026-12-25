import { useEffect, useRef } from 'react';
import type { McpDescriptionConversionFixKind } from '@mcpdesc/core';
import { conversionFixes } from '../core/conversion';
import { diagnosticMessage } from '../core/diagnosticMessage';
import { MCPDESC_SPECIFICATION, toPointer } from '../core/validator';
import { useDoc } from '../hooks/useDoc';

export default function ConversionDialog() {
  const { conversion, reviewConversionFixes, applyConversion, cancelConversion, revealPathRef } = useDoc();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const open = Boolean(conversion);

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => { if (dialog?.open) dialog.close(); };
  }, [open]);

  if (!conversion) return null;
  const { result, initialResult, fixes, sourceFindings, sourceVersion } = conversion;
  const targetVersion = sourceVersion === '0.8.0' ? MCPDESC_SPECIFICATION : '0.9.1';
  const reveal = (pointer: string) => {
    cancelConversion();
    revealPathRef.current?.(pointer);
  };

  const downloadReport = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify({
      source: sourceVersion, selector: targetVersion, ...result, fixes,
      ...(sourceFindings.length > 0 ? { sourceFindings } : {}),
    }, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `mcpdesc-${targetVersion}-migration.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="conversion-title"
      onCancel={(event) => { event.preventDefault(); cancelConversion(); }}
      className="m-auto max-h-[85vh] w-[calc(100%-2rem)] max-w-2xl overflow-auto border border-zinc-700 bg-zinc-900 p-5 text-zinc-100 shadow-2xl backdrop:bg-black/65"
    >
      <h2 id="conversion-title" className="text-base font-semibold">Migrate to MCP Description {targetVersion}</h2>
      {sourceVersion === '0.8.0' ? (
        <>
          <p className="mt-2 text-sm text-zinc-300">
            This document declares MCP Description 0.8.0, which this editor no longer edits or validates.
            Review the changes below, then apply the migration to continue editing.
          </p>
          <p className="mt-1 text-xs text-amber-300">The result declares mcpdesc 0.9.0 with the explicit {MCPDESC_SPECIFICATION} schema.</p>
        </>
      ) : (
        <>
          <p className="mt-2 text-sm text-zinc-300">This 0.9.0 document remains supported. Review the changes before choosing whether to migrate.</p>
          <p className="mt-1 text-xs text-amber-300">
            In 0.9.1, a present primitive list asserts completeness for the described surface and applicable protocol versions.
            Omitted lists remain unknown. Review these assertions for the intended context before applying.
          </p>
        </>
      )}
      <div className="mt-4 space-y-3 text-xs">
        {initialResult.diagnostics.filter((diagnostic) => conversionFixes(diagnostic).length > 0).map((diagnostic) => {
          const key = JSON.stringify(diagnostic.path);
          const selected = fixes.find((fix) => JSON.stringify(fix.path) === key)?.fix ?? '';
          return (
            <label key={`${diagnostic.rule}:${key}`} className="block space-y-1">
              <span className="block break-all font-mono">{diagnostic.path.join('/')}</span>
              <span className="block text-zinc-400">{diagnostic.message ?? diagnostic.rule}</span>
              <select
                aria-label={`Fix /${diagnostic.path.join('/')}`}
                className="max-w-full border border-zinc-600 bg-zinc-800 p-1.5"
                value={selected}
                onChange={(event) => reviewConversionFixes([
                  ...fixes.filter((fix) => JSON.stringify(fix.path) !== key),
                  ...(event.target.value ? [{ path: diagnostic.path, fix: event.target.value as McpDescriptionConversionFixKind }] : []),
                ])}
              >
                <option value="">Keep unchanged</option>
                {conversionFixes(diagnostic).map((fix) => (
                  <option key={fix} value={fix}>{fix === 'remove-property' ? 'Remove property' : 'Move to experimental'}</option>
                ))}
              </select>
            </label>
          );
        })}
        {sourceFindings.length > 0 && (
          <section aria-labelledby="conversion-source-findings" className="space-y-2">
            <h3 id="conversion-source-findings" className="text-sm font-medium text-red-300">
              Fix {sourceFindings.length === 1 ? `this ${sourceVersion} problem` : `these ${sourceFindings.length} ${sourceVersion} problems`} before migrating
            </h3>
            <ul className="space-y-2">
              {sourceFindings.map((finding, index) => (
                <li key={index} className="text-red-300">
                  <button type="button" className="break-all text-left underline" onClick={() => reveal(finding.path)}>
                    {finding.path}
                  </button>
                  <p className="break-words">{diagnosticMessage(finding)}</p>
                  {finding.rule && <p className="break-all text-zinc-400">{finding.rule}</p>}
                </li>
              ))}
            </ul>
          </section>
        )}
        {result.diagnostics.map((diagnostic, index) => (
          <div key={index} className={diagnostic.severity === 'error' ? 'text-red-300' : 'text-amber-300'}>
            <button type="button" className="break-all text-left underline" onClick={() => reveal(toPointer(diagnostic.path))}>
              {toPointer(diagnostic.path)}
            </button>
            <p className="break-words">{diagnostic.code === 'conversion-source-invalid' ? `The source document is not valid under MCP Description ${sourceVersion} rules.` : diagnostic.message ?? diagnostic.rule}</p>
            <p className="break-all text-zinc-400">{diagnostic.rule}</p>
          </div>
        ))}
        {result.ok && <pre className="max-h-60 overflow-auto border-t border-zinc-700 pt-3" aria-label="Conversion patch">{JSON.stringify(result.patch, null, 2)}</pre>}
      </div>
      <div className="mt-5 flex flex-wrap justify-end gap-2 text-sm">
        <button type="button" className="px-3 py-1.5 text-sky-300 underline" onClick={downloadReport}>Download report</button>
        <button type="button" className="border border-zinc-700 px-3 py-1.5" onClick={cancelConversion}>Cancel</button>
        <button type="button" disabled={!result.ok} className="bg-blue-600 px-3 py-1.5 disabled:opacity-40" onClick={applyConversion}>Apply migration</button>
      </div>
    </dialog>
  );
}