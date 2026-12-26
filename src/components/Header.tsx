import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/logo.png";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "About", path: "/about" },
  { label: "Citizenship by Investment", path: "/citizenship-by-investment" },
  { label: "Golden Visa", path: "/golden-visa" },
  { label: "Real Estate", path: "/real-estate" },
  { label: "Destinations", path: "/destinations" },
  {
    label: "Resources",
    path: "/resources",
    children: [
      { label: "Blog", path: "/resources/blog" },
      { label: "FAQ", path: "/resources/faq" },
    ],
  },
  { label: "Contact", path: "/contact" },
];

/** Minimum breathing room between logo, links and button before the full menu counts as "not fitting". */
const MIN_GAPS = 32;

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  // null until measured: CSS breakpoints decide, so the prerendered page is right without JavaScript.
  const [isCompact, setIsCompact] = useState<boolean | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const resourcesRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Show the full menu only when it really fits. Measured rather than tied to a
  // screen width, because translated or enlarged labels need different space.
  useEffect(() => {
    const parts = [rowRef.current, logoRef.current, navRef.current, ctaRef.current];
    if (typeof ResizeObserver === "undefined" || parts.some((el) => !el)) return;
    const [row, ...items] = parts as HTMLElement[];
    const measure = () => {
      const needed = items.reduce((sum, el) => sum + el.offsetWidth, MIN_GAPS);
      const compact = needed > row.clientWidth;
      setIsCompact(compact);
      if (!compact) setIsMobileOpen(false);
    };
    const observer = new ResizeObserver(measure);
    parts.forEach((el) => observer.observe(el!));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
    setOpenDropdown(null);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpenDropdown(null);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "Escape") return;
    if (isMobileOpen) {
      setIsMobileOpen(false);
      toggleRef.current?.focus();
    } else if (openDropdown) {
      setOpenDropdown(null);
      resourcesRef.current?.focus();
    }
  };

  // Tabbing past the last link closes the menus so they never cover the focused content.
  const handleBlur = (e: React.FocusEvent) => {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsMobileOpen(false);
      setOpenDropdown(null);
    }
  };

  const skipToContent = (e: React.MouseEvent) => {
    e.preventDefault();
    const main = document.getElementById("main-content");
    main?.focus({ preventScroll: true });
    main?.scrollIntoView();
  };

  const isCurrent = (path: string) => location.pathname === path;
  const isInSection = (path: string) => location.pathname.startsWith(path);

  const inlineGroup =
    isCompact === null
      ? "max-xl:absolute max-xl:invisible max-xl:w-0 max-xl:overflow-hidden"
      : isCompact
        ? "absolute invisible w-0 overflow-hidden"
        : "";
  const compactOnly = isCompact === null ? "xl:hidden" : isCompact ? "" : "hidden";

  return (
    <>
      <a
        href="#main-content"
        onClick={skipToContent}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-background focus:px-5 focus:py-3 focus:text-sm focus:text-foreground focus:shadow-lg"
      >
        Skip to main content
      </a>
      <header
        ref={headerRef}
        onKeyDown={handleKeyDown}
        onBlur={handleBlur}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled || isMobileOpen
            ? "bg-background/95 backdrop-blur-md border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-4 2xl:px-8">
          <div ref={rowRef} className="flex items-center justify-between h-20 lg:h-24">
            <Link ref={logoRef} to="/" className="flex shrink-0 flex-col items-center gap-1">
              <img src={logo} alt="Global Freedom Capital" className="h-12 lg:h-14 w-auto" />
              <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground whitespace-nowrap">
                Take the world. It's yours.
              </span>
            </Link>

            {/* Full menu; kept in the page (hidden) when compact so it can be re-measured */}
            <div className={`flex flex-1 items-center justify-between ${inlineGroup}`}>
              <nav
                ref={navRef}
                aria-label="Main"
                className="mx-auto flex w-max shrink-0 items-center gap-3.5 2xl:gap-6"
              >
                {navItems.map((item) =>
                  item.children ? (
                    <div key={item.label} className="relative">
                      <button
                        ref={resourcesRef}
                        type="button"
                        aria-expanded={openDropdown === item.label}
                        aria-controls="resources-menu"
                        onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                        className={`text-xs font-semibold tracking-[0.05em] 2xl:tracking-[0.12em] uppercase transition-colors duration-300 hover:text-primary whitespace-nowrap flex items-center gap-1 ${
                          isInSection(item.path) ? "text-primary font-bold" : "text-foreground"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown aria-hidden size={12} className={`transition-transform ${openDropdown === item.label ? "rotate-180" : ""}`} />
                      </button>
                      <AnimatePresence>
                        {openDropdown === item.label && !isMobileOpen && (
                          <motion.div
                            id="resources-menu"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            transition={{ duration: 0.2 }}
                            className="absolute top-full right-0 mt-2 bg-background/98 backdrop-blur-md border border-border min-w-[180px] py-2"
                          >
                            {item.children.map((child) => (
                              <Link
                                key={child.path}
                                to={child.path}
                                aria-current={isCurrent(child.path) ? "page" : undefined}
                                className="block px-5 py-2.5 text-xs tracking-[0.1em] uppercase text-muted-foreground hover:text-primary hover:bg-card/50 transition-colors"
                              >
                                {child.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      key={item.path}
                      to={item.path}
                      aria-current={isCurrent(item.path) ? "page" : undefined}
                      className={`text-xs font-semibold tracking-[0.05em] 2xl:tracking-[0.12em] uppercase transition-colors duration-300 hover:text-primary whitespace-nowrap ${
                        isCurrent(item.path) ? "text-primary font-bold" : "text-foreground"
                      }`}
                    >
                      {item.label}
                    </Link>
                  )
                )}
              </nav>

              <Link
                ref={ctaRef}
                to="/contact"
                className="inline-block shrink-0 px-5 py-2.5 text-xs tracking-[0.12em] uppercase border border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 whitespace-nowrap"
              >
                Book Consultation
              </Link>
            </div>

            <button
              ref={toggleRef}
              type="button"
              aria-label={isMobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileOpen}
              aria-controls="compact-menu"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className={`${compactOnly} -mr-2.5 p-2.5 text-foreground`}
            >
              {isMobileOpen ? <X aria-hidden size={24} /> : <Menu aria-hidden size={24} />}
            </button>
          </div>
        </div>

        {/* Compact menu */}
        <AnimatePresence>
          {isMobileOpen && (
            <motion.div
              id="compact-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className={`${compactOnly} max-h-[calc(100dvh-5rem)] lg:max-h-[calc(100dvh-6rem)] overflow-y-auto bg-background/98 backdrop-blur-lg border-t border-border`}
            >
              <nav aria-label="Main" className="container mx-auto px-6 py-8 flex flex-col items-start gap-6">
                {navItems.map((item) =>
                  item.children ? (
                    <div key={item.label}>
                      <button
                        type="button"
                        aria-expanded={openDropdown === item.label}
                        onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                        className={`text-sm font-semibold tracking-[0.15em] uppercase transition-colors flex items-center gap-2 ${
                          isInSection(item.path) ? "text-primary font-bold" : "text-foreground"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown aria-hidden size={14} className={`transition-transform ${openDropdown === item.label ? "rotate-180" : ""}`} />
                      </button>
                      <AnimatePresence>
                        {openDropdown === item.label && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="pl-4 mt-3 flex flex-col gap-3"
                          >
                            {item.children.map((child) => (
                              <Link
                                key={child.path}
                                to={child.path}
                                aria-current={isCurrent(child.path) ? "page" : undefined}
                                className="text-sm tracking-[0.12em] uppercase text-muted-foreground hover:text-primary transition-colors"
                              >
                                {child.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      key={item.path}
                      to={item.path}
                      aria-current={isCurrent(item.path) ? "page" : undefined}
                      className={`text-sm font-semibold tracking-[0.15em] uppercase transition-colors ${
                        isCurrent(item.path) ? "text-primary font-bold" : "text-foreground"
                      }`}
                    >
                      {item.label}
                    </Link>
                  )
                )}
                <Link
                  to="/contact"
                  className="px-5 py-3 text-xs tracking-[0.12em] uppercase border border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  Book Consultation
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Header;
