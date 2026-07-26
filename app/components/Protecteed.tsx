"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { isAuthed } from "../lib/auth";

export default function Protected({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    if (!isAuthed()) router.replace("/login");
  }, [router]);

  if (!isAuthed()) return null;
  return <>{children}</>;
}