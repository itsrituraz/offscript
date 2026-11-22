import Link from "next/link";
import { getPosts } from "@/lib/posts";
import { TOPICS, slugify } from "@/lib/site";
import PostRow from "@/components/PostRow";
export default function Home() {
  const posts = getPosts().slice(0, 5);
  return (
    <>
      <section className="pb-16 pt-14 sm:pt-20">
        <p className="mb-6 text-sm tracking-widest text-mute">A PERSONAL JOURNAL</p>
        <h1 className="font-serif text-[clamp(4.5rem,19vw,13.5rem)] font-semibold leading-[.85] tracking-tighter">offscript.</h1>
        <svg className="scribble mt-2 w-full max-w-3xl" viewBox="0 0 900 90" fill="none" stroke="var(--acc)" strokeWidth="3" strokeLinecap="round" aria-hidden>
          <path d="M5 62 C120 20 200 88 330 46 S520 8 600 56 S770 84 705 42 S600 22 645 72 S880 52 895 28" />
        </svg>
        <p className="mt-10 max-w-xl font-serif text-xl leading-relaxed text-mute">My thoughts, learnings, experiences and questions — about life, technology, markets, business and everything in between. A space to document the journey, so I can look back years later and see how I thought, felt and grew.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/writings" className="rounded-full bg-fg px-6 py-3 text-sm text-bg transition-opacity hover:opacity-80">Start Reading</Link>
          <Link href="/about" className="rounded-full border border-fg px-6 py-3 text-sm transition-colors hover:bg-hl hover:text-[#111]">About This Blog</Link>
        </div>
      </section>
      <section className="border-t border-fg pt-6">
        <div className="flex items-baseline justify-between"><h2 className="font-serif text-3xl">Recent writings</h2><Link href="/writings" className="ln text-sm">All writings</Link></div>
        <div className="mt-4 border-t border-line">{posts.map((p) => <PostRow key={p.slug} p={p} />)}</div>
        <p className="mt-10 flex flex-wrap gap-x-5 gap-y-2 text-sm text-mute">{TOPICS.map((t) => <Link key={t} href={`/topics/${slugify(t)}`} className="ln">{t}</Link>)}</p>
      </section>
    </>
  );
}
