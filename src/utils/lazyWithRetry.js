import { lazy } from "react";

const RELOAD_KEY = "eatprotein_chunk_reload_at";
// Reload again only if the last automatic reload was longer ago than this, so
// a page that is truly missing cannot cause a reload loop.
const RELOAD_COOLDOWN_MS = 15000;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Reloads the page to pick up fresh files, at most once per cooldown.
 * Returns false when a reload already happened moments ago.
 */
export function reloadForFreshFiles() {
  const last = Number(sessionStorage.getItem(RELOAD_KEY) || 0);
  if (Date.now() - last < RELOAD_COOLDOWN_MS) return false;
  sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  window.location.reload();
  return true;
}

/**
 * React.lazy that survives a stale page file. If a lazily loaded page cannot
 * be fetched (a new deploy replaced its file, or the Vite dev server rebuilt
 * its dependency cache: "504 Outdated Optimize Dep"), it retries once and
 * then reloads the browser to pick up the new files instead of crashing.
 * It fails for real only if the page still can't load right after a reload.
 */
export default function lazyWithRetry(importPage) {
  return lazy(async () => {
    try {
      return await importPage();
    } catch (firstError) {
      // The dev server may still be re-optimising; give it a moment.
      await wait(800);
      try {
        return await importPage();
      } catch {
        if (reloadForFreshFiles()) {
          // Keep Suspense showing its fallback while the page reloads.
          return new Promise(() => {});
        }
        throw firstError;
      }
    }
  });
}
