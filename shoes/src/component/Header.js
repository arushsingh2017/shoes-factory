import React, { useState } from "react";
import { Link } from "react-router-dom";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Products", href: "/product" },
  { name: "Manufacturing", href: "/manufacturing" },
  { name: "Contact", href: "/contact" },
];
export default function Header() {

 const [menuOpen, setMenuOpen] = useState(false);
  return (
   <header className="sticky top-0 z-50 w-full bg-white shadow-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="flex h-20 items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src="/logo-pm.png"
              alt="PM Footwear"
              width={150}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-sm font-semibold uppercase tracking-wide text-[#071B3B] transition hover:text-[#D4A843]"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <Link
            to="/contact"
            className="hidden rounded-md bg-[#D4A843] px-5 py-3 text-sm font-bold text-[#071B3B] transition hover:bg-[#c49a35] md:inline-flex"
          >
            Get A Quote
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-md bg-[#071B3B] text-white md:hidden"
          >
            {menuOpen ? (
              <span className="text-2xl">×</span>
            ) : (
              <span className="text-2xl">☰</span>
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="border-t border-gray-200 py-4 md:hidden">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-md px-4 py-3 text-sm font-semibold uppercase text-[#071B3B] transition hover:bg-[#071B3B] hover:text-white"
                >
                  {link.name}
                </Link>
              ))}

              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="mt-3 rounded-md bg-[#D4A843] px-4 py-3 text-center font-bold text-[#071B3B]"
              >
                Get A Quote
              </Link>
            </nav>
          </div>
        )}

      </div>
    </header>
  )
}
