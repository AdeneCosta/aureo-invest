"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, TrendingUp, X } from "lucide-react";
import { primaryNav } from "@/lib/data/nav";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle bg-background/80 backdrop-blur-xl">
      <Container className="flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-soft text-gold">
            <TrendingUp size={18} strokeWidth={2.25} />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            Áureo <span className="text-gold">Invest</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {primaryNav.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.items && setOpenDropdown(item.label)}
              onMouseLeave={() => item.items && setOpenDropdown(null)}
            >
              <Link
                href={item.href}
                className="flex items-center gap-1 rounded-full px-3.5 py-2 text-sm text-muted transition-colors hover:text-foreground"
              >
                {item.label}
                {item.items && <ChevronDown size={14} />}
              </Link>

              {item.items && (
                <AnimatePresence>
                  {openDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="glass absolute left-0 top-full mt-2 w-72 rounded-2xl p-2 shadow-2xl"
                    >
                      {item.items.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="block rounded-xl px-4 py-3 transition-colors hover:bg-white/5"
                        >
                          <span className="block text-sm font-medium text-foreground">
                            {sub.label}
                          </span>
                          {sub.description && (
                            <span className="mt-0.5 block text-xs text-muted-2">
                              {sub.description}
                            </span>
                          )}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
        </nav>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle text-foreground lg:hidden"
          onClick={() => setMobileOpen(true)}
          aria-label="Abrir menu"
        >
          <Menu size={20} />
        </button>
      </Container>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-background/70 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.25, ease: "easeOut" }}
              className="ml-auto h-full w-[82%] max-w-sm bg-surface p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-lg font-semibold">
                  Áureo <span className="text-gold">Invest</span>
                </span>
                <button
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Fechar menu"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mt-8 flex flex-col gap-1">
                {primaryNav.map((item) => (
                  <div key={item.label} className="border-b border-border-subtle/60 py-1">
                    <Link
                      href={item.href}
                      className="block py-2.5 text-base text-foreground"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                    {item.items && (
                      <div className="mb-2 flex flex-col gap-0.5 pl-3">
                        {item.items.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className={cn("py-1.5 text-sm text-muted")}
                            onClick={() => setMobileOpen(false)}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
