"use client";

import { X, Menu } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

type NavItem = {
  id: string;
  label: string;
};

type Props = {
  open: boolean;
  onToggle: () => void;
  nav: NavItem[];
  active: string;
  onNavigate: (id: string) => void;
  location: string;
  languageButton: string;
  onToggleLanguage: () => void;
};

export default function MobileMenu({
  open,
  onToggle,
  nav,
  active,
  onNavigate,
  location,
  languageButton,
  onToggleLanguage,
}: Props) {
  return (
    <>
      <button
        onClick={onToggle}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 md:hidden"
        aria-label="Open menu"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      <AnimatePresence>
        {open ? (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/25 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onToggle}
            />

            <motion.div
              className="fixed right-0 top-0 z-50 flex h-full w-[84%] max-w-sm flex-col bg-[#f5f3f4] p-6 shadow-2xl md:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-2xl font-black">LEO</span>
                <button
                  onClick={onToggle}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-col gap-3">
                {nav.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`rounded-2xl px-4 py-4 text-left text-base font-semibold transition ${
                      active === item.id
                        ? "bg-black text-white"
                        : "bg-white hover:bg-black/5"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="mt-auto rounded-[1.5rem] bg-white p-5 ring-1 ring-black/5">
                <p className="text-sm text-black/60">{location}</p>
                <button
                  onClick={onToggleLanguage}
                  className="mt-4 inline-flex h-10 min-w-10 items-center justify-center rounded-full border border-black/15 px-4 text-sm font-semibold"
                >
                  {languageButton}
                </button>
              </div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
