"use client";

import { useEffect, useRef } from "react";
import hljs from "highlight.js/lib/core";
import typescript from "highlight.js/lib/languages/typescript";
import javascript from "highlight.js/lib/languages/javascript";
import python from "highlight.js/lib/languages/python";
import rust from "highlight.js/lib/languages/rust";
import go from "highlight.js/lib/languages/go";
import xml from "highlight.js/lib/languages/xml";
import css from "highlight.js/lib/languages/css";
import json from "highlight.js/lib/languages/json";
import bash from "highlight.js/lib/languages/bash";
import sql from "highlight.js/lib/languages/sql";

import type { CodeTheme } from "@/lib/gradients";
import type { Language, Padding } from "@/lib/constants";

// Register languages once
hljs.registerLanguage("typescript", typescript);
hljs.registerLanguage("javascript", javascript);
hljs.registerLanguage("python", python);
hljs.registerLanguage("rust", rust);
hljs.registerLanguage("go", go);
hljs.registerLanguage("xml", xml);
hljs.registerLanguage("css", css);
hljs.registerLanguage("json", json);
hljs.registerLanguage("bash", bash);
hljs.registerLanguage("sql", sql);

type PreviewFrameProps = {
  code: string;
  language: Language;
  theme: CodeTheme;
  gradient: string;
  padding: Padding;
  title: string;
  showLineNumbers: boolean;
  frameRef: React.RefObject<HTMLDivElement>;
};

export function PreviewFrame({
  code,
  language,
  theme,
  gradient,
  padding,
  title,
  showLineNumbers,
  frameRef,
}: PreviewFrameProps) {
  const codeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (codeRef.current) {
      codeRef.current.removeAttribute("data-highlighted");
      hljs.highlightElement(codeRef.current);
    }
  }, [code, language, theme]);

  const lines = code.split("\n");

  return (
    <div
      ref={frameRef}
      className="rounded-xl overflow-hidden"
      style={{ background: gradient, padding: `${padding}px` }}
    >
      {/* Window frame */}
      <div
        className="rounded-lg overflow-hidden shadow-2xl"
        style={{ backgroundColor: theme.bg }}
      >
        {/* Title bar */}
        <div
          className="flex items-center gap-2 px-4 py-3"
          style={{ backgroundColor: theme.titleBar }}
        >
          <div className="flex gap-[6px]">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: theme.dots[0] }}
            />
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: theme.dots[1] }}
            />
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: theme.dots[2] }}
            />
          </div>
          {title && (
            <span
              className="text-xs font-medium ml-2 opacity-50"
              style={{ color: theme.text }}
            >
              {title}
            </span>
          )}
        </div>

        {/* Code area */}
        <div className="overflow-auto code-scroll">
          <div className="flex min-w-fit">
            {showLineNumbers && (
              <div
                className="flex flex-col items-end pr-4 pl-4 py-4 select-none shrink-0 font-mono text-sm leading-6"
                style={{ color: theme.text, opacity: 0.3 }}
              >
                {lines.map((_, i) => (
                  <span key={i}>{i + 1}</span>
                ))}
              </div>
            )}
            <pre
              className={`py-4 ${showLineNumbers ? "pl-0" : "pl-4"} pr-4 flex-1`}
            >
              <code
                ref={codeRef}
                className={`language-${language} font-mono text-sm leading-6`}
                style={{ color: theme.text }}
              >
                {code}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
