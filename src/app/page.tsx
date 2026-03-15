"use client";

import { useState, useRef } from "react";
import { PreviewFrame } from "@/components/preview-frame";
import { Toolbar } from "@/components/toolbar";
import { ExportButton } from "@/components/export-button";
import { gradients, codeThemes } from "@/lib/gradients";
import { defaultCode } from "@/lib/constants";
import type { CodeTheme } from "@/lib/gradients";
import type { Language, Padding } from "@/lib/constants";

// Import hljs themes via link tags loaded dynamically
const themeLinks: Record<string, string> = {
  "atom-one-dark":
    "https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.10.0/styles/atom-one-dark.min.css",
  "github-dark":
    "https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.10.0/styles/github-dark.min.css",
  nord: "https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.10.0/styles/nord.min.css",
  dracula:
    "https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.10.0/styles/dracula.min.css",
};

function useHljsTheme(themeId: string) {
  if (typeof document !== "undefined") {
    const existingLinks = document.querySelectorAll("link[data-hljs-theme]");
    existingLinks.forEach((link) => link.remove());

    const url = themeLinks[themeId];
    if (url) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = url;
      link.setAttribute("data-hljs-theme", themeId);
      document.head.appendChild(link);
    }
  }
}

export default function Home() {
  const [code, setCode] = useState(defaultCode);
  const [language, setLanguage] = useState<Language>("typescript");
  const [theme, setTheme] = useState<CodeTheme>(codeThemes[0]!);
  const [gradient, setGradient] = useState(gradients[0]!.value);
  const [padding, setPadding] = useState<Padding>(48);
  const [title, setTitle] = useState("useDebounce.ts");
  const [showLineNumbers, setShowLineNumbers] = useState(true);

  const frameRef = useRef<HTMLDivElement>(null);

  useHljsTheme(theme.hljs);

  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-zinc-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-md bg-gradient-to-br from-violet-500 to-pink-500" />
          <h1 className="text-lg font-semibold tracking-tight">codeframe</h1>
          <span className="text-xs text-zinc-500 hidden sm:inline">
            beautiful code screenshots
          </span>
        </div>
        <ExportButton frameRef={frameRef} />
      </header>

      {/* Toolbar */}
      <div className="border-b border-zinc-800 px-6 py-4 overflow-x-auto">
        <Toolbar
          language={language}
          onLanguageChange={setLanguage}
          theme={theme}
          onThemeChange={setTheme}
          gradient={gradient}
          onGradientChange={setGradient}
          padding={padding}
          onPaddingChange={setPadding}
          showLineNumbers={showLineNumbers}
          onLineNumbersChange={setShowLineNumbers}
          title={title}
          onTitleChange={setTitle}
        />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Code input */}
        <div className="lg:w-[400px] xl:w-[480px] border-b lg:border-b-0 lg:border-r border-zinc-800 flex flex-col">
          <div className="px-4 py-2.5 border-b border-zinc-800">
            <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider">
              Code
            </span>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            className="flex-1 bg-transparent resize-none p-4 font-mono text-sm leading-6 text-zinc-300 placeholder:text-zinc-700 min-h-[200px]"
            placeholder="Paste your code here..."
          />
        </div>

        {/* Preview */}
        <div className="flex-1 flex items-center justify-center p-8 bg-zinc-900/50 overflow-auto">
          <div className="max-w-[720px] w-full">
            <PreviewFrame
              code={code}
              language={language}
              theme={theme}
              gradient={gradient}
              padding={padding}
              title={title}
              showLineNumbers={showLineNumbers}
              frameRef={frameRef}
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-zinc-800 px-6 py-3 text-center">
        <p className="text-xs text-zinc-600">
          Open source on{" "}
          <a
            href="https://github.com/CatherineALSKFF/codeframe"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-zinc-200 transition-colors"
          >
            GitHub
          </a>
        </p>
      </footer>
    </main>
  );
}
