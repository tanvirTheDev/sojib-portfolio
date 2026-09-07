"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useLenis } from "lenis/react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/lib/nav";
import { useActiveSection } from "@/hooks/useActiveSection";
import { CloseIcon, MenuIcon } from "@/components/ui/Icons";

const SECTION_IDS = NAV_LINKS.filter((l) => l.section).map((l) => l.section!);

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const lenis = useLenis();

  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  const activeSection = useActiveSection(SECTION_IDS, isHome);

  // Hide going down, reveal going up — the page is 13,000px tall, so the nav
  // has to get out of the way without ever being unreachable.
  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > previous && y > 320 && !open);
  });

  const activeHref = useMemo(() => {
    if (!isHome) return pathname === "/about" ? "/about" : null;
    const match = NAV_LINKS.find((l) => l.section === activeSection);
    return match?.href ?? "/#home";
  }, [isHome, pathname, activeSection]);

  function jump(e: React.MouseEvent, href: string) {
    if (!isHome || !href.startsWith("/#")) return;
    e.preventDefault();
    setOpen(false);

    const target = document.getElementById(href.slice(2));
    if (!target) return;

    if (lenis) lenis.scrollTo(target, { offset: -140, duration: 1.4 });
    else target.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 pt-4 md:pt-8"
      initial={{ y: -120, opacity: 0 }}
      animate={{ y: hidden ? -140 : 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="shell">
        <nav
          aria-label="Main"
          className={cn(
            "card-wash flex items-center justify-between rounded-nav border border-line shadow-nav backdrop-blur-[7px]",
            "px-5 py-3 transition-[padding,background-color] duration-500 md:px-10",
            scrolled ? "py-3 md:py-4" : "py-3 md:py-6",
          )}
        >
          {/* Logo — the box is 70×40 in the layout; the script's swashes
              overflow to 55px tall, so the art is positioned, not inline. */}
          <Link
            href="/"
            aria-label="MD Sojib Miha — home"
            data-cursor="hover"
            className="group relative block h-10 w-[70px] shrink-0"
          >
            <Image
              src="/icons/logo-sojib.png"
              alt=""
              width={70}
              height={55}
              priority
              className="absolute -top-[7px] left-0 h-[55px] w-[70px] transition-transform duration-500 ease-out-expo group-hover:scale-105"
            />
          </Link>

          {/* Desktop links */}
          <ul
            className="hidden items-center gap-10 text-[18px] leading-[23.4px] lg:flex"
            onMouseLeave={() => setHovered(null)}
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;

              return (
                <li key={link.href} className="relative">
                  <Link
                    href={link.href}
                    data-cursor="hover"
                    onClick={(e) => jump(e, link.href)}
                    onMouseEnter={() => setHovered(link.href)}
                    className={cn(
                      "relative block px-1 py-1 transition-colors duration-300",
                      isActive ? "text-brand" : "text-muted hover:text-ink",
                    )}
                  >
                    {link.label}

                    {/* Underline grows from the active/hovered item and
                        slides between items via the shared layoutId. */}
                    {(isActive || hovered === link.href) && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-1 -bottom-0.5 h-px bg-brand"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href={isHome ? "/#contact" : "/#contact"}
              onClick={(e) => jump(e, "/#contact")}
              data-cursor="hover"
              className={cn(
                "relative hidden h-[40.8px] items-center justify-center rounded-chip bg-white px-5",
                "text-base font-medium tracking-[-0.16px] text-black",
                "ring-1 ring-line ring-offset-2 ring-offset-line-soft sm:inline-flex",
                "shadow-[inset_0_-1px_4px_rgba(0,0,0,0.15)]",
                "transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[inset_0_-1px_4px_rgba(0,0,0,0.15),0_8px_18px_-10px_rgba(0,0,0,0.45)]",
              )}
            >
              Contact
            </Link>

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="grid size-10 place-items-center rounded-chip ring-1 ring-line lg:hidden"
            >
              {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile sheet */}
        <AnimatePresence>
          {open && (
            <motion.div
              key="sheet"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="card-wash mt-3 overflow-hidden rounded-card border border-line p-2 shadow-card lg:hidden"
            >
              <motion.ul
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.05 } } }}
              >
                {NAV_LINKS.map((link) => (
                  <motion.li
                    key={link.href}
                    variants={{
                      hidden: { opacity: 0, x: -12 },
                      show: { opacity: 1, x: 0 },
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={(e) => {
                        jump(e, link.href);
                        setOpen(false);
                      }}
                      className={cn(
                        "block rounded-chip px-4 py-3 text-lg transition-colors",
                        activeHref === link.href
                          ? "bg-white text-brand"
                          : "text-muted hover:bg-white hover:text-ink",
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
