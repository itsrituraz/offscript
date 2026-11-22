import Image from "next/image";

export const metadata = { title: "About" };

export default function About() {
  return (
    <section className="pt-14">
      <h1 className="mb-10 font-serif text-5xl font-semibold tracking-tight sm:text-7xl">About</h1>

      <div className="mb-10 flex max-w-[38rem] flex-col gap-6 sm:flex-row sm:items-center">
        <Image
          src="/ritu.jpg"
          alt="Ritu"
          width={128}
          height={128}
          priority
          className="h-32 w-32 shrink-0 rounded-full border border-line object-cover"
        />
        <p className="font-serif text-xl leading-relaxed">
          Hi, I’m Ritu. I’m 21, originally from Bihar, and currently studying B.Tech in Information Technology at Techno Main Salt Lake in Kolkata. I’m in my third year, and this is where I write things down.
        </p>
      </div>

      <div className="prose-off">
        <h2>What I’m into</h2>
        <p>I’m curious about technology, AI, software, the stock market, investing, business and the people who build companies. I want to work at the point where finance and technology meet: fintech, brokerage platforms, maybe investment banking tech.</p>

        <h2>What I build</h2>
        <p>I started on the frontend with HTML, CSS, JavaScript, React, Redux Toolkit, GSAP and Tailwind, and I’m slowly growing into full-stack. Along the way I’ve built a portfolio site, a social media app,a music streaming and listening website , a stock price alert agent that messages me on WhatsApp and more. I also practice DSA on <a href="https://leetcode.com/u/itsrituraz/">LeetCode</a>, and most of my code lives on <a href="https://github.com/itsrituraz">GitHub</a>.</p>

        <h2>Why this site exists</h2>
        <p>This site is mostly for me. In a few years I want to open it and see how I actually thought: what I believed, what I was worried about, what I was wrong about. If you’re reading along, welcome. There’s no schedule, no newsletter and nothing to sell.</p>

        <p>Opinions here are snapshots. They will change, and that’s the point.</p>
      </div>
    </section>
  );
}