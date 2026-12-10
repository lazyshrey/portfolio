"use client";

import React, { memo, useMemo } from "react";
import Link from "next/link";
import { CodeBlock } from "@/components/blog/CodeBlock";
import { MermaidDiagram } from "@/components/blog/MermaidDiagram";
import { SkeletonImage } from "@/components/ui/SkeletonImage";

function parseInlineElements(text: string): React.ReactNode[] {
  const result: React.ReactNode[] = [];
  let keyIdx = 0;
  const regex = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`/g;
  let match;
  let lastIndex = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) result.push(text.slice(lastIndex, match.index));

    if (match[1] !== undefined) {
      const isExternal = match[2].startsWith("http") || match[2].startsWith("//");
      result.push(
        isExternal ? (
          <a key={keyIdx++} href={match[2]} target="_blank" rel="noopener noreferrer" className="prose-link">
            {match[1]}
          </a>
        ) : (
          <Link key={keyIdx++} href={match[2]} className="prose-link">
            {match[1]}
          </Link>
        )
      );
    } else if (match[3] !== undefined) {
      result.push(<strong key={keyIdx++} className="font-semibold text-foreground">{match[3]}</strong>);
    } else if (match[4] !== undefined) {
      result.push(<em key={keyIdx++} className="italic text-foreground">{match[4]}</em>);
    } else if (match[5] !== undefined) {
      result.push(
        <code key={keyIdx++} className="rounded bg-surface border border-border px-1.5 py-0.5 font-mono text-[0.82em] text-foreground">
          {match[5]}
        </code>
      );
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) result.push(text.slice(lastIndex));
  return result.length > 0 ? result : [text];
}

function parseYouTubeId(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed.includes("youtube.com") && !trimmed.includes("youtu.be")) return trimmed;
  try {
    const urlObj = new URL(trimmed.startsWith("http") ? trimmed : `https://${trimmed}`);
    return urlObj.hostname === "youtu.be" ? urlObj.pathname.slice(1) : urlObj.searchParams.get("v") || "";
  } catch {
    return trimmed;
  }
}

export const MarkdownRenderer: React.FC<{ content: string }> = memo(
  ({ content }) => {
    const elements = useMemo(() => {
      const lines = content.split("\n");
      let inCodeBlock = false;
      let codeLines: string[] = [];
      let codeLanguage = "";
      const rendered: React.ReactNode[] = [];

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];

        if (line.startsWith("```")) {
          if (inCodeBlock) {
            inCodeBlock = false;
            const codeString = codeLines.join("\n");
            rendered.push(
              codeLanguage.toLowerCase().trim() === "mermaid" ? (
                <MermaidDiagram key={`mermaid-${i}`} chart={codeString} />
              ) : (
                <CodeBlock
                  key={`code-${i}`}
                  code={codeString}
                  language={codeLanguage}
                />
              )
            );
            codeLines = [];
          } else {
            inCodeBlock = true;
            codeLanguage = line.slice(3).trim();
          }
          continue;
        }

        if (inCodeBlock) {
          codeLines.push(line);
          continue;
        }

        const imgMatch = line.trim().match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
        if (imgMatch) {
          rendered.push(
            <SkeletonImage
              key={`img-${i}`}
              src={imgMatch[2]}
              alt={imgMatch[1]}
              wrapperClassName="my-7 rounded-xl border border-border bg-surface min-h-[180px]"
              className="w-full h-auto object-cover"
              loading="lazy"
              decoding="async"
            />
          );
          continue;
        }

        const ytMatch = line.trim().match(/^@\[youtube\]\(([^)]+)\)$/);
        if (ytMatch) {
          const videoId = parseYouTubeId(ytMatch[1]);
          rendered.push(
            <div
              key={`yt-${i}`}
              className="my-7 aspect-video overflow-hidden rounded-xl border border-border"
            >
              <iframe
                width="100%"
                height="100%"
                loading="lazy"
                src={`https://www.youtube.com/embed/${videoId}`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          );
          continue;
        }

        if (line.startsWith("# ")) {
          rendered.push(
            <h1
              key={`h1-${i}`}
              className="font-editorial italic text-3xl sm:text-4xl tracking-tight text-foreground mt-10 mb-4"
            >
              {parseInlineElements(line.slice(2))}
            </h1>
          );
        } else if (line.startsWith("## ")) {
          rendered.push(
            <h2
              key={`h2-${i}`}
              className="font-editorial italic text-2xl sm:text-3xl tracking-tight text-foreground mt-9 mb-3"
            >
              {parseInlineElements(line.slice(3))}
            </h2>
          );
        } else if (line.startsWith("### ")) {
          rendered.push(
            <h3
              key={`h3-${i}`}
              className="font-editorial italic text-xl sm:text-2xl tracking-tight text-foreground mt-7 mb-2"
            >
              {parseInlineElements(line.slice(4))}
            </h3>
          );
        } else if (line.startsWith("#### ")) {
          rendered.push(
            <h4
              key={`h4-${i}`}
              className="text-base font-semibold text-foreground mt-6 mb-2"
            >
              {parseInlineElements(line.slice(5))}
            </h4>
          );
        } else if (line.startsWith("> ")) {
          rendered.push(
            <blockquote
              key={`quote-${i}`}
              className="my-5 border-l-2 border-foreground/30 pl-4 italic text-[15px] leading-7 text-foreground-secondary"
            >
              {parseInlineElements(line.slice(2))}
            </blockquote>
          );
        } else if (line.trim() === "---") {
          rendered.push(
            <hr key={`hr-${i}`} className="my-8 border-t border-border" />
          );
        } else if (line.startsWith("* ") || line.startsWith("- ")) {
          rendered.push(
            <ul key={`ul-${i}`} className="my-1.5 list-disc pl-5 text-foreground-secondary">
              <li className="text-[15.2px] leading-7">
                {parseInlineElements(line.slice(2))}
              </li>
            </ul>
          );
        } else if (/^\d+\.\s/.test(line)) {
          rendered.push(
            <ol key={`ol-${i}`} className="my-1.5 list-decimal pl-5 text-foreground-secondary">
              <li className="text-[15.2px] leading-7">
                {parseInlineElements(line.replace(/^\d+\.\s/, ""))}
              </li>
            </ol>
          );
        } else if (line.trim() !== "") {
          rendered.push(
            <p key={`p-${i}`} className="my-4 text-[15.2px] leading-7 text-foreground-secondary">
              {parseInlineElements(line)}
            </p>
          );
        }
      }

      return rendered;
    }, [content]);

    return <>{elements}</>;
  }
);

MarkdownRenderer.displayName = "MarkdownRenderer";
