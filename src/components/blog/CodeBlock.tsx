"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import Prism from "prismjs";
import "prismjs/components/prism-bash";
import "prismjs/components/prism-json";
import "prismjs/components/prism-python";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-rust";
import "prismjs/components/prism-go";
import "prismjs/components/prism-c";
import "prismjs/components/prism-cpp";
import "prismjs/components/prism-sql";
import "prismjs/components/prism-yaml";
import "prismjs/components/prism-docker";
import "prismjs/components/prism-java";
import "prismjs/themes/prism-tomorrow.css";

const LANG_ALIASES: Record<string, string> = {
  js: "javascript",
  ts: "typescript",
  sh: "bash",
  shell: "bash",
};

function highlightCode(code: string, language: string) {
  const raw = language.toLowerCase().trim();
  const resolved = LANG_ALIASES[raw] || raw;
  const grammar = Prism.languages[resolved] || Prism.languages.markup;

  try {
    const html = Prism.highlight(
      code,
      grammar || Prism.languages.javascript,
      resolved || "javascript"
    );
    return <span dangerouslySetInnerHTML={{ __html: html }} />;
  } catch (err) {
    console.error("Prism highlight failed", err);
    return code;
  }
}

export const CodeBlock: React.FC<{
  code: string;
  language: string;
  mounted: boolean;
}> = ({ code, language, mounted }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success("Code copied to clipboard.");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy code:", err);
    }
  };

  return (
    <div className="relative my-6">
      <pre className="overflow-x-auto rounded-xl border border-border bg-zinc-950 p-4 text-[13.5px] leading-relaxed font-mono text-zinc-100">
        <code className={`language-${language}`}>
          {mounted ? highlightCode(code, language) : code}
        </code>
      </pre>
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy code"
        className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-md border border-white/15 bg-zinc-900/90 px-2 py-1 font-mono text-[11px] text-zinc-300 hover:text-white hover:border-white/30 transition-colors"
      >
        {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
        <span>{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
};
