import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ScrollTrigger } from "../lib/motion";

export function useSmoothScroll() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const frame = window.requestAnimationFrame(() => {
        const el = document.getElementById(hash.slice(1));
        if (!el) return;
        const headerOffset = 72;
        const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerOffset);
        window.scrollTo({ top, left: 0, behavior: "auto" });
        ScrollTrigger.refresh();
      });
      return () => window.cancelAnimationFrame(frame);
    }

    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  }, [pathname, hash]);
}
