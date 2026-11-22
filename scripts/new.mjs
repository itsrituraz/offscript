// npm run new -- "My title" "Topic"  → creates content/my-title.mdx
import fs from "fs";
const [title, topic = "Life"] = process.argv.slice(2);
if (!title) { console.log('Usage: npm run new -- "Title" "Topic"'); process.exit(1); }
const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const date = new Date().toISOString().slice(0, 10);
fs.writeFileSync(`content/${slug}.mdx`, `---\ntitle: "${title}"\nsubtitle: ""\ndate: "${date}"\ntopic: "${topic}"\n---\n\nStart writing.\n`, { flag: "wx" });
console.log("Created content/" + slug + ".mdx");
