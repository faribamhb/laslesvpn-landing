"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import Container from "@/app/components/ui/Container";
import Button from "@/app/components/ui/Button";

const NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonial", href: "#testimonials" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white">
      <Container
        as="nav"
        className="flex items-center justify-between py-6"
        aria-label="Main"
      >
        <Link href="#" className="shrink-0" aria-label="LaslesVPN home">
          <Image
            src="/assets/Logo.png"
            alt="LaslesVPN"
            width={149}
            height={37}
            priority
            className="h-8 w-auto sm:h-9"
          />
        </Link>

        <ul className="hidden items-center gap-10 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="text-sm font-medium text-ink transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-6 lg:flex">
          <Link
            href="#sign-in"
            className="text-sm font-medium text-ink transition-colors hover:text-primary"
          >
            Sign In
          </Link>
          <Button href="#sign-up" variant="outline">
            Sign Up
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink lg:hidden"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </Container>

      {isMenuOpen && (
        <div id="mobile-nav-menu" className="border-t border-black/5 lg:hidden">
          <Container className="flex flex-col gap-6 py-6">
            <ul className="flex flex-col gap-5">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-base font-medium text-ink transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="#sign-in"
              onClick={() => setIsMenuOpen(false)}
              className="text-base font-medium text-ink transition-colors hover:text-primary"
            >
              Sign In
            </Link>
            <Button
              href="#sign-up"
              variant="outline"
              className="w-full"
              onClick={() => setIsMenuOpen(false)}
            >
              Sign Up
            </Button>
          </Container>
        </div>
      )}
    </header>
  );
}
