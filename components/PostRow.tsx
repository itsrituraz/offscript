import Link from "next/link";
import { fmt } from "@/lib/site";
export type Meta = { slug: string; title: string; subtitle: string; date: string; topic: string; minutes: number };
export default function PostRow({ p }: { p: Meta }) {
  return (
    <Link href={`/writings/${p.slug}`} className="group grid gap-x-8 gap-y-1 border-b border-line py-6 sm:grid-cols-[8rem_1fr_9rem]">
      <time className="pt-1.5 text-sm text-mute">{fmt(p.date)}</time>
      <div>
        <h3 className="font-serif text-2xl leading-snug transition-colors group-hover:text-acc">{p.title}</h3>
        <p className="mt-1 max-w-xl text-mute">{p.subtitle}</p>
      </div>
      <div className="pt-1.5 text-sm text-mute sm:text-right"><span className="block">{p.topic}</span><span className="block">{p.minutes} min read</span></div>
    </Link>
  );
}
