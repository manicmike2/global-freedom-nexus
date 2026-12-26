import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname, hash, search } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    // Enforce lowercase URLs (SEO canonicalization). Leading slashes are collapsed
    // because "//host" would be treated as a link to another site.
    const lower = pathname.toLowerCase().replace(/^\/{2,}/, "/");
    if (pathname !== lower) {
      window.location.replace(lower + search + hash);
      return;
    }
    const changedPage = previousPath.current !== pathname;
    previousPath.current = pathname;
    // Don't scroll to top if navigating with a hash anchor
    if (hash) return;
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    // Move keyboard and screen reader users to the new page instead of leaving them where the old link was.
    if (changedPage) document.getElementById("main-content")?.focus({ preventScroll: true });
  }, [pathname, hash, search]);

  return null;
};

export default ScrollToTop;
