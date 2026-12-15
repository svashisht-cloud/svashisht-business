// What the visitor told us they need ("A website" / "AI software"), from the
// hero doors. Saved for the session and broadcast, so the FAQ tabs and the
// contact form follow it even though they're already on the page.

const KEY = "forte-need";
const EVENT = "forte-need";

export function saveNeed(need: string) {
  try {
    sessionStorage.setItem(KEY, need);
  } catch {}
  window.dispatchEvent(new CustomEvent<string>(EVENT, { detail: need }));
}

export function readNeed(): string {
  try {
    return sessionStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

/** Calls `fn` with the saved need now (next frame) and whenever it changes. */
export function onNeed(fn: (need: string) => void): () => void {
  const id = requestAnimationFrame(() => {
    const n = readNeed();
    if (n) fn(n);
  });
  const handler = (e: Event) => fn((e as CustomEvent<string>).detail);
  window.addEventListener(EVENT, handler);
  return () => {
    cancelAnimationFrame(id);
    window.removeEventListener(EVENT, handler);
  };
}
