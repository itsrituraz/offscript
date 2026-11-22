"use client";
import { FormEvent, useState } from "react";

type Props = { onAuth: (pw: string) => void };

export default function PasswordGate({ onAuth }: Props) {
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErr("");
    // Check password via dedicated auth endpoint (no GitHub calls)
    const res = await fetch("/api/auth", {
      headers: { "x-write-password": pw },
    });
    setLoading(false);
    if (res.ok) {
      sessionStorage.setItem("write-pw", pw);
      onAuth(pw);
    } else if (res.status === 401) {
      setErr("Wrong password.");
      setPw("");
    } else {
      setErr(`Server error (${res.status}). Check your .env.local and restart the server.`);
    }
  }

  return (
    <section className="pt-24 pb-32 max-w-sm">
      <h1 className="font-serif text-4xl font-semibold tracking-tight mb-2">Studio</h1>
      <p className="text-mute text-sm mb-10">Private writing space. Enter your password to continue.</p>
      <form onSubmit={submit} className="space-y-4">
        <label className="flex items-center gap-3 border-b border-fg pb-3">
          <input
            autoFocus
            type="password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            placeholder="Password"
            className="w-full bg-transparent font-serif text-xl outline-none placeholder:text-mute"
          />
        </label>
        {err && <p className="text-sm" style={{ color: "var(--acc)" }}>{err}</p>}
        <button
          type="submit"
          disabled={loading || !pw}
          className="rounded-full bg-fg px-6 py-3 text-sm text-bg transition-opacity hover:opacity-80 disabled:opacity-40"
        >
          {loading ? "Checking…" : "Enter"}
        </button>
      </form>
    </section>
  );
}
