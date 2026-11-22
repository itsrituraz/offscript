"use client";
import {
  FormEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { TOPICS } from "@/lib/site";

type FormState = {
  title: string;
  subtitle: string;
  topic: string;
  date: string;
  body: string;
  draft: boolean;
};

type Props = {
  password: string;
  /** undefined = new post mode */
  slug?: string;
};

const EMPTY: FormState = {
  title: "",
  subtitle: "",
  topic: TOPICS[0],
  date: new Date().toISOString().slice(0, 10),
  body: "",
  draft: true,
};

export default function WriterEditor({ password, slug }: Props) {
  const router = useRouter();
  const isNew = !slug;

  const [form, setForm] = useState<FormState>(EMPTY);
  const [sha, setSha] = useState<string>("");
  const [loading, setLoading] = useState(!isNew);
  const [saved, setSaved] = useState(true); // tracks unsaved changes
  const [status, setStatus] = useState<{ type: "ok" | "err"; msg: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const headers = { "x-write-password": password };

  // Load existing post
  const load = useCallback(async () => {
    if (!slug) return;
    setLoading(true);
    setStatus(null);
    const res = await fetch(`/api/posts/${slug}`, { headers });
    if (res.ok) {
      const data = await res.json();
      setForm({
        title: data.title,
        subtitle: data.subtitle,
        topic: data.topic,
        date: data.date,
        body: data.body,
        draft: data.draft,
      });
      setSha(data.sha);
      setSaved(true);
    } else {
      setStatus({ type: "err", msg: "Failed to load post." });
    }
    setLoading(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  useEffect(() => { load(); }, [load]);

  // Warn before leaving with unsaved changes
  const savedRef = useRef(saved);
  savedRef.current = saved;
  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (!savedRef.current) {
        e.preventDefault();
      }
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, []);

  function patch(partial: Partial<FormState>) {
    setForm((f) => ({ ...f, ...partial }));
    setSaved(false);
    setStatus(null);
  }

  async function validate(): Promise<boolean> {
    const res = await fetch("/api/validate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ body: form.body }),
    });
    const data = await res.json();
    if (!data.ok) {
      setStatus({ type: "err", msg: `MDX error: ${data.error}` });
      return false;
    }
    return true;
  }

  async function save(asDraft: boolean) {
    setBusy(true);
    setStatus(null);

    const valid = await validate();
    if (!valid) { setBusy(false); return; }

    const payload = { ...form, draft: asDraft, sha };

    let res: Response;
    if (isNew) {
      res = await fetch("/api/posts", {
        method: "POST",
        headers: { ...headers, "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } else {
      res = await fetch(`/api/posts/${slug}`, {
        method: "PUT",
        headers: { ...headers, "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    }

    const data = await res.json().catch(() => ({}));
    setBusy(false);

    if (res.ok) {
      setSaved(true);
      const newSlug = data.slug ?? slug;
      const action = asDraft ? "saved as draft" : "published";
      setStatus({
        type: "ok",
        msg: asDraft
          ? `Draft saved. Changes committed to GitHub.`
          : `Published! Changes will appear on the site after Vercel rebuilds (~1 minute).`,
      });
      // Reload sha for future saves
      if (isNew) {
        router.replace(`/write/edit/${newSlug}`);
      } else {
        // Re-fetch to get updated sha
        const refetch = await fetch(`/api/posts/${slug}`, { headers });
        if (refetch.ok) {
          const updated = await refetch.json();
          setSha(updated.sha);
          setForm((f) => ({ ...f, draft: updated.draft }));
        }
        void action;
      }
    } else {
      setStatus({
        type: "err",
        msg: data.error ?? `Save failed (${res.status})`,
      });
    }
  }

  if (loading) {
    return <p className="pt-14 text-mute text-sm">Loading…</p>;
  }

  const isPublished = !form.draft;

  return (
    <section className="pt-14 pb-24 max-w-3xl">
      {/* Top bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-fg pb-5 mb-8">
        <button
          onClick={() => router.push("/write")}
          className="ln text-sm text-mute"
        >
          ← Studio
        </button>
        <div className="flex flex-wrap gap-2">
          {/* Save draft */}
          <button
            onClick={() => save(true)}
            disabled={busy}
            className="rounded-full border border-line px-4 py-2 text-sm text-mute transition-colors hover:border-fg hover:text-fg disabled:opacity-40"
          >
            {busy ? "Saving…" : "Save draft"}
          </button>

          {/* Move to drafts (only for published) */}
          {isPublished && !isNew && (
            <button
              onClick={() => save(true)}
              disabled={busy}
              className="rounded-full border border-line px-4 py-2 text-sm text-mute transition-colors hover:border-fg hover:text-fg disabled:opacity-40"
            >
              Move to drafts
            </button>
          )}

          {/* Publish / Update */}
          <button
            onClick={() => save(false)}
            disabled={busy}
            className="rounded-full bg-fg px-5 py-2 text-sm text-bg transition-opacity hover:opacity-80 disabled:opacity-40"
          >
            {busy ? "Saving…" : isNew || !isPublished ? "Publish" : "Update"}
          </button>
        </div>
      </div>

      {/* Status banner */}
      {status && (
        <div
          className={`mb-6 rounded border px-4 py-3 text-sm ${
            status.type === "ok"
              ? "border-acc text-acc"
              : "border-line text-mute"
          }`}
        >
          {status.msg}
        </div>
      )}

      {/* Fields */}
      <div className="space-y-5">
        {/* Title */}
        <div>
          <label className="block text-xs text-mute mb-1 tracking-widest uppercase">Title</label>
          <input
            value={form.title}
            onChange={(e) => patch({ title: e.target.value })}
            placeholder="Post title"
            className="w-full bg-transparent font-serif text-3xl outline-none border-b border-line pb-2 placeholder:text-mute focus:border-fg transition-colors"
          />
        </div>

        {/* Subtitle */}
        <div>
          <label className="block text-xs text-mute mb-1 tracking-widest uppercase">Subtitle</label>
          <input
            value={form.subtitle}
            onChange={(e) => patch({ subtitle: e.target.value })}
            placeholder="A short description"
            className="w-full bg-transparent font-serif text-xl outline-none border-b border-line pb-2 placeholder:text-mute focus:border-fg transition-colors"
          />
        </div>

        {/* Topic + Date row */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="block text-xs text-mute mb-1 tracking-widest uppercase">Topic</label>
            <select
              value={form.topic}
              onChange={(e) => patch({ topic: e.target.value })}
              className="w-full bg-transparent border-b border-line pb-2 text-sm outline-none focus:border-fg transition-colors appearance-none"
            >
              {TOPICS.map((t) => (
                <option key={t} value={t} className="bg-bg text-fg">{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs text-mute mb-1 tracking-widest uppercase">Date</label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => patch({ date: e.target.value })}
              className="w-full bg-transparent border-b border-line pb-2 text-sm outline-none focus:border-fg transition-colors"
            />
          </div>
        </div>

        {/* Body */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs text-mute tracking-widest uppercase">Body (Markdown / MDX)</label>
            {slug && (
              <a
                href={`/write/preview/${slug}?pw=${encodeURIComponent(password)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="ln text-xs text-mute"
              >
                Preview ↗
              </a>
            )}
          </div>
          <textarea
            value={form.body}
            onChange={(e) => patch({ body: e.target.value })}
            placeholder="Start writing…"
            rows={28}
            className="w-full bg-transparent border border-line rounded p-4 font-mono text-sm outline-none focus:border-fg transition-colors resize-y leading-relaxed placeholder:text-mute"
          />
        </div>

        {/* Slug info (edit mode) */}
        {!isNew && (
          <p className="text-xs text-mute">
            Slug (permanent): <code className="font-mono">{slug}</code> —{" "}
            <a href={`/writings/${slug}`} target="_blank" rel="noopener" className="ln">
              View public page
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
