/** Lightweight HTML allowlist for Insight CMS content (server-only). */
const ALLOWED_TAGS = new Set([
  "p",
  "br",
  "strong",
  "em",
  "b",
  "i",
  "u",
  "a",
  "ul",
  "ol",
  "li",
  "h2",
  "h3",
  "h4",
  "blockquote",
  "code",
  "pre",
  "span",
]);

const ALLOWED_ATTRS: Record<string, Set<string>> = {
  a: new Set(["href", "title", "rel", "target"]),
  span: new Set(["class"]),
};

function sanitizeAttributes(tag: string, attrs: string): string {
  const allowed = ALLOWED_ATTRS[tag];
  if (!allowed) return "";

  const kept: string[] = [];
  const attrRe = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/g;
  let match: RegExpExecArray | null;
  while ((match = attrRe.exec(attrs))) {
    const name = match[1].toLowerCase();
    if (!allowed.has(name)) continue;
    const value = match[3] ?? match[4] ?? match[5] ?? "";
    if (name === "href") {
      const trimmed = value.trim();
      if (!/^(https?:|mailto:|\/|#)/i.test(trimmed)) continue;
      if (/^javascript:/i.test(trimmed)) continue;
    }
    if (name === "target" && value !== "_blank") continue;
    if (name === "rel" && tag === "a") {
      kept.push(`rel="noopener noreferrer"`);
      continue;
    }
    kept.push(`${name}="${value.replace(/"/g, "&quot;")}"`);
  }

  if (tag === "a" && !kept.some((item) => item.startsWith("rel="))) {
    kept.push(`rel="noopener noreferrer"`);
  }

  return kept.length ? ` ${kept.join(" ")}` : "";
}

export function sanitizeInsightHtml(input: string): string {
  if (!input) return "";

  let html = input
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\son[a-z]+\s*=\s*(".*?"|'.*?'|[^\s>]+)/gi, "")
    .replace(/javascript:/gi, "");

  html = html.replace(
    /<\/?([a-zA-Z0-9]+)(\s[^>]*)?>/g,
    (full, rawTag: string, rawAttrs = "") => {
      const tag = rawTag.toLowerCase();
      const closing = full.startsWith("</");
      if (!ALLOWED_TAGS.has(tag)) return "";
      if (closing) return `</${tag}>`;
      if (tag === "br") return "<br />";
      return `<${tag}${sanitizeAttributes(tag, rawAttrs)}>`;
    },
  );

  return html;
}
