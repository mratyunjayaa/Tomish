import { useState, useEffect } from "react";
import { BotMessageSquare, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import NavLinks from "./NavLinks";

const menuVariants = {
  closed: {
    opacity: 0,
    height: 0,
    transition: {
      duration: 0.25,
      ease: "easeInOut",
      when: "afterChildren",
    },
  },
  open: {
    opacity: 1,
    height: "auto",
    transition: {
      duration: 0.3,
      ease: "easeInOut",
      staggerChildren: 0.05,
      delayChildren: 0.05,
    },
  },
};

export default function MainNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Track scroll position to trigger background glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const handleMediaChange = (e) => {
      if (e.matches) setIsOpen(false);
    };

    mediaQuery.addEventListener("change", handleMediaChange);
    return () => mediaQuery.removeEventListener("change", handleMediaChange);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 w-full font-serif text-primary border-b transition-all duration-300 ${
        isScrolled
          ? "border-slate-200/60 bg-white/80 shadow-sm backdrop-blur-md"
          : "border-slate-200/80 bg-white shadow-xs"
      }`}
    >
      <div className="relative mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8">
        <a
          href="/"
          className="z-10 flex items-center gap-2.5 font-sans"
        >
          <BotMessageSquare className="h-7 w-7 text-accent shrink-0 sm:h-8 sm:w-8" />
          <div className="flex flex-col leading-tight">
            <span className="text-lg font-extrabold tracking-tight text-primary sm:text-xl">
              TOMISH
            </span>
            <span className="-mt-1 ml-1 text-[9px] font-medium tracking-widest text-slate-500 uppercase">
              Solutions
            </span>
          </div>
        </a>

        {/* Desktop Navigation (Dead Center) */}
        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 font-sans text-sm tracking-wide md:flex lg:gap-2">
          <NavLinks />
        </div>

        {/* Mobile Hamburger Button (Right-aligned) */}
        <div className="z-10 flex items-center md:hidden">
          <button
            type="button"
            className="p-1.5 text-primary transition hover:text-accent"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="overflow-hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-md md:hidden"
          >
            <div className="space-y-4 px-6 pb-6 pt-4 font-sans">
              <NavLinks mobile onItemClick={() => setIsOpen(false)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}