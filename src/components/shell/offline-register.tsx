"use client";

import { useEffect } from "react";

export function OfflineRegister() {
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
      return;
    }

    navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
      // Non-fatal: registration may be blocked in restricted contexts
    });
  }, []);

  return null;
}
