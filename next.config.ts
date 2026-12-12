import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";
import { publishedArticles } from "./content/writing";

export default function nextConfig(phase: string): NextConfig {
  const hasWriting = publishedArticles.length > 0;
  return {
    output: "export",
    images: { unoptimized: true },
    pageExtensions: [
      "tsx", "ts", "jsx", "js",
      // An empty index is only available in the local development server.
      ...(hasWriting || phase === PHASE_DEVELOPMENT_SERVER ? ["writing-index.tsx"] : []),
      ...(hasWriting ? ["writing-article.tsx"] : []),
    ],
  };
}
