"use client";

import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

import { clinic, navLinks } from "@/lib/site-data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-transparent transition duration-300",
        scrolled ? "bg-parchment/85 shadow-card backdrop-blur-xl" : "bg-transparent",
      )}
    >
      <nav className="section-shell flex items-center justify-between py-4">
        <Link href="#top" className="flex items-center gap-3">
          <div className="blend-ring flex h-11 w-11 items-center justify-center rounded-2xl bg-white/80 text-lg font-bold text-rosewood">
            M
          </div>
          <div>
            <p className="font-serif text-2xl leading-none text-ink">{clinic.name}</p>
            <p className="text-xs font-medium tracking-[0.18em] text-ink/55">
              {clinic.nativeName}
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink/72 transition hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Button href={clinic.phoneHref} variant="secondary" className="px-4">
            <Phone className="h-4 w-4" />
            Call
          </Button>
          <Button href="#consultation">Book Session</Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/70 text-ink lg:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <div className="section-shell pb-4 lg:hidden">
          <div className="section-card overflow-hidden p-4">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-ink/78 transition hover:bg-white"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Button href={clinic.whatsappHref} variant="secondary">
                WhatsApp
              </Button>
              <Button href="#consultation">Book Consultation</Button>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
