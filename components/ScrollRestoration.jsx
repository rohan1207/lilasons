"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const STORAGE_KEY = "lilasons-scroll-y";

function readMap() {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function writeMap(map) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    /* private mode / quota */
  }
}

function currentY() {
  const lenis = typeof window !== "undefined" ? window.__tskLenis : null;
  if (lenis && typeof lenis.scroll === "number") return lenis.scroll;
  return window.scrollY || document.documentElement.scrollTop || 0;
}

function applyY(y) {
  const target = Math.max(0, Number(y) || 0);
  const lenis = window.__tskLenis;
  if (lenis && typeof lenis.scrollTo === "function") {
    lenis.scrollTo(target, { immediate: true });
  } else {
    window.scrollTo(0, target);
  }
}

/**
 * Restore scroll when using browser / gesture back.
 * Forward navigations still start at the top.
 */
export default function ScrollRestoration() {
  const pathname = usePathname();
  const prevPathRef = useRef(pathname);
  const isPopRef = useRef(false);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const onPopState = () => {
      isPopRef.current = true;
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Keep saving the current page scroll so we still have it after unmount.
  useEffect(() => {
    const save = () => {
      const map = readMap();
      map[pathname] = currentY();
      writeMap(map);
    };

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(save);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    let lenis = window.__tskLenis;
    const onLenis = () => onScroll();
    if (lenis?.on) lenis.on("scroll", onLenis);

    const poll = window.setInterval(() => {
      const next = window.__tskLenis;
      if (next && next !== lenis) {
        if (lenis?.off) lenis.off("scroll", onLenis);
        lenis = next;
        if (lenis?.on) lenis.on("scroll", onLenis);
      }
    }, 400);

    save();

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(poll);
      window.removeEventListener("scroll", onScroll);
      if (lenis?.off) lenis.off("scroll", onLenis);
      save();
    };
  }, [pathname]);

  // On route change: restore on back, else jump to top.
  useEffect(() => {
    const prev = prevPathRef.current;
    if (prev && prev !== pathname) {
      const map = readMap();
      map[prev] = map[prev] ?? currentY();
      writeMap(map);
    }

    const shouldRestore = isPopRef.current;
    isPopRef.current = false;
    prevPathRef.current = pathname;

    const map = readMap();
    const target = shouldRestore ? map[pathname] ?? 0 : 0;

    const run = () => applyY(target);
    run();
    const t1 = window.setTimeout(run, 40);
    const t2 = window.setTimeout(run, 180);
    const t3 = window.setTimeout(run, 450);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [pathname]);

  return null;
}
