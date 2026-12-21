import type { ArticleSection } from "@/data/articles";
import type { L10n } from "@/i18n/config";

/**
 * Article body <-> plain text the doctor can type in a textarea:
 *   ## Heading          -> a new section
 *   blank-line separated paragraphs
 *   - item              -> bullet list (consecutive lines starting with "- ")
 */
type Block = { heading: string; paragraphs: string[]; list: string[] };

export function parseArticleText(text: string): Block[] {
  const blocks: Block[] = [];
  let cur: Block | null = null;
  const ensure = (): Block => {
    if (!cur) {
      cur = { heading: "", paragraphs: [], list: [] };
      blocks.push(cur);
    }
    return cur;
  };
  for (const chunk of (text || "").replace(/\r\n/g, "\n").split(/\n{2,}/)) {
    const lines = chunk
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    if (!lines.length) continue;
    let i = 0;
    while (i < lines.length && /^#{1,3}\s*\S/.test(lines[i])) {
      let heading = lines[i].replace(/^#{1,3}\s*/, "");
      const paragraphs: string[] = [];
      // a heading line sometimes runs on into its explanation after a colon
      // (e.g. "## Label: the rest of the sentence") instead of a blank line break —
      // split it so the label reads as a heading and the rest as a normal paragraph.
      const lead = heading.match(/^(.+?)[:：]\s*(.{15,})$/);
      if (lead) {
        heading = lead[1].trim();
        paragraphs.push(lead[2].trim());
      }
      cur = { heading, paragraphs, list: [] };
      blocks.push(cur);
      i++;
    }
    const rest = lines.slice(i);
    if (!rest.length) continue;
    if (rest.every((l) => /^[-*]\s+/.test(l))) ensure().list.push(...rest.map((l) => l.replace(/^[-*]\s+/, "")));
    else ensure().paragraphs.push(rest.join(" "));
  }
  return blocks;
}

export function serializeArticle(body: ArticleSection[], lang: keyof L10n): string {
  return body
    .map((s) =>
      [
        s.heading[lang] ? `## ${s.heading[lang]}` : "",
        ...s.paragraphs.map((p) => p[lang]),
        s.list?.length ? s.list.map((l) => `- ${l[lang]}`).join("\n") : "",
      ]
        .filter(Boolean)
        .join("\n\n"),
    )
    .join("\n\n");
}

/** Zip the Arabic and English texts section-by-section into the renderer's L10n shape. */
export function buildArticleBody(ar: string, en: string): ArticleSection[] {
  const a = parseArticleText(ar);
  const e = parseArticleText(en);
  const n = Math.max(a.length, e.length);
  const out: ArticleSection[] = [];
  for (let i = 0; i < n; i++) {
    const x = a[i] ?? { heading: "", paragraphs: [], list: [] };
    const y = e[i] ?? { heading: "", paragraphs: [], list: [] };
    const pn = Math.max(x.paragraphs.length, y.paragraphs.length);
    const ln = Math.max(x.list.length, y.list.length);
    out.push({
      heading: { ar: x.heading, en: y.heading },
      paragraphs: Array.from({ length: pn }, (_, k) => ({ ar: x.paragraphs[k] ?? "", en: y.paragraphs[k] ?? "" })),
      list: ln ? Array.from({ length: ln }, (_, k) => ({ ar: x.list[k] ?? "", en: y.list[k] ?? "" })) : undefined,
    });
  }
  return out;
}
