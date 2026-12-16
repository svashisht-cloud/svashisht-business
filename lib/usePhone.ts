"use client";

import { useSyncExternalStore } from "react";

/** Phone-width screens (the site's ≤720px breakpoint). False on the server. */
export const PHONE_QUERY = "(max-width: 720px)";

export function usePhone() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(PHONE_QUERY);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(PHONE_QUERY).matches,
    () => false,
  );
}
