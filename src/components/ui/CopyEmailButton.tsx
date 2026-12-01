"use client";

import { useRef, useState } from "react";

type CopyEmailButtonProps = {
  email: string;
};

export default function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [message, setMessage] = useState("Copy email");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  async function handleClick() {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    try {
      await navigator.clipboard.writeText(email);
      setMessage("Copied");
    } catch {
      setMessage("Copy failed");
    }

    timeoutRef.current = setTimeout(() => {
      setMessage("Copy email");
    }, 2000);
  }

  return (
    <button
      className="min-h-11 rounded-full border border-white/60 px-4 text-sm font-semibold text-inherit hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
      onClick={handleClick}
      type="button"
    >
      <span aria-live="polite">{message}</span>
    </button>
  );
}
