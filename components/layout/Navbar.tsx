"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronRight } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/book", label: "Book" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3 bg-[#0A1628]/95 backdrop-blur-xl shadow-2xl border-b border-[#00C9A7]/10"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10">
              <div className="absolute inset-0 bg-[#00C9A7] rounded-xl rotate-12 group-hover:rotate-0 transition-transform duration-300" />
              <div className="absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-white fill-current">
                  <path d="M12 2C8.5 2 7 4 7 4S5 3 3 5c-1.5 1.7-1 4 0 6 1.5 3 3 5 5 7 .5.5 1 1 4 0s5-6 7-8c1.2-2.5 1-5.5-1-7-2-1.5-4-1-5 0C12.5 2.5 12 2 12 2z" />
                </svg>
              </div>
            </div>
            <div>
              <span className="font-display text-xl font-bold text-white">
                Pearl<span className="text-[#00C9A7]">Smile</span>
              </span>
              <p className="text-[10px] text-white/40 -mt-1 tracking-widest uppercase">Dental</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 group ${
                  pathname === link.href
                    ? "text-[#00C9A7]"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-[#00C9A7] rounded-full transition-all duration-300 ${
                    pathname === link.href ? "w-4" : "w-0 group-hover:w-4"
                  }`}
                />
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a href="tel:+15551234567" className="flex items-center gap-2 text-sm text-white/60 hover:text-[#00C9A7] transition-colors">
              <Phone size={14} />
              <span>(555) 123-4567</span>
            </a>
            <Link
              href="/book"
              className="bg-[#00C9A7] hover:bg-[#00E5C0] text-[#0A1628] font-semibold px-5 py-2.5 rounded-xl text-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,201,167,0.4)] hover:-translate-y-0.5 flex items-center gap-1.5"
            >
              Book Free Consult
              <ChevronRight size={14} />
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 bg-[#0A1628]/95 backdrop-blur-xl" onClick={() => setMobileOpen(false)} />
        <div
          className={`absolute top-0 right-0 bottom-0 w-72 bg-[#0D1F3C] p-8 flex flex-col gap-6 transition-transform duration-500 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="h-16" />
          <div className="flex flex-col gap-2">
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-3 rounded-xl text-lg font-medium transition-all duration-300 ${
                  pathname === link.href
                    ? "bg-[#00C9A7]/20 text-[#00C9A7]"
                    : "text-white/70 hover:bg-white/5 hover:text-white"
                }`}
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="mt-auto">
            <Link
              href="/book"
              className="block w-full bg-[#00C9A7] text-[#0A1628] font-bold py-4 rounded-xl text-center hover:bg-[#00E5C0] transition-colors"
            >
              Book Free Consultation
            </Link>
            <a href="tel:+15551234567" className="flex items-center justify-center gap-2 mt-4 text-white/50 hover:text-[#00C9A7] transition-colors">
              <Phone size={16} />
              <span>(555) 123-4567</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
