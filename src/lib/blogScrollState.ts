"use client";

export interface BlogScrollSnapshot {
  scrollY: number;
  selectedTag: string | null;
  shouldRestore: boolean;
}

const STORAGE_KEY = "portfolio_blog_index_state";
let memoryState: BlogScrollSnapshot | null = null;

function readStorage(): BlogScrollSnapshot | null {
  if (memoryState) return memoryState;
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<BlogScrollSnapshot>;
    if (typeof parsed.scrollY === "number") {
      memoryState = {
        scrollY: parsed.scrollY,
        selectedTag:
          typeof parsed.selectedTag === "string" ? parsed.selectedTag : null,
        shouldRestore: Boolean(parsed.shouldRestore),
      };
      return memoryState;
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

function writeStorage(snapshot: BlogScrollSnapshot) {
  memoryState = snapshot;
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    // ignore storage errors
  }
}

export function saveBlogScrollState(
  scrollY: number,
  selectedTag: string | null,
  shouldRestore = true
) {
  writeStorage({
    scrollY: Math.max(0, Math.round(scrollY)),
    selectedTag,
    shouldRestore,
  });
}

export function updateBlogScrollPosition(scrollY: number, selectedTag: string | null) {
  const prev = readStorage();
  writeStorage({
    scrollY: Math.max(0, Math.round(scrollY)),
    selectedTag,
    shouldRestore: prev?.shouldRestore ?? true,
  });
}

export function hasPendingBlogRestore(): boolean {
  const snap = readStorage();
  return Boolean(snap?.shouldRestore);
}

export function getSavedBlogScrollState(): BlogScrollSnapshot | null {
  return readStorage();
}

export function clearBlogScrollRestore() {
  const prev = readStorage();
  writeStorage({
    scrollY: 0,
    selectedTag: prev?.selectedTag ?? null,
    shouldRestore: false,
  });
}
