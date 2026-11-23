"use client";

import { useOnlineStatus } from "@/lib/use-online-status";

export default function OfflineBanner() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="w-full bg-brand-yellow px-4 py-2 text-center text-sm font-bold text-brand-navy" role="status">
      You are offline. Some features may not work until you reconnect.
    </div>
  );
}
