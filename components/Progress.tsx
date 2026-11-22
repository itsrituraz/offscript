"use client";
import { useEffect, useState } from "react";
export default function Progress() {
  const [w, setW] = useState(0);
  useEffect(() => {
    const f = () => { const h = document.documentElement; setW((h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100); };
    f(); addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  return <div className="fixed left-0 top-0 z-50 h-[3px] bg-acc" style={{ width: `${w}%` }} />;
}
