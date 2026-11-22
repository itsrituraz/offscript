"use client";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import PostRow, { Meta } from "./PostRow";
type Item = Meta & { hay: string };
export default function Browse({ items, topics, years, focus = false }: { items: Item[]; topics: string[]; years: string[]; focus?: boolean }) {
  const [q, setQ] = useState(""), [t, setT] = useState(""), [y, setY] = useState("");
  const out = useMemo(() => items.filter((i) => (!t || i.topic === t) && (!y || i.date.startsWith(y)) && (!q || i.hay.includes(q.toLowerCase()))), [items, q, t, y]);
  const chip = (on: boolean) => `rounded-full border px-3 py-1 text-sm transition-colors ${on ? "border-fg bg-fg text-bg" : "border-line text-mute hover:text-fg"}`;
  return (
    <div>
      <label className="flex items-center gap-3 border-b border-fg pb-3">
        <Search size={18} />
        <input autoFocus={focus} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search titles and writing" className="w-full bg-transparent font-serif text-xl outline-none placeholder:text-mute" />
      </label>
      <div className="mt-5 flex flex-wrap gap-2">{["", ...topics].map((x) => <button key={x} onClick={() => setT(x)} className={chip(t === x)}>{x || "All topics"}</button>)}</div>
      <div className="mt-2 flex flex-wrap gap-2">{["", ...years].map((x) => <button key={x} onClick={() => setY(x)} className={chip(y === x)}>{x || "All years"}</button>)}</div>
      <p className="mt-6 text-sm text-mute">{out.length} {out.length === 1 ? "piece" : "pieces"}</p>
      <div>{out.map((i) => <PostRow key={i.slug} p={i} />)}{!out.length && <p className="py-10 text-mute">Nothing matches yet. Try fewer words or clear a filter.</p>}</div>
    </div>
  );
}
