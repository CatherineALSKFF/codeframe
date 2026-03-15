"use client";

import { gradients, codeThemes } from "@/lib/gradients";
import { languages, paddingOptions } from "@/lib/constants";
import type { CodeTheme } from "@/lib/gradients";
import type { Language, Padding } from "@/lib/constants";

type ToolbarProps = {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme: CodeTheme;
  onThemeChange: (theme: CodeTheme) => void;
  gradient: string;
  onGradientChange: (gradient: string) => void;
  padding: Padding;
  onPaddingChange: (padding: Padding) => void;
  showLineNumbers: boolean;
  onLineNumbersChange: (show: boolean) => void;
  title: string;
  onTitleChange: (title: string) => void;
};

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider">
      {children}
    </span>
  );
}

export function Toolbar({
  language,
  onLanguageChange,
  theme,
  onThemeChange,
  gradient,
  onGradientChange,
  padding,
  onPaddingChange,
  showLineNumbers,
  onLineNumbersChange,
  title,
  onTitleChange,
}: ToolbarProps) {
  return (
    <div className="flex flex-wrap items-end gap-5">
      {/* Language */}
      <div className="flex flex-col gap-1.5">
        <Label>Language</Label>
        <select
          value={language}
          onChange={(e) => onLanguageChange(e.target.value as Language)}
          className="bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:ring-1 focus:ring-zinc-500"
        >
          {languages.map((l) => (
            <option key={l.value} value={l.value}>
              {l.label}
            </option>
          ))}
        </select>
      </div>

      {/* Theme */}
      <div className="flex flex-col gap-1.5">
        <Label>Theme</Label>
        <select
          value={theme.name}
          onChange={(e) => {
            const found = codeThemes.find((t) => t.name === e.target.value);
            if (found) onThemeChange(found);
          }}
          className="bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:ring-1 focus:ring-zinc-500"
        >
          {codeThemes.map((t) => (
            <option key={t.name} value={t.name}>
              {t.name}
            </option>
          ))}
        </select>
      </div>

      {/* Background */}
      <div className="flex flex-col gap-1.5">
        <Label>Background</Label>
        <div className="flex gap-1.5">
          {gradients.map((g) => (
            <button
              key={g.name}
              onClick={() => onGradientChange(g.value)}
              className={`w-8 h-8 rounded-lg border-2 transition-all ${
                gradient === g.value
                  ? "border-white scale-110"
                  : "border-transparent hover:border-zinc-500"
              }`}
              style={{ background: g.value }}
              title={g.name}
            />
          ))}
        </div>
      </div>

      {/* Padding */}
      <div className="flex flex-col gap-1.5">
        <Label>Padding</Label>
        <div className="flex gap-1">
          {paddingOptions.map((p) => (
            <button
              key={p}
              onClick={() => onPaddingChange(p)}
              className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-all ${
                padding === p
                  ? "bg-zinc-100 text-zinc-900"
                  : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Line numbers */}
      <div className="flex flex-col gap-1.5">
        <Label>Lines</Label>
        <button
          onClick={() => onLineNumbersChange(!showLineNumbers)}
          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
            showLineNumbers
              ? "bg-zinc-100 text-zinc-900"
              : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
          }`}
        >
          {showLineNumbers ? "On" : "Off"}
        </button>
      </div>

      {/* Title */}
      <div className="flex flex-col gap-1.5">
        <Label>Window Title</Label>
        <input
          type="text"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="untitled"
          className="bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-zinc-500 w-36"
        />
      </div>
    </div>
  );
}
