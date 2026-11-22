"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import PasswordGate from "@/components/admin/PasswordGate";
import WriterEditor from "@/components/admin/WriterEditor";

export default function NewPostPage() {
  const router = useRouter();
  const [password, setPassword] = useState<string | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("write-pw");
    if (stored) setPassword(stored);
  }, []);

  function onAuth(pw: string) {
    setPassword(pw);
  }

  if (!password) {
    return (
      <PasswordGate
        onAuth={(pw) => {
          onAuth(pw);
        }}
      />
    );
  }

  void router; // used by WriterEditor internally
  return <WriterEditor password={password} />;
}
