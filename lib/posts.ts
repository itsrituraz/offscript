import fs from "fs";
import path from "path";
import matter from "gray-matter";
import GithubSlugger from "github-slugger";
import { TOPICS } from "./site";

export type Post = {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  topic: string;
  minutes: number;
  content: string;
  toc: { id: string; text: string; level: number }[];
  draft?: boolean;
};

const dir = path.join(process.cwd(), "content");

function readAll(): Post[] {
  return fs
    .readdirSync(dir)
    .filter((f) => /\.mdx?$/.test(f))
    .map((f) => {
      const { data, content } = matter(
        fs.readFileSync(path.join(dir, f), "utf8"),
      );
      const slugger = new GithubSlugger();
      const toc = [...content.matchAll(/^(#{2,3})\s+(.+)$/gm)].map((m) => ({
        level: m[1].length,
        text: m[2],
        id: slugger.slug(m[2]),
      }));
      const date =
        data.date instanceof Date
          ? data.date.toISOString().slice(0, 10)
          : String(data.date);
      return {
        slug: f.replace(/\.mdx?$/, ""),
        title: data.title,
        subtitle: data.subtitle ?? "",
        date,
        topic: data.topic,
        minutes: Math.max(1, Math.round(content.split(/\s+/).length / 220)),
        content,
        toc,
        draft: data.draft === true,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPosts(): Post[] {
  return readAll().filter((p) => !p.draft);
}

export function getAllPostsIncludingDrafts(): Post[] {
  return readAll();
}

export function browseProps() {
  const posts = getPosts();
  return {
    items: posts.map((p) => ({
      slug: p.slug,
      title: p.title,
      subtitle: p.subtitle,
      date: p.date,
      topic: p.topic,
      minutes: p.minutes,
      hay: (p.title + " " + p.subtitle + " " + p.content).toLowerCase(),
    })),
    topics: TOPICS.filter((t) => posts.some((p) => p.topic === t)),
    years: [...new Set(posts.map((p) => p.date.slice(0, 4)))],
  };
}
