"use client";
import { useState } from "react";
import { Check, Share2 } from "lucide-react";
export default function Share({ title }: { title: string }) {
  const [ok, setOk] = useState(false);
  const go = async () => {
    const url = location.href;
    try {
      if (navigator.share) { await navigator.share({ title, url }); return; }
      await navigator.clipboard.writeText(url);
      setOk(true); setTimeout(() => setOk(false), 1800);
    } catch {}
  };
  return <button onClick={go} className="ln inline-flex items-center gap-2 text-fg">{ok ? <Check size={16} /> : <Share2 size={16} />}{ok ? "Link copied" : "Share"}</button>;
}
