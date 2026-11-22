"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Moon, Search, Sun } from "lucide-react";
const L = [["Home", "/"], ["Writings", "/writings"], ["Topics", "/topics"], ["Archive", "/archive"], ["About", "/about"]];
export default function Nav() {
  const p = usePathname();
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  const toggle = () => {
    const d = document.documentElement.classList.toggle("dark");
    setDark(d);
    try { localStorage.setItem("t", d ? "dark" : "light"); } catch {}
  };
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-y-3 px-5 py-4 sm:px-8">
        <Link href="/" className="font-serif text-2xl font-semibold tracking-tight">offscript</Link>
        <nav className="order-3 flex w-full gap-5 overflow-x-auto text-sm sm:order-2 sm:w-auto">
          {L.map(([n, h]) => {
            const on = h === "/" ? p === "/" : p.startsWith(h);
            return <Link key={h} href={h} className={`ln whitespace-nowrap ${on ? "underline underline-offset-4" : "text-mute"}`}>{n}</Link>;
          })}
        </nav>
        <div className="order-2 flex gap-4 sm:order-3">
          <Link href="/search" aria-label="Search"><Search size={18} /></Link>
          <button onClick={toggle} aria-label="Toggle theme">{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
        </div>
      </div>
    </header>
  );
}
