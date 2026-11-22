// GitHub Contents API helpers
// All functions are server-only (never imported in client components)

function getRepo() {
  return process.env.GITHUB_REPO ?? "";
}
function getToken() {
  const t = process.env.GITHUB_TOKEN ?? "";
  // Strip optional quotes if any
  return t.replace(/^["']|["']$/g, "");
}
function getBranch() {
  return process.env.GITHUB_BRANCH ?? "main";
}

function base(filePath: string) {
  return `https://api.github.com/repos/${getRepo()}/contents/${filePath}?ref=${getBranch()}`;
}

function headers() {
  return {
    Authorization: `Bearer ${getToken()}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "Content-Type": "application/json",
    "User-Agent": "offscript-studio",
  };
}

export type GHFile = {
  name: string;
  path: string;
  sha: string;
  content: string; // base64
  encoding: string;
};

export type GHEntry = {
  name: string;
  path: string;
  sha: string;
  type: "file" | "dir";
};

let cachedContentDir: string | null = null;

/** Automatically discovers whether content is in 'content' or 'offscript/content' */
export async function getContentDir(): Promise<string> {
  if (cachedContentDir) return cachedContentDir;

  const entriesRoot = await listDir("content");
  if (entriesRoot.length > 0) {
    cachedContentDir = "content";
    return cachedContentDir;
  }

  const entriesNested = await listDir("offscript/content");
  if (entriesNested.length > 0) {
    cachedContentDir = "offscript/content";
    return cachedContentDir;
  }

  // Fallback default
  return "content";
}

export async function getContentPath(slug: string): Promise<string> {
  const dir = await getContentDir();
  return `${dir}/${slug}.mdx`;
}

export async function listDir(dirPath: string): Promise<GHEntry[]> {
  const url = `https://api.github.com/repos/${getRepo()}/contents/${dirPath}?ref=${getBranch()}`;
  const res = await fetch(url, { headers: headers(), cache: "no-store" });
  if (!res.ok) {
    if (res.status === 404) return [];
    throw new Error(`GitHub listDir failed: ${res.status}`);
  }
  return res.json() as Promise<GHEntry[]>;
}

export async function getFile(filePath: string): Promise<GHFile | null> {
  const res = await fetch(base(filePath), {
    headers: headers(),
    cache: "no-store",
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`GitHub getFile failed: ${res.status}`);
  return res.json() as Promise<GHFile>;
}

export async function upsertFile(
  filePath: string,
  content: string,
  sha: string | undefined,
  message: string,
): Promise<void> {
  const url = `https://api.github.com/repos/${getRepo()}/contents/${filePath}`;
  const body: Record<string, unknown> = {
    message,
    content: Buffer.from(content).toString("base64"),
    branch: getBranch(),
  };
  if (sha) body.sha = sha;
  const res = await fetch(url, {
    method: "PUT",
    headers: headers(),
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`GitHub upsertFile failed: ${res.status} — ${text}`);
  }
}

export async function deleteFile(
  filePath: string,
  sha: string,
  message: string,
): Promise<void> {
  const url = `https://api.github.com/repos/${getRepo()}/contents/${filePath}`;
  const res = await fetch(url, {
    method: "DELETE",
    headers: headers(),
    body: JSON.stringify({ message, sha, branch: getBranch() }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`GitHub deleteFile failed: ${res.status} — ${text}`);
  }
}
