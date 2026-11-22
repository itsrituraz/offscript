"use client";
import { useEffect, useState } from "react";
import PasswordGate from "@/components/admin/PasswordGate";
import WriteDashboard from "@/components/admin/WriteDashboard";

export default function WritePage() {
  const [password, setPassword] = useState<string | null>(null);

  useEffect(() => {
    // Restore session on mount
    const stored = sessionStorage.getItem("write-pw");
    if (stored) setPassword(stored);
  }, []);

  function onAuth(pw: string) {
    setPassword(pw);
  }

  function onLock() {
    sessionStorage.removeItem("write-pw");
    setPassword(null);
  }

  if (!password) return <PasswordGate onAuth={onAuth} />;
  return <WriteDashboard password={password} onLock={onLock} />;
}
