"use client";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fmt } from "@/lib/site";

type AdminPost = {
  slug: string;
  sha: string;
  title: string;
  subtitle: string;
  date: string;
  topic: string;
  draft: boolean;
  minutes: number;
};

type Props = { password: string; onLock: () => void };

export default function WriteDashboard({ password, onLock }: Props) {
  const router = useRouter();
  const [posts, setPosts] = useState<AdminPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [deleting, setDeleting] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<AdminPost | null>(null);

  const headers = { "x-write-password": password };

  const load = useCallback(async () => {
    setLoading(true);
    setErr("");
    try {
      const res = await fetch("/api/posts", { headers });
      if (!res.ok) throw new Error(await res.text());
      setPosts(await res.json());
    } catch (e) {
      setErr(String(e));
    } finally {
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [password]);

  useEffect(() => { load(); }, [load]);

  async function handleDelete(post: AdminPost) {
    setDeleting(post.slug);
    setConfirmDelete(null);
    const res = await fetch(`/api/posts/${post.slug}`, {
      method: "DELETE",
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({ sha: post.sha }),
    });
    setDeleting(null);
    if (res.ok) {
      await load();
    } else {
      const data = await res.json().catch(() => ({ error: res.statusText }));
      setErr(data.error ?? "Delete failed");
    }
  }

  const chip = (draft: boolean) =>
    draft
      ? "rounded-full border border-line px-2 py-0.5 text-xs text-mute"
      : "rounded-full border border-acc px-2 py-0.5 text-xs text-acc";

  return (
    <section className="pt-14 pb-20">
      {/* Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-fg pb-6">
        <h1 className="font-serif text-5xl font-semibold tracking-tight sm:text-6xl">Studio</h1>
        <div className="flex gap-3">
          <button
            onClick={() => router.push("/write/new")}
            className="rounded-full bg-fg px-5 py-2 text-sm text-bg transition-opacity hover:opacity-80"
          >
            New post
          </button>
          <button
            onClick={onLock}
            className="rounded-full border border-line px-5 py-2 text-sm text-mute transition-colors hover:border-fg hover:text-fg"
          >
            Lock
          </button>
        </div>
      </div>

      {/* Error */}
      {err && (
        <p className="mt-6 rounded border border-line px-4 py-3 text-sm text-mute">
          {err}{" "}
          <button onClick={load} className="ln ml-2">Retry</button>
        </p>
      )}

      {/* Loading */}
      {loading && !err && (
        <p className="mt-10 text-mute text-sm">Loading posts…</p>
      )}

      {/* Delete confirmation */}
      {confirmDelete && (
        <div className="mt-6 rounded border border-line px-5 py-4 text-sm">
          <p className="font-serif text-lg">Delete &ldquo;{confirmDelete.title}&rdquo;?</p>
          <p className="mt-1 text-mute">This removes the file from GitHub permanently.</p>
          <div className="mt-4 flex gap-3">
            <button
              onClick={() => handleDelete(confirmDelete)}
              className="rounded-full bg-fg px-4 py-2 text-xs text-bg hover:opacity-80"
            >
              Yes, delete
            </button>
            <button
              onClick={() => setConfirmDelete(null)}
              className="rounded-full border border-line px-4 py-2 text-xs text-mute hover:text-fg"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Post list */}
      {!loading && !err && (
        <div className="mt-2">
          {posts.length === 0 && (
            <p className="py-10 text-mute">No posts yet. Create your first one.</p>
          )}
          {posts.map((p) => (
            <div
              key={p.slug}
              className="group grid gap-x-8 gap-y-1 border-b border-line py-6 sm:grid-cols-[8rem_1fr_12rem]"
            >
              <time className="pt-1.5 text-sm text-mute">{fmt(p.date)}</time>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-serif text-2xl leading-snug">{p.title}</h3>
                  <span className={chip(p.draft)}>{p.draft ? "Draft" : "Published"}</span>
                </div>
                <p className="mt-1 max-w-xl text-mute">{p.subtitle}</p>
              </div>
              <div className="flex items-start gap-3 pt-1.5 sm:justify-end">
                <span className="text-sm text-mute">{p.topic}</span>
                <button
                  onClick={() => router.push(`/write/edit/${p.slug}`)}
                  className="ln text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => setConfirmDelete(p)}
                  disabled={deleting === p.slug}
                  className="text-sm text-mute hover:text-fg disabled:opacity-40"
                >
                  {deleting === p.slug ? "Deleting…" : "Delete"}
                </button>
              </div>
            </div>
          ))}
          <p className="mt-6 text-sm text-mute">{posts.length} {posts.length === 1 ? "post" : "posts"} total</p>
        </div>
      )}
    </section>
  );
}
