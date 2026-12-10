"use client";

import React, { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export const MermaidDiagram: React.FC<{ chart: string }> = ({ chart }) => {
  const [svg, setSvg] = useState("");

  useEffect(() => {
    let isMounted = true;
    const renderChart = async () => {
      try {
        const { default: mermaid } = await import("mermaid");
        mermaid.initialize({
          startOnLoad: false,
          theme: "dark",
          securityLevel: "loose",
        });
        const id = `mermaid-${Math.floor(Math.random() * 100000)}`;
        const { svg: renderedSvg } = await mermaid.render(id, chart);
        if (isMounted) setSvg(renderedSvg);
      } catch (err) {
        console.error("Mermaid rendering failed", err);
      }
    };

    renderChart();
    return () => {
      isMounted = false;
    };
  }, [chart]);

  if (!svg) {
    return (
      <Skeleton className="my-6 h-52 w-full rounded-xl" aria-label="Rendering diagram" />
    );
  }

  return (
    <div
      className="my-6 flex w-full justify-center overflow-x-auto rounded-xl border border-border bg-zinc-950 p-5"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
};
