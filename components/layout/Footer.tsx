import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

const socialLinks = [
  { Icon: InstagramIcon, label: "Instagram" },
  { Icon: FacebookIcon, label: "Facebook" },
  { Icon: XIcon, label: "X/Twitter" },
  { Icon: YoutubeIcon, label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0A1628] text-white relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00C9A7]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* CTA Banner */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold">
              Ready for your <span className="text-[#00C9A7]">perfect smile?</span>
            </h2>
            <p className="text-white/50 mt-2">Join 5,000+ happy patients who transformed their lives.</p>
          </div>
          <div className="flex gap-4 flex-wrap justify-center">
            <Link href="/book" className="bg-[#00C9A7] text-[#0A1628] font-bold px-8 py-4 rounded-xl hover:bg-[#00E5C0] transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,201,167,0.4)] hover:-translate-y-1 whitespace-nowrap">
              Book Free Consult
            </Link>
            <a href="tel:+15551234567" className="border border-white/20 text-white font-semibold px-8 py-4 rounded-xl hover:border-[#00C9A7] hover:text-[#00C9A7] transition-all duration-300 whitespace-nowrap flex items-center gap-2">
              <Phone size={16} /> Call Now
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 bg-[#00C9A7] rounded-xl flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                <path d="M12 2C8.5 2 7 4 7 4S5 3 3 5c-1.5 1.7-1 4 0 6 1.5 3 3 5 5 7 .5.5 1 1 4 0s5-6 7-8c1.2-2.5 1-5.5-1-7-2-1.5-4-1-5 0C12.5 2.5 12 2 12 2z" />
              </svg>
            </div>
            <span className="font-display text-lg font-bold">Pearl<span className="text-[#00C9A7]">Smile</span></span>
          </div>
          <p className="text-white/40 text-sm leading-relaxed mb-6">
            Award-winning dental care combining cutting-edge technology with a gentle, patient-first approach.
          </p>
          <div className="flex gap-3">
            {socialLinks.map(({ Icon, label }) => (
              <a key={label} href="#" aria-label={label}
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-[#00C9A7] hover:border-[#00C9A7]/40 hover:bg-[#00C9A7]/10 transition-all duration-300">
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-sm uppercase tracking-widest text-white/30 mb-5">Navigation</h3>
          <ul className="space-y-3">
            {[
              { label: "Home", href: "/" },
              { label: "About Us", href: "/about" },
              { label: "Blog", href: "/blog" },
              { label: "Book Appointment", href: "/book" },
              { label: "Contact", href: "/contact" },
            ].map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="text-white/50 hover:text-[#00C9A7] transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-1 h-1 rounded-full bg-[#00C9A7] opacity-0 group-hover:opacity-100 transition-opacity" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-semibold text-sm uppercase tracking-widest text-white/30 mb-5">Services</h3>
          <ul className="space-y-3">
            {["Teeth Whitening", "Dental Implants", "Invisalign", "Veneers", "Root Canal", "Emergency Care", "Pediatric Dentistry"].map((s) => (
              <li key={s}>
                <Link href="/book" className="text-white/50 hover:text-[#00C9A7] transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-1 h-1 rounded-full bg-[#00C9A7] opacity-0 group-hover:opacity-100 transition-opacity" />
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold text-sm uppercase tracking-widest text-white/30 mb-5">Contact</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <MapPin size={15} className="text-[#00C9A7] mt-0.5 shrink-0" />
              <span className="text-white/50 text-sm">123 Smile Avenue, Suite 200<br />San Francisco, CA 94102</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={15} className="text-[#00C9A7] shrink-0" />
              <a href="tel:+15551234567" className="text-white/50 hover:text-[#00C9A7] transition-colors text-sm">(555) 123-4567</a>
            </div>
            <div className="flex items-center gap-3">
              <Mail size={15} className="text-[#00C9A7] shrink-0" />
              <a href="mailto:hello@pearlsmile.com" className="text-white/50 hover:text-[#00C9A7] transition-colors text-sm">hello@pearlsmile.com</a>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <p className="text-white/60 text-xs font-medium mb-2">Office Hours</p>
              <div className="text-white/40 text-xs space-y-1">
                <p>Mon–Fri: 8:00 AM – 6:00 PM</p>
                <p>Saturday: 9:00 AM – 3:00 PM</p>
                <p>Sunday: Emergency Only</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-white/30 text-xs">
          <p>© {new Date().getFullYear()} PearlSmile Dental. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-[#00C9A7] transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-[#00C9A7] transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-[#00C9A7] transition-colors">HIPAA Notice</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
