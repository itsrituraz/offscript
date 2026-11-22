"use client";
import { useEffect, useState } from "react";
import { use } from "react";
import PasswordGate from "@/components/admin/PasswordGate";
import WriterEditor from "@/components/admin/WriterEditor";

type Props = { params: Promise<{ slug: string }> };

export default function EditPostPage({ params }: Props) {
  const { slug } = use(params);
  const [password, setPassword] = useState<string | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("write-pw");
    if (stored) setPassword(stored);
  }, []);

  if (!password) return <PasswordGate onAuth={(pw) => setPassword(pw)} />;
  return <WriterEditor password={password} slug={slug} />;
}
