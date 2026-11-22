export const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://offscript.vercel.app";
export const TOPICS = ["Life","College","Technology","AI","Software Engineering","Stock Market","Investing","Business","Startups","Reflections","Yearly Reviews"];
export const CHAPTERS: Record<string, string> = { "2026": "First chapter", "2027": "Learning and building", "2028": "Becoming independent", "2029": "New beginnings" };
export const slugify = (s: string) => s.toLowerCase().replace(/\s+/g, "-");
export const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
