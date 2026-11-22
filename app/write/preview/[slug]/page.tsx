import { notFound, redirect } from "next/navigation";
import { headers as nextHeaders } from "next/headers";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import { getFile, getContentPath } from "@/lib/github";
import { fmt, slugify } from "@/lib/site";
import Progress from "@/components/Progress";
import matter from "gray-matter";
import GithubSlugger from "github-slugger";
import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ pw?: string }> };

export default async function PreviewPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { pw } = await searchParams;

  // Password check: either from URL param (for direct access) or we redirect to /write
  const correctPw = process.env.WRITE_PASSWORD ?? "";
  if (!pw || pw !== correctPw) {
    // Can't use sessionStorage in server — user must pass ?pw= or navigate from editor
    redirect(`/write`);
  }

  const filePath = await getContentPath(slug);
  const file = await getFile(filePath).catch(() => null);
  if (!file) notFound();

  const raw = Buffer.from(file.content, "base64").toString("utf8");
  const { data, content } = matter(raw);
  const date =
    data.date instanceof Date
      ? data.date.toISOString().slice(0, 10)
      : String(data.date ?? "");
  const title = String(data.title ?? "");
  const subtitle = String(data.subtitle ?? "");
  const topic = String(data.topic ?? "");
  const draft = data.draft === true;
  const minutes = Math.max(1, Math.round(content.split(/\s+/).length / 220));

  const slugger = new GithubSlugger();
  const toc = [...content.matchAll(/^(#{2,3})\s+(.+)$/gm)].map((m) => ({
    level: m[1].length,
    text: m[2],
    id: slugger.slug(m[2]),
  }));

  const tocEl =
    toc.length > 2 ? (
      <ul className="space-y-2 border-l border-line pl-4 text-sm">
        {toc.map((t) => (
          <li key={t.id} className={t.level === 3 ? "pl-3" : ""}>
            <a href={`#${t.id}`} className="ln">{t.text}</a>
          </li>
        ))}
      </ul>
    ) : null;

  void nextHeaders; // suppress unused warning

  return (
    <article>
      <Progress />
      {/* Admin preview banner */}
      <div className="fixed bottom-4 right-4 z-50 rounded-full border border-line bg-bg px-4 py-2 text-xs text-mute shadow-sm">
        {draft ? "🟡 Draft preview" : "🟢 Published preview"} —{" "}
        <Link href={`/write/edit/${slug}`} className="ln">Edit</Link>
      </div>

      <header className="max-w-3xl pb-10 pt-14">
        <Link href={`/topics/${slugify(topic)}`} className="ln text-sm text-acc">{topic}</Link>
        <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">{title}</h1>
        <p className="mt-5 font-serif text-xl leading-snug text-mute sm:text-2xl">{subtitle}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-mute">
          <time>{fmt(date)}</time>
          <span>{minutes} min read</span>
        </div>
      </header>

      <div className="grid gap-12 border-t border-line pt-10 lg:grid-cols-[1fr_14rem]">
        <div>
          {tocEl && (
            <details className="mb-8 text-sm lg:hidden">
              <summary className="cursor-pointer text-mute">In this piece</summary>
              <div className="mt-3">{tocEl}</div>
            </details>
          )}
          <div className="prose-off">
            <MDXRemote source={content} options={{ mdxOptions: { rehypePlugins: [rehypeSlug] } }} />
          </div>
        </div>
        {tocEl && (
          <aside className="hidden lg:block">
            <nav className="sticky top-20">
              <p className="mb-3 text-sm text-mute">In this piece</p>
              {tocEl}
            </nav>
          </aside>
        )}
      </div>
    </article>
  );
}
