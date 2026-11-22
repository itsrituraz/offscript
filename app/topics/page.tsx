import Link from "next/link";
import { getPosts } from "@/lib/posts";
import { TOPICS, slugify } from "@/lib/site";
export const metadata = { title: "Topics" };
export default function Topics() {
  const posts = getPosts();
  return (
    <section className="pt-14">
      <h1 className="mb-10 font-serif text-5xl font-semibold tracking-tight sm:text-7xl">Topics</h1>
      <ul className="border-t border-fg">
        {TOPICS.map((t) => (
          <li key={t} className="border-b border-line">
            <Link href={`/topics/${slugify(t)}`} className="group flex items-baseline justify-between py-5">
              <span className="font-serif text-3xl transition-colors group-hover:text-acc sm:text-4xl">{t}</span>
              <span className="text-sm text-mute">{posts.filter((p) => p.topic === t).length}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
