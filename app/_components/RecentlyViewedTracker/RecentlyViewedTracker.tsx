"use client";

import { useEffect } from "react";

export function RecentlyViewedTracker({ id }: { id: string }) {
  useEffect(() => {
    const url = `/api/recentlyViewedAPI?id=${encodeURIComponent(id)}`;

    // ページ遷移やタブクローズでも送信されやすい
    if (typeof navigator !== "undefined" && "sendBeacon" in navigator) {
      navigator.sendBeacon(url, new Blob([]));
      return;
    }

    // sendBeacon がない環境向けフォールバック
    fetch(url, {
      method: "POST",
      credentials: "include",
      keepalive: true,
      cache: "no-store",
    }).catch(() => {});
  }, [id]);

  return null;
}
