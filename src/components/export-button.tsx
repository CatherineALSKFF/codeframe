"use client";

import { useState, useCallback } from "react";
import { toPng } from "html-to-image";

type ExportButtonProps = {
  frameRef: React.RefObject<HTMLDivElement>;
};

export function ExportButton({ frameRef }: ExportButtonProps) {
  const [exporting, setExporting] = useState(false);

  const handleExport = useCallback(async () => {
    const node = frameRef.current;
    if (!node) return;

    setExporting(true);
    try {
      const dataUrl = await toPng(node, {
        pixelRatio: 2,
        cacheBust: true,
      });

      const link = document.createElement("a");
      link.download = `codeframe-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Export failed:", err);
    } finally {
      setExporting(false);
    }
  }, [frameRef]);

  const handleCopy = useCallback(async () => {
    const node = frameRef.current;
    if (!node) return;

    setExporting(true);
    try {
      const dataUrl = await toPng(node, {
        pixelRatio: 2,
        cacheBust: true,
      });

      const response = await fetch(dataUrl);
      const blob = await response.blob();
      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": blob }),
      ]);
    } catch (err) {
      console.error("Copy failed:", err);
    } finally {
      setExporting(false);
    }
  }, [frameRef]);

  return (
    <div className="flex gap-2">
      <button
        onClick={handleCopy}
        disabled={exporting}
        className="px-4 py-2.5 rounded-lg text-sm font-medium bg-zinc-800 text-zinc-200 border border-zinc-700 hover:bg-zinc-700 transition-colors disabled:opacity-50"
      >
        {exporting ? "..." : "Copy"}
      </button>
      <button
        onClick={handleExport}
        disabled={exporting}
        className="px-5 py-2.5 rounded-lg text-sm font-medium bg-white text-zinc-900 hover:bg-zinc-200 transition-colors disabled:opacity-50"
      >
        {exporting ? "Exporting..." : "Export PNG"}
      </button>
    </div>
  );
}
