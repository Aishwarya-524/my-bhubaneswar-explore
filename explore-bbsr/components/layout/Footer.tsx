
import Link from "next/link";
import {
  MapPin,
  Mail,
  ArrowRight,
} from "lucide-react";
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
} from "react-icons/fa";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Places", href: "/places" },
  { name: "Food & Restaurants", href: "/food" },
  { name: "Cafes", href: "/cafes" },
  { name: "City Map", href: "/map" },
];

const discoverLinks = [
  { name: "Temples", href: "/places?category=temples" },
  { name: "Heritage Sites", href: "/places?category=heritage" },
  { name: "Events", href: "/events" },
  { name: "Latest News", href: "/news" },
  { name: "Transportation", href: "/transport/bus" },
];

export default function Footer() {
  const focusStyles =
    "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950";

  return (
    <footer className="bg-gray-950 text-gray-300">
      {/* MAIN FOOTER */}
      <div className="container py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* BRAND SECTION */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              aria-label="ExploreBBSR home"
              className={`mb-5 inline-flex items-center gap-2 ${focusStyles}`}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white">
                <MapPin size={25} aria-hidden="true" />
              </div>

              <span className="text-2xl font-extrabold text-white">
                Explore<span className="text-orange-500">BBSR</span>
              </span>
            </Link>

            <p className="mb-6 max-w-xs text-sm leading-7 text-gray-400">
              Discover the Soul of Bhubaneswar. Explore beautiful temples,
              heritage, food, cafes and experiences across the city.
            </p>

            {/* SOCIAL LINKS */}
            <nav aria-label="Social media">
              <div className="flex items-center gap-3">
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className={`flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-white transition-colors hover:bg-primary ${focusStyles}`}
                >
                  <FaInstagram size={17} aria-hidden="true" />
                </a>

                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className={`flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-white transition-colors hover:bg-primary ${focusStyles}`}
                >
                  <FaFacebookF size={16} aria-hidden="true" />
                </a>

                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className={`flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-white transition-colors hover:bg-primary ${focusStyles}`}
                >
                  <FaLinkedinIn size={16} aria-hidden="true" />
                </a>
              </div>
            </nav>
          </div>

          {/* QUICK LINKS */}
          <nav aria-label="Quick links">
            <h3 className="mb-5 text-lg font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={`text-sm text-gray-400 transition-colors hover:text-orange-400 ${focusStyles}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* DISCOVER */}
          <nav aria-label="Discover categories">
            <h3 className="mb-5 text-lg font-semibold text-white">
              Discover
            </h3>

            <ul className="space-y-3">
              {discoverLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={`text-sm text-gray-400 transition-colors hover:text-orange-400 ${focusStyles}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* CONTACT */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Get in Touch
            </h3>

            <p className="mb-5 text-sm leading-7 text-gray-400">
              Have suggestions or useful information about Bhubaneswar?
              We'd love to hear from you.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail
                  size={18}
                  className="shrink-0 text-orange-500"
                  aria-hidden="true"
                />
                <a
                  href="mailto:contact@explorebbsr.com"
                  className={`text-sm text-gray-400 hover:text-orange-400 ${focusStyles}`}
                >
                  contact@explorebbsr.com
                </a>
              </div>

              <div className="flex items-center gap-3">
                <MapPin
                  size={18}
                  className="shrink-0 text-orange-500"
                  aria-hidden="true"
                />
                <span className="text-sm text-gray-400">
                  Bhubaneswar, Odisha, India
                </span>
              </div>
            </div>

            <Link
              href="/contact"
              className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold text-orange-400 transition-colors hover:text-orange-300 ${focusStyles}`}
            >
              Contact Us
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* BOTTOM FOOTER */}
      <div className="border-t border-gray-800">
        <div className="container flex flex-col items-center justify-between gap-4 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-gray-500">
            © 2026 ExploreBBSR. All rights reserved.
          </p>

          <p className="text-xs text-gray-500">
            Made with care for Bhubaneswar ❤️
          </p>
        </div>
      </div>
    </footer>
  );
}
