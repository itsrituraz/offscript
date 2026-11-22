import Link from "next/link";
export default function NotFound() {
  return (
    <section className="py-28">
      <h1 className="font-serif text-6xl font-semibold tracking-tight sm:text-8xl">Off the page.</h1>
      <p className="mt-6 max-w-md font-serif text-xl text-mute">This page doesn’t exist, or I moved it. Try the <Link href="/archive" className="ln text-fg">archive</Link> or <Link href="/search" className="ln text-fg">search</Link>.</p>
    </section>
  );
}
