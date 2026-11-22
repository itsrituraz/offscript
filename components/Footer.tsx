import { Github, Instagram, Linkedin, Twitter } from "lucide-react";
const SOCIALS = [
  ["GitHub", "https://github.com/itsrituraz", Github],
  ["LinkedIn", "https://www.linkedin.com/in/itsrituraz", Linkedin], // TODO: your profile URL
  ["X", "https://x.com/itsrituraz", Twitter], // TODO
  ["Instagram", "https://www.instagram.com/itsrituraz", Instagram], // TODO
] as const;
export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col justify-between gap-6 px-5 py-10 sm:flex-row sm:px-8">
        <div>
          <p className="font-serif text-xl">A Work in Progress.</p>
          <p className="mt-1 text-sm text-mute">An archive of my thoughts, learnings and journey.</p>
        </div>
        <div className="sm:text-right">
          <div className="flex gap-4 sm:justify-end">{SOCIALS.map(([n, h, I]) => <a key={n} href={h} aria-label={n} className="text-mute hover:text-fg"><I size={18} /></a>)}</div>
          <p className="mt-3 text-sm text-mute">Est. 2026.</p>
        </div>
      </div>
    </footer>
  );
}
