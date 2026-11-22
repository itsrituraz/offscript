export const runtime = "nodejs";

import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { NextRequest } from "next/server";
import { checkPassword } from "@/lib/auth";
import { getFile, upsertFile, deleteFile, getContentPath } from "@/lib/github";
import { TOPICS } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

/** GET /api/posts/[slug] — single post with body and sha */
export async function GET(req: NextRequest, { params }: Params) {
  const authErr = await checkPassword(req);
  if (authErr) return authErr;

  const { slug } = await params;
  const filePath = await getContentPath(slug);

  try {
    const file = await getFile(filePath);
    if (!file) return Response.json({ error: "Not found" }, { status: 404 });

    const raw = Buffer.from(file.content, "base64").toString("utf8");
    const { data, content } = matter(raw);
    const date =
      data.date instanceof Date
        ? data.date.toISOString().slice(0, 10)
        : String(data.date ?? "");

    return Response.json({
      slug,
      sha: file.sha,
      title: String(data.title ?? ""),
      subtitle: String(data.subtitle ?? ""),
      date,
      topic: String(data.topic ?? ""),
      draft: data.draft === true,
      body: content,
    });
  } catch (err) {
    return Response.json({ error: String(err) }, { status: 500 });
  }
}

/** PUT /api/posts/[slug] — update a post */
export async function PUT(req: NextRequest, { params }: Params) {
  const authErr = await checkPassword(req);
  if (authErr) return authErr;

  const { slug } = await params;

  let body: {
    title: string;
    subtitle?: string;
    topic: string;
    date: string;
    body: string;
    draft?: boolean;
    sha: string;
  };

  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { title, subtitle = "", topic, date, body: content, draft = false, sha } = body;

  if (!sha) return Response.json({ error: "sha required" }, { status: 400 });
  if (!title?.trim()) return Response.json({ error: "title required" }, { status: 400 });
  if (!TOPICS.includes(topic)) return Response.json({ error: `topic must be one of: ${TOPICS.join(", ")}` }, { status: 400 });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return Response.json({ error: "date must be YYYY-MM-DD" }, { status: 400 });

  const filePath = await getContentPath(slug);
  const frontmatter = matter.stringify(content, {
    title,
    subtitle,
    topic,
    date,
    ...(draft ? { draft: true } : {}),
  });

  try {
    await upsertFile(filePath, frontmatter, sha, `Update: ${title}`);

    // If running locally, also sync to local disk content/ directory for instant updates
    try {
      const localDir = path.join(process.cwd(), "content");
      if (fs.existsSync(localDir)) {
        fs.writeFileSync(path.join(localDir, `${slug}.mdx`), frontmatter, "utf8");
      }
    } catch {}

    return Response.json({ slug });
  } catch (err) {
    const msg = String(err);
    // 409 from GitHub means sha conflict
    if (msg.includes("409")) {
      return Response.json(
        { error: "SHA conflict: someone else updated this file. Reload and try again." },
        { status: 409 },
      );
    }
    return Response.json({ error: msg }, { status: 500 });
  }
}

/** DELETE /api/posts/[slug] — delete a post */
export async function DELETE(req: NextRequest, { params }: Params) {
  const authErr = await checkPassword(req);
  if (authErr) return authErr;

  const { slug } = await params;

  let body: { sha: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { sha } = body;
  if (!sha) return Response.json({ error: "sha required" }, { status: 400 });

  const filePath = await getContentPath(slug);

  try {
    // Verify it exists first
    const file = await getFile(filePath);
    if (!file) return Response.json({ error: "Not found" }, { status: 404 });

    await deleteFile(filePath, sha, `Delete: ${slug}`);

    // If running locally, also remove from local disk content/ directory
    try {
      const localFile = path.join(process.cwd(), "content", `${slug}.mdx`);
      if (fs.existsSync(localFile)) {
        fs.unlinkSync(localFile);
      }
    } catch {}

    return Response.json({ ok: true });
  } catch (err) {
    return Response.json({ error: String(err) }, { status: 500 });
  }
}
