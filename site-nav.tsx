"use client";

import { ListIcon, XIcon } from "@phosphor-icons/react";
import { motion } from "motion/react-sync";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { BrandMark } from "@/components/brand/brand-logo";

const links = [
  { id: "home", label: "HOME" },
  { id: "introduction", label: "INTRODUCTION" },
  { id: "grammar", label: "GRAMMAR" },
  { id: "practice", label: "PRACTICE" },
  { id: "quiz", label: "QUIZ" },
  { id: "recap", label: "FINAL RECAP" },
] as const;

/** Every section carries `data-nav`. The one crossing the middle of the screen is active. */
function useActiveSection(): string {
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).dataset.nav;
          if (entry.isIntersecting && id) setActive(id);
        }
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    document.querySelectorAll("[data-nav]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
}

const subscribeToScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};

export function SiteNav({ originalLogo }: { originalLogo: boolean }) {
  const active = useActiveSection();
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > 24,
    () => false,
  );
  const menuRef = useRef<HTMLDialogElement>(null);

  const openMenu = () => {
    document.documentElement.style.overflow = "hidden";
    menuRef.current?.showModal();
  };

  const closeMenu = () => {
    document.documentElement.style.overflow = "";
    menuRef.current?.close();
  };

  return (
    <motion.header
      layoutRoot
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
        scrolled
          ? "bg-midnight/70 shadow-[inset_0_-1px_0_rgb(170_180_204/0.13)] backdrop-blur-xl backdrop-saturate-150"
          : "bg-transparent"
      }`}
    >
      <nav aria-label="Main" className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#home" aria-label="LINGUA, go to the start" className="shrink-0 rounded-lg">
          <BrandMark original={originalLogo} />
        </a>

        <ul className="hidden h-full items-center lg:flex">
          {links.map(({ id, label }) => (
            <li key={id} className="h-full">
              <a
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                className={`relative flex h-full items-center px-4 text-[0.8125rem] font-semibold tracking-[0.03em] transition-colors duration-300 focus-visible:-outline-offset-4 ${
                  active === id ? "text-soft" : "text-silver hover:text-soft"
                }`}
              >
                {label}
                {active === id && (
                  <motion.span
                    layoutId="nav-light"
                    transition={{ type: "spring", stiffness: 260, damping: 30 }}
                    className="absolute inset-x-4 bottom-0 h-0.5 rounded-full bg-soft shadow-[0_0_1rem_2px_rgb(92_130_255/0.9),0_-0.5rem_1.5rem_rgb(118_87_245/0.8)]"
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={openMenu}
          aria-label="Open menu"
          className="quiet-button size-11 min-h-0 shrink-0 p-0 lg:hidden"
        >
          <ListIcon size={22} weight="bold" />
        </button>
      </nav>

      {/* Phones and tablets: one light per section, with the current one lit. */}
      <div aria-hidden="true" className="absolute inset-x-6 bottom-0 grid grid-cols-6 gap-1.5 lg:hidden">
        {links.map(({ id }) => (
          <span
            key={id}
            className={`h-0.5 rounded-full transition-[background-color,box-shadow] duration-500 ${
              active === id ? "bg-soft shadow-[0_0_0.875rem_2px_rgb(92_130_255/0.9)]" : "bg-silver/20"
            }`}
          />
        ))}
      </div>

      <dialog
        ref={menuRef}
        aria-label="Menu"
        onClose={closeMenu}
        className="m-0 h-dvh max-h-none w-full max-w-none overscroll-contain bg-midnight/92 text-soft backdrop-blur-2xl backdrop:bg-transparent lg:hidden"
      >
        <div className="shell flex h-[4.5rem] items-center justify-between">
          <BrandMark original={originalLogo} />
          <button type="button" onClick={closeMenu} aria-label="Close menu" className="quiet-button size-11 min-h-0 p-0">
            <XIcon size={20} weight="bold" />
          </button>
        </div>
        <ul className="shell mt-6 grid">
          {links.map(({ id, label }) => (
            <li key={id} className="border-b border-silver/12 last:border-0">
              <a
                href={`#${id}`}
                onClick={closeMenu}
                aria-current={active === id ? "location" : undefined}
                className={`flex items-center justify-between py-5 text-[1.625rem] font-bold tracking-[-0.02em] ${
                  active === id ? "text-soft" : "text-silver"
                }`}
              >
                {label}
                {active === id && (
                  <span className="h-1 w-10 rounded-full bg-soft shadow-[0_0_1.25rem_3px_rgb(92_130_255/0.85)]" />
                )}
              </a>
            </li>
          ))}
        </ul>
      </dialog>
    </motion.header>
  );
}
