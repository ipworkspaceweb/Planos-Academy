"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Container } from "@/components/Container";
import { navLinks } from "@/lib/data";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const barHeight = scrolled
    ? "h-14 sm:h-16 lg:h-[72px]"
    : "h-14 sm:h-16 lg:h-[99px]";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full overflow-hidden border-b border-gray-100 bg-white transition-shadow duration-300 ${scrolled ? "lg:shadow-md" : ""}`}
      >
        <Container
          className={`flex items-center justify-between gap-3 transition-[height] duration-300 ${barHeight}`}
        >
          <Link
            href="#inicio"
            className={`relative block shrink-0 transition-all duration-300 h-11 w-[120px] sm:h-12 sm:w-[130px] ${scrolled ? "lg:h-10 lg:w-[115px]" : "lg:h-12 lg:w-[130px]"}`}
            onClick={() => setMenuOpen(false)}
          >
            <Image
              src="/images/logo.png"
              alt="Planos Academy"
              width={130}
              height={48}
              className="h-full w-full object-contain object-left"
              priority
            />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex xl:gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-lg font-semibold text-brand-green transition-opacity hover:opacity-80"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Link
              href="#contato"
              className={`hidden rounded-[10px] bg-brand-green text-xs font-bold text-white transition-all duration-300 hover:bg-brand-green/90 sm:inline-flex sm:px-5 sm:py-2.5 sm:text-sm ${scrolled ? "lg:px-5 lg:py-2 lg:text-sm" : "lg:px-6 lg:py-3"}`}
            >
              Area de Login
            </Link>

            <button
              type="button"
              className="flex size-9 shrink-0 items-center justify-center rounded-[10px] border border-gray-200 text-brand-green sm:size-10 lg:hidden"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            >
              {menuOpen ? (
                <X className="size-4 sm:size-5" />
              ) : (
                <Menu className="size-4 sm:size-5" />
              )}
            </button>
          </div>
        </Container>

        {menuOpen && (
          <div className="w-full border-t border-gray-100 bg-white lg:hidden">
            <Container className="flex flex-col py-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="border-b border-gray-100 py-3.5 text-sm font-semibold text-brand-green last:border-b-0"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="#contato"
                className="mt-3 inline-flex h-11 items-center justify-center rounded-[10px] bg-brand-green text-xs font-bold text-white sm:text-sm"
                onClick={() => setMenuOpen(false)}
              >
                Area de Login
              </Link>
            </Container>
          </div>
        )}
      </header>
      <div
        aria-hidden
        className={`transition-[height] duration-300 ${barHeight}`}
      />
    </>
  );
}
