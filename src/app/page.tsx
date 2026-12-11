"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { OnMount } from "@monaco-editor/react";
import { AnonymizationControls } from "@/components/editor/AnonymizationControls";
import { CodeEditor } from "@/components/editor/CodeEditor";
import { ResizableGrid } from "@/components/editor/ResizableGrid";
import { ViewControls } from "@/components/editor/ViewControls";
import { useLanguage } from "@/components/LanguageProvider";
import { JsonToolsMenu } from "@/components/JsonToolsMenu";
import { Button } from "@/components/ui/button";
import { processJSON } from "@/lib/censor";
import { cn } from "@/lib/utils";
import {
  DEFAULT_WORKSPACE_VIEW,
  loadWorkspaceView,
  saveWorkspaceView,
  type WorkspacePane,
  type WorkspaceView,
} from "@/lib/workspace-view";

type CopyFeedback = {
  output: string;
  message: "copied" | "copyFailed";
};

export default function JsonAnonymizerPage() {
  const { common, messages } = useLanguage();
  const [input, setInput] = useState("");
  const [inputEditor, setInputEditor] = useState<Parameters<OnMount>[0] | null>(null);
  const [censorValues, setCensorValues] = useState(true);
  const [keysToCensor, setKeysToCensor] = useState("");
  const [maxArrayLength, setMaxArrayLength] = useState("0");
  const [copyFeedback, setCopyFeedback] = useState<CopyFeedback | null>(null);
  const [view, setView] = useState(DEFAULT_WORKSPACE_VIEW);
  const viewTrigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setView(loadWorkspaceView());
  }, []);

  useEffect(() => {
    if (!copyFeedback) return;
    const timer = window.setTimeout(() => setCopyFeedback(null), 2500);
    return () => window.clearTimeout(timer);
  }, [copyFeedback]);

  const inputSize = useMemo(() => new TextEncoder().encode(input).length, [input]);
  const { output, invalid } = useMemo(() => {
    if (!input.trim()) return { output: "", invalid: false };

    try {
      const limit = parseInt(maxArrayLength, 10);
      const processed = processJSON(JSON.parse(input), {
        censorValues,
        keysToCensor: keysToCensor.split(",").map((key) => key.trim()).filter(Boolean),
        maxArrayLength: limit > 0 ? Math.min(limit, 100) : null,
      });
      return { output: JSON.stringify(processed, null, 2), invalid: false };
    } catch {
      return { output: "", invalid: true };
    }
  }, [input, censorValues, keysToCensor, maxArrayLength]);

  const error = invalid ? messages.invalidInput : null;

  function updateView(nextView: WorkspaceView) {
    setView(nextView);
    saveWorkspaceView(nextView);
  }

  function setPaneVisibility(pane: WorkspacePane, visible: boolean) {
    updateView({ ...view, panes: { ...view.panes, [pane]: visible } });
  }

  function hidePane(pane: WorkspacePane) {
    viewTrigger.current?.focus();
    setPaneVisibility(pane, false);
  }

  async function copyOutput() {
    try {
      await navigator.clipboard.writeText(output);
      setCopyFeedback({ output, message: "copied" });
    } catch {
      setCopyFeedback({ output, message: "copyFailed" });
    }
  }

  const copyMessage = copyFeedback?.output === output ? messages[copyFeedback.message] : null;
  const { panes } = view;
  const anyPaneVisible = panes.input || panes.output;

  return (
    <main aria-label={common.workspace} className="flex h-dvh w-full flex-col gap-3 bg-background p-3 text-foreground md:p-4">
      <header className="flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div hidden={!view.showIntro}>
          <h1 className="text-lg font-semibold tracking-tight">JSON Anonymizer</h1>
          <p className="text-xs text-muted-foreground">{messages.description}</p>
        </div>

        <div className="relative z-20 ml-auto flex flex-wrap items-center justify-end gap-2 sm:gap-3">
          <div role="status" className="flex items-center gap-2 text-xs font-medium">
            <span className={cn(
              "flex items-center gap-1.5",
              error ? "text-destructive" : output ? "text-emerald-700 dark:text-emerald-400" : "text-muted-foreground"
            )}>
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
              {error ? common.error : output ? common.valid : messages.ready}
            </span>
          </div>

          <AnonymizationControls
            censorValues={censorValues}
            keysToCensor={keysToCensor}
            maxArrayLength={maxArrayLength}
            onCensorValuesChange={setCensorValues}
            onKeysToCensorChange={setKeysToCensor}
            onMaxArrayLengthChange={setMaxArrayLength}
          />
          <div className="flex items-center gap-2 sm:gap-3">
            <ViewControls
              view={view}
              onLayoutChange={(layout) => updateView({ ...view, layout, sizes: {} })}
              onPaneChange={setPaneVisibility}
              onIntroChange={(showIntro) => updateView({ ...view, showIntro })}
              triggerRef={viewTrigger}
            />
            <JsonToolsMenu currentTool="anonymizer" />
          </div>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
        {!anyPaneVisible && (
          <div className="grid flex-1 place-content-center justify-items-center gap-3 rounded-md border border-dashed p-6 text-center">
            <p className="text-sm text-muted-foreground">{messages.allPanesHidden}</p>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => {
                viewTrigger.current?.focus();
                updateView({ ...view, panes: DEFAULT_WORKSPACE_VIEW.panes });
              }}
            >
              {common.showAllPanes}
            </Button>
          </div>
        )}

        <ResizableGrid
          view={view}
          onSizesChange={(sizes) => updateView({ ...view, sizes })}
          content={{
            input: (
              <CodeEditor
                label={messages.panes.input}
                value={input}
                onChange={setInput}
                onMount={setInputEditor}
                onHide={() => hidePane("input")}
                error={panes.output ? null : error}
                metaInfo={<span>{(inputSize / 1000).toFixed(2)} KB</span>}
                actions={(
                  <Button
                    type="button"
                    size="xs"
                    variant="outline"
                    onClick={() => void inputEditor?.getAction("editor.action.formatDocument")?.run()}
                    disabled={!inputEditor || !output}
                  >
                    {messages.format}
                  </Button>
                )}
              />
            ),
            output: (
              <CodeEditor
                label={messages.panes.output}
                value={output}
                onHide={() => hidePane("output")}
                readOnly
                error={error}
                actions={(
                  <>
                    <span role="status" className="sr-only">{copyMessage}</span>
                    <Button type="button" size="xs" variant="outline" onClick={copyOutput} disabled={!output}>
                      {copyMessage ?? messages.copy}
                    </Button>
                  </>
                )}
              />
            ),
          }}
        />
      </div>
    </main>
  );
}
