import Link from "next/link";
import { getPosts } from "@/lib/posts";
import { CHAPTERS } from "@/lib/site";
export const metadata = { title: "Archive" };
export default function Archive() {
  const posts = getPosts();
  const years = [...new Set(posts.map((p) => p.date.slice(0, 4)))];
  return (
    <section className="pt-14">
      <h1 className="mb-10 font-serif text-5xl font-semibold tracking-tight sm:text-7xl">Archive</h1>
      {years.map((y) => {
        const months = [...new Set(posts.filter((p) => p.date.startsWith(y)).map((p) => p.date.slice(0, 7)))];
        return (
          <div key={y} className="grid gap-x-10 gap-y-6 border-t border-fg py-10 md:grid-cols-[13rem_1fr]">
            <div><h2 className="font-serif text-6xl font-semibold">{y}</h2><p className="mt-2 text-mute">{CHAPTERS[y] ?? "A new chapter"}</p></div>
            <div className="space-y-8">
              {months.map((m) => (
                <div key={m}>
                  <h3 className="mb-2 text-sm text-mute">{new Date(m + "-01").toLocaleDateString("en-GB", { month: "long", timeZone: "UTC" })}</h3>
                  <ul className="border-t border-line">
                    {posts.filter((p) => p.date.startsWith(m)).map((p) => (
                      <li key={p.slug} className="flex gap-6 border-b border-line py-3">
                        <span className="w-6 text-sm text-mute">{p.date.slice(8)}</span>
                        <Link href={`/writings/${p.slug}`} className="ln font-serif text-xl">{p.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
