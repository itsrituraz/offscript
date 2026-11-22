import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import { getPosts } from "@/lib/posts";
import { fmt, slugify } from "@/lib/site";
import Progress from "@/components/Progress";
import Share from "@/components/Share";
import PostRow from "@/components/PostRow";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => getPosts().map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = getPosts().find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.subtitle, openGraph: { title: p.title, description: p.subtitle, type: "article" as const } } : {};
}
export default async function Post({ params }: Props) {
  const { slug } = await params;
  const all = getPosts();
  const i = all.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = all[i], newer = all[i - 1], older = all[i + 1];
  const related = all.filter((x) => x.topic === p.topic && x.slug !== slug).slice(0, 2);
  const toc = p.toc.length > 2 ? (
    <ul className="space-y-2 border-l border-line pl-4 text-sm">
      {p.toc.map((t) => <li key={t.id} className={t.level === 3 ? "pl-3" : ""}><a href={`#${t.id}`} className="ln">{t.text}</a></li>)}
    </ul>
  ) : null;
  return (
    <article>
      <Progress />
      <header className="max-w-3xl pb-10 pt-14">
        <Link href={`/topics/${slugify(p.topic)}`} className="ln text-sm text-acc">{p.topic}</Link>
        <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">{p.title}</h1>
        <p className="mt-5 font-serif text-xl leading-snug text-mute sm:text-2xl">{p.subtitle}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-mute"><time>{fmt(p.date)}</time><span>{p.minutes} min read</span><Share title={p.title} /></div>
      </header>
      <div className="grid gap-12 border-t border-line pt-10 lg:grid-cols-[1fr_14rem]">
        <div>
          {toc && <details className="mb-8 text-sm lg:hidden"><summary className="cursor-pointer text-mute">In this piece</summary><div className="mt-3">{toc}</div></details>}
          <div className="prose-off"><MDXRemote source={p.content} options={{ mdxOptions: { rehypePlugins: [rehypeSlug] } }} /></div>
        </div>
        {toc && <aside className="hidden lg:block"><nav className="sticky top-20"><p className="mb-3 text-sm text-mute">In this piece</p>{toc}</nav></aside>}
      </div>
      <nav className="mt-20 grid gap-6 border-t border-fg pt-6 sm:grid-cols-2">
        {older ? <Link href={`/writings/${older.slug}`} className="group"><span className="text-sm text-mute">Previous</span><span className="mt-1 block font-serif text-xl group-hover:text-acc">{older.title}</span></Link> : <span />}
        {newer && <Link href={`/writings/${newer.slug}`} className="group sm:text-right"><span className="text-sm text-mute">Next</span><span className="mt-1 block font-serif text-xl group-hover:text-acc">{newer.title}</span></Link>}
      </nav>
      {related.length > 0 && <section className="mt-16"><h2 className="font-serif text-3xl">More in {p.topic}</h2><div className="mt-4 border-t border-line">{related.map((r) => <PostRow key={r.slug} p={r} />)}</div></section>}
    </article>
  );
}
