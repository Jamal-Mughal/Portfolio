"use client";

import { usePathname, useRouter } from "next/navigation";

export default function BackButton() {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === "/") return null;

  return (
    <button
      onClick={() => router.back()}
      className="mx-auto mt-4 flex w-full max-w-5xl items-center gap-2 px-6 text-sm text-muted transition-colors hover:text-accent"
    >
      <span aria-hidden="true">←</span> Back
    </button>
  );
}
