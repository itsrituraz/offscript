export const runtime = "nodejs";

import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { NextRequest } from "next/server";
import { checkPassword } from "@/lib/auth";
import { getFile, listDir, upsertFile, getContentDir, getContentPath } from "@/lib/github";
import { TOPICS, slugify } from "@/lib/site";

function parseFrontmatter(raw: string) {
  const { data, content } = matter(raw);
  const date =
    data.date instanceof Date
      ? data.date.toISOString().slice(0, 10)
      : String(data.date ?? "");
  return {
    title: String(data.title ?? ""),
    subtitle: String(data.subtitle ?? ""),
    date,
    topic: String(data.topic ?? ""),
    draft: data.draft === true,
    body: content,
  };
}

/** GET /api/posts — list all posts from GitHub (live, not build snapshot) */
export async function GET(req: NextRequest) {
  const authErr = await checkPassword(req);
  if (authErr) return authErr;

  try {
    const contentDir = await getContentDir();
    const entries = await listDir(contentDir);
    const mdxFiles = entries.filter((e) => e.type === "file" && /\.mdx?$/.test(e.name));

    const posts = await Promise.all(
      mdxFiles.map(async (entry) => {
        const file = await getFile(entry.path);
        if (!file) return null;
        const raw = Buffer.from(file.content, "base64").toString("utf8");
        const fm = parseFrontmatter(raw);
        const slug = entry.name.replace(/\.mdx?$/, "");
        const minutes = Math.max(1, Math.round(fm.body.split(/\s+/).length / 220));
        return {
          slug,
          sha: file.sha,
          minutes,
          ...fm,
        };
      }),
    );

    const result = posts
      .filter(Boolean)
      .sort((a, b) => (b!.date > a!.date ? 1 : -1));

    return Response.json(result);
  } catch (err) {
    return Response.json(
      { error: String(err) },
      { status: 500 },
    );
  }
}

/** POST /api/posts — create a new post */
export async function POST(req: NextRequest) {
  const authErr = await checkPassword(req);
  if (authErr) return authErr;

  let body: {
    title: string;
    subtitle?: string;
    topic: string;
    date: string;
    body: string;
    draft?: boolean;
  };

  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { title, subtitle = "", topic, date, body: content, draft = false } = body;

  if (!title?.trim()) return Response.json({ error: "title required" }, { status: 400 });
  if (!TOPICS.includes(topic)) return Response.json({ error: `topic must be one of: ${TOPICS.join(", ")}` }, { status: 400 });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return Response.json({ error: "date must be YYYY-MM-DD" }, { status: 400 });

  const slug = slugify(title.trim());
  const filePath = await getContentPath(slug);

  // Check if file already exists
  const existing = await getFile(filePath);
  if (existing) {
    return Response.json({ error: "A post with this slug already exists", slug }, { status: 409 });
  }

  const frontmatter = matter.stringify(content, {
    title,
    subtitle,
    topic,
    date,
    ...(draft ? { draft: true } : {}),
  });

  try {
    await upsertFile(filePath, frontmatter, undefined, `Add: ${title}`);

    // If running locally, also sync to local disk content/ directory for instant updates
    try {
      const localDir = path.join(process.cwd(), "content");
      if (fs.existsSync(localDir)) {
        fs.writeFileSync(path.join(localDir, `${slug}.mdx`), frontmatter, "utf8");
      }
    } catch {}

    return Response.json({ slug }, { status: 201 });
  } catch (err) {
    return Response.json({ error: String(err) }, { status: 500 });
  }
}
