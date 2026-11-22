import { getPosts } from "@/lib/posts";
import { SITE } from "@/lib/site";
export const dynamic = "force-static";
const esc = (s: string) => s.replace(/[<>&"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[c] as string));
export function GET() {
  const items = getPosts().map((p) => `<item><title>${esc(p.title)}</title><link>${SITE}/writings/${p.slug}</link><guid>${SITE}/writings/${p.slug}</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate><description>${esc(p.subtitle)}</description></item>`).join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>offscript</title><link>${SITE}</link><description>A personal journal.</description>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
