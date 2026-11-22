import { notFound } from "next/navigation";
import Link from "next/link";
import { getPosts } from "@/lib/posts";
import { TOPICS, slugify } from "@/lib/site";
import PostRow from "@/components/PostRow";
export const generateStaticParams = () => TOPICS.map((t) => ({ slug: slugify(t) }));
export default async function Topic({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = TOPICS.find((t) => slugify(t) === slug);
  if (!topic) notFound();
  const posts = getPosts().filter((p) => p.topic === topic);
  return (
    <section className="pt-14">
      <Link href="/topics" className="ln text-sm text-mute">All topics</Link>
      <h1 className="mb-10 mt-3 font-serif text-5xl font-semibold tracking-tight sm:text-7xl">{topic}</h1>
      <div className="border-t border-fg">{posts.map((p) => <PostRow key={p.slug} p={p} />)}</div>
      {!posts.length && <p className="py-10 text-mute">Nothing here yet. Add an article with topic “{topic}” and it shows up on its own.</p>}
    </section>
  );
}
