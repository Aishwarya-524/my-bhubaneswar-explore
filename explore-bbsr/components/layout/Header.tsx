
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Search,
  Menu,
  X,
} from "lucide-react";

const navigationLinks = [
  { name: "Home", href: "/" },
  { name: "Places", href: "/places" },
  { name: "Food", href: "/food" },
  { name: "Cafes", href: "/cafes" },
  { name: "Map", href: "/map" },
  { name: "Transport", href: "/transport" },
  { name: "News", href: "/news" },
  { name: "Events", href: "/events" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const focusStyles =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur-md">
      <div className="container">
        <div className="flex h-20 items-center justify-between gap-4">

          {/* LOGO */}
          <Link
            href="/"
            aria-label="ExploreBBSR home"
            className={`flex shrink-0 items-center gap-2 rounded-lg ${focusStyles}`}
            onClick={closeMobileMenu}
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white">
              <MapPin size={25} strokeWidth={2.5} aria-hidden="true" />
            </div>

            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-heading">
                Explore<span className="text-primary">BBSR</span>
              </span>

              <span className="text-[10px] font-medium tracking-wide text-gray-500">
                DISCOVER THE SOUL OF BHUBANESWAR
              </span>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-5 lg:flex"
          >
            {navigationLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`rounded-sm text-sm font-medium text-gray-600 transition-colors duration-200 hover:text-primary ${focusStyles}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* DESKTOP ACTIONS */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/search"
              aria-label="Search ExploreBBSR"
              className={`flex h-10 w-10 items-center justify-center rounded-full text-gray-600 transition-colors hover:bg-orange-50 hover:text-primary ${focusStyles}`}
            >
              <Search size={20} aria-hidden="true" />
            </Link>

            <Link
              href="/places"
              className={`rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-primary-dark ${focusStyles}`}
            >
              Explore Now
            </Link>
          </div>

          {/* MOBILE ACTIONS */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/search"
              aria-label="Search ExploreBBSR"
              onClick={closeMobileMenu}
              className={`flex h-10 w-10 items-center justify-center rounded-full text-gray-700 hover:bg-orange-50 hover:text-primary ${focusStyles}`}
            >
              <Search size={21} aria-hidden="true" />
            </Link>

            <button
              type="button"
              aria-label={
                mobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`flex h-10 w-10 items-center justify-center rounded-lg text-gray-700 transition-colors hover:bg-orange-50 hover:text-primary ${focusStyles}`}
            >
              {mobileMenuOpen ? (
                <X size={24} aria-hidden="true" />
              ) : (
                <Menu size={24} aria-hidden="true" />
              )}
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-gray-100 bg-white shadow-lg lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="container flex flex-col py-3"
          >
            {navigationLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={closeMobileMenu}
                className={`flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-orange-50 hover:text-primary ${focusStyles}`}
              >
                {link.name}
              </Link>
            ))}

            <Link
              href="/places"
              onClick={closeMobileMenu}
              className={`mt-3 flex items-center justify-center rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-white hover:bg-primary-dark ${focusStyles}`}
            >
              Explore Bhubaneswar
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
