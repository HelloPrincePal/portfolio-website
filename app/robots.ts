import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Goal: be found and understood by people AND AI assistants, so everything public is allowed,
// including AI search/answer bots and training bots. AI user-agents are listed explicitly to document intent.
const aiBots = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-SearchBot", "Claude-User", "anthropic-ai",
  "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Applebot-Extended", "Bingbot", "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/fonts", "/explore", "/api/", "/resume/file", "/resume/download", "/resume/links"] },
      { userAgent: aiBots, allow: "/", disallow: ["/fonts", "/explore", "/api/", "/resume/file", "/resume/download", "/resume/links"] },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
