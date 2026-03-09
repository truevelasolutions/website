"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header className="fixed top-0 left-0 z-50 w-full px-4 pt-4 md:px-6">
      <nav
        className={`mx-auto max-w-7xl rounded-2xl border px-4 py-3 transition-all duration-500 md:px-6 ${
          scrolled
            ? "border-gray-200 bg-white/80 shadow-sm backdrop-blur-xl"
            : "border-gray-300/50 bg-cream/80 backdrop-blur-sm"
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="relative z-50 flex items-center gap-2">
            <Image
              src="/images/Black_TRUEVELA_logo-01.jpg.jpeg"
              alt="Truevela"
              width={140}
              height={36}
              className="h-7 w-auto md:h-8"
              priority
            />
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-4 py-2 text-[13px] font-medium uppercase tracking-wide text-gray-500 transition-colors duration-200 hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-cream px-5 py-2 text-sm font-medium text-foreground transition-all duration-300 hover:border-foreground hover:bg-foreground hover:text-cream"
            >
              Get Started
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="relative z-50 p-2 text-foreground lg:hidden"
            aria-label="Toggle menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, exit: { duration: 0.4, delay: 0.15 } }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-cream/98 backdrop-blur-xl lg:hidden"
          >
            {/* Close button */}
            <motion.button
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.5, rotate: 90 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute right-6 top-7 flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 text-foreground transition-colors hover:bg-foreground hover:text-cream"
              aria-label="Close menu"
            >
              <X size={18} />
            </motion.button>

            <div className="flex flex-col items-center gap-6">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{
                    duration: 0.25,
                    delay: i * 0.06,
                    exit: { duration: 0.2, delay: (navLinks.length - i) * 0.04 },
                  }}
                  className="font-heading text-2xl font-semibold uppercase text-foreground transition-colors hover:text-gray-500"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={() => setIsOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{
                  duration: 0.25,
                  delay: navLinks.length * 0.06,
                  exit: { duration: 0.2 },
                }}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-foreground px-8 py-4 text-base font-semibold text-cream"
              >
                Get Started
                <ArrowUpRight size={16} />
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
