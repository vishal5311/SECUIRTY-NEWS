"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Radio, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Front Page", href: "/" },
  { label: "Latest Wire", href: "/latest" },
  { label: "Financial Security", href: "/category/financial-security" },
  { label: "Crypto & Blockchain", href: "/category/crypto-blockchain" },
  { label: "Gov Advisories", href: "/category/government-advisories" },
  { label: "Threat Research", href: "/category/threat-research" },
  { label: "Video Newsroom", href: "/videos" },
  { label: "About", href: "/about" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="text-stone-900">
      {/* Top Metadata Strip */}
      <div className="flex items-center justify-between border-b border-stone-800 px-4 py-2 text-[11px] font-semibold uppercase tracking-widest text-stone-600 sm:px-6">
        <div className="flex items-center gap-2">
          <Radio className="h-3.5 w-3.5 text-stone-800" />
          <span>Live Intel Wire</span>
        </div>
        <div className="font-typewriter text-stone-900">Est. 2026</div>
        <div className="hidden items-center gap-2 sm:flex">
          <span>Digital Broadsheet</span>
        </div>
      </div>

      {/* Grand Vintage Masthead */}
      <div className="border-b-4 border-double border-stone-800 px-4 py-5 text-center sm:px-6">
        <Link href="/" className="inline-block focus:outline-none">
          <h1 className="font-masthead text-3xl font-bold uppercase leading-none tracking-tighter text-stone-900 sm:text-5xl md:text-6xl lg:text-7xl">
            India Security Intelligence
          </h1>
        </Link>

        <div className="mx-auto mt-4 flex w-full max-w-4xl flex-col items-center justify-center gap-1 border-t border-b border-stone-800 py-2 text-xs font-bold uppercase tracking-wide text-stone-700 sm:flex-row sm:gap-4 sm:text-sm">
          <div className="flex-1 text-center sm:border-r sm:border-stone-400">
            Vol. I • Live Wire
          </div>
          <div className="flex-1 text-center">
            New Delhi • India Cyber Dispatch
          </div>
          <div className="flex-1 text-center sm:border-l sm:border-stone-400">
            Verified Edition
          </div>
        </div>
      </div>

      {/* Section Navigation Bar */}
      <div className="border-b border-stone-800 bg-stone-200/40 px-4 sm:px-6">
        <div className="flex items-center justify-between py-2 lg:justify-center">
          <span className="font-typewriter text-xs uppercase tracking-wider text-stone-700 lg:hidden">
            Sections
          </span>

          <nav
            aria-label="Primary navigation"
            className="hidden flex-wrap items-center justify-center gap-1 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-1 font-masthead text-xs font-bold uppercase tracking-wider transition-colors ${
                    isActive
                      ? "bg-stone-900 text-[#f4f1ea]"
                      : "text-stone-700 hover:bg-stone-300/60 hover:text-stone-950"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center border border-stone-800 bg-paper p-1.5 text-stone-900 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.18 }}
              aria-label="Mobile navigation"
              className="overflow-hidden border-t border-stone-300 py-2 lg:hidden"
            >
              <div className="grid gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname === item.href ||
                        pathname.startsWith(`${item.href}/`);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`px-3 py-2 font-masthead text-xs font-bold uppercase tracking-wider ${
                        isActive
                          ? "bg-stone-900 text-[#f4f1ea]"
                          : "text-stone-800 hover:bg-stone-300/60"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
